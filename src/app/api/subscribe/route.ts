import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongoose";
import { Subscriber } from "@/lib/db/models/blog";

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();

    if (!email || typeof email !== "string") {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Invalid email format" }, { status: 400 });
    }

    const db = await connectDB();
    if (!db) {
      return NextResponse.json({ success: true });
    }

    await Subscriber.findOneAndUpdate(
      { email: email.toLowerCase().trim() },
      { $set: { email: email.toLowerCase().trim(), subscribedAt: new Date() } },
      { upsert: true }
    );

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to subscribe" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const db = await connectDB();
    if (!db) return NextResponse.json([]);

    const subscribers = await Subscriber.find({})
      .sort({ subscribedAt: -1 })
      .lean();
    return NextResponse.json(subscribers);
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch subscribers" },
      { status: 500 }
    );
  }
}
