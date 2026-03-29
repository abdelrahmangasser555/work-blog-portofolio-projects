import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongoose";
import { Analytics } from "@/lib/db/models/blog";

export async function POST(request: NextRequest) {
  try {
    const { slug } = await request.json();

    if (!slug || typeof slug !== "string") {
      return NextResponse.json({ error: "Invalid slug" }, { status: 400 });
    }

    const db = await connectDB();
    if (db) {
      await Analytics.findOneAndUpdate(
        { blogSlug: slug },
        {
          $inc: { views: 1 },
          $set: { lastViewed: new Date() },
          $push: { viewHistory: { date: new Date(), count: 1 } },
        },
        { upsert: true }
      );
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to track view" },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const slug = request.nextUrl.searchParams.get("slug");

    if (!slug) {
      return NextResponse.json({ error: "Missing slug" }, { status: 400 });
    }

    const db = await connectDB();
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
