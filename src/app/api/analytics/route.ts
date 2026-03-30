import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongoose";
import { Analytics, SiteVisit, SolutionAnalytics } from "@/lib/db/models/blog";

async function resolveGeo(ip: string): Promise<{ country: string; city: string }> {
  // Skip private/loopback IPs
  if (
    !ip ||
    ip === "unknown" ||
    ip.startsWith("127.") ||
    ip.startsWith("10.") ||
    ip.startsWith("192.168.") ||
    ip === "::1" ||
    ip === "localhost"
  ) {
    return { country: "Local", city: "" };
  }

  try {
    const res = await fetch(`https://ip-api.com/json/${ip}?fields=status,country,city`, {
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) return { country: "Unknown", city: "" };
    const data = await res.json();
    if (data.status === "success") {
      return { country: data.country || "Unknown", city: data.city || "" };
    }
  } catch {
    // Geo lookup failed — non-critical
  }
  return { country: "Unknown", city: "" };
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { slug, action } = body;

    if (!slug || typeof slug !== "string") {
      return NextResponse.json({ error: "Invalid slug" }, { status: 400 });
    }

    const db = await connectDB();
    if (!db) {
      return NextResponse.json({ success: true });
    }

    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";
    const userAgent = request.headers.get("user-agent") || "unknown";
    const referrer = request.headers.get("referer") || "";

    // Solution page view tracking
    if (action === "solution") {
      const { title } = body;
      const geo = await resolveGeo(ip);
      await SolutionAnalytics.findOneAndUpdate(
        { solutionSlug: slug },
        {
          $inc: { views: 1 },
          $set: { lastViewed: new Date(), title: title || slug },
          $push: {
            viewHistory: { date: new Date(), count: 1 },
            visitors: { ip, userAgent, referrer, visitedAt: new Date(), ...geo },
          },
        },
        { upsert: true }
      );
      return NextResponse.json({ success: true });
    }

    // Solution time tracking
    if (action === "solution-time") {
      const { timeSpent } = body;
      if (typeof timeSpent === "number" && timeSpent > 0) {
        await SolutionAnalytics.findOneAndUpdate(
          { solutionSlug: slug },
          { $inc: { totalTimeSpent: timeSpent } },
          { upsert: true }
        );
      }
      return NextResponse.json({ success: true });
    }

    if (action === "time") {
      const { timeSpent } = body;
      if (typeof timeSpent === "number" && timeSpent > 0) {
        await Analytics.findOneAndUpdate(
          { blogSlug: slug },
          {
            $inc: { totalTimeSpent: timeSpent },
          },
          { upsert: true }
        );
      }
      return NextResponse.json({ success: true });
    }

    if (action === "visit") {
      const { pages } = body;
      await SiteVisit.create({
        ip,
        userAgent,
        referrer,
        pagesVisited: Array.isArray(pages) ? pages : [],
        totalTimeSpent: body.totalTime || 0,
      });
      return NextResponse.json({ success: true });
    }

    // Default: track page view
    const geo = await resolveGeo(ip);
    await Analytics.findOneAndUpdate(
      { blogSlug: slug },
      {
        $inc: { views: 1 },
        $set: { lastViewed: new Date() },
        $push: {
          viewHistory: { date: new Date(), count: 1 },
          visitors: {
            ip,
            userAgent,
            referrer,
            visitedAt: new Date(),
            pagesVisited: [slug],
            ...geo,
          },
        },
      },
      { upsert: true }
    );

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to track" },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const slug = request.nextUrl.searchParams.get("slug");
    const all = request.nextUrl.searchParams.get("all");

    const db = await connectDB();

    if (all === "true") {
      if (!db) return NextResponse.json([]);
      const analytics = await Analytics.find({}).lean();
      return NextResponse.json(analytics);
    }

    if (!slug) {
      return NextResponse.json({ error: "Missing slug" }, { status: 400 });
    }

    if (db) {
      const analytics = await Analytics.findOne({ blogSlug: slug });
      return NextResponse.json(analytics || { views: 0, uniqueVisitors: 0 });
    }

    return NextResponse.json({ views: 0, uniqueVisitors: 0 });
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch analytics" },
      { status: 500 }
    );
  }
}
