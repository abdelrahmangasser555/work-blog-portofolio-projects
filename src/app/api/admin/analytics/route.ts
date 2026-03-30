import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongoose";
import { Analytics, SiteVisit, BlogReaction } from "@/lib/db/models/blog";

export async function GET(request: NextRequest) {
  try {
    const type = request.nextUrl.searchParams.get("type");

    const db = await connectDB();
    if (!db) {
      return NextResponse.json([]);
    }

    if (type === "visits") {
      const visits = await SiteVisit.find({})
        .sort({ createdAt: -1 })
        .limit(100)
        .lean();
      return NextResponse.json(visits);
    }

    if (type === "reactions") {
      const reactions = await BlogReaction.find({})
        .sort({ createdAt: -1 })
        .lean();
      return NextResponse.json(reactions);
    }

    const analytics = await Analytics.find({}).lean();
    return NextResponse.json(analytics);
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch analytics" },
      { status: 500 }
    );
  }
}
