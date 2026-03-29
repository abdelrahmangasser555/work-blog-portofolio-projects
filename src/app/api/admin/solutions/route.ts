import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongoose";
import { SolutionAnalytics } from "@/lib/db/models/blog";

export async function GET() {
  try {
    const db = await connectDB();
    if (!db) {
      return NextResponse.json([]);
    }

    const solutions = await SolutionAnalytics.find({})
      .sort({ views: -1 })
      .lean();
    return NextResponse.json(solutions);
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch solution analytics" },
      { status: 500 }
    );
  }
}
