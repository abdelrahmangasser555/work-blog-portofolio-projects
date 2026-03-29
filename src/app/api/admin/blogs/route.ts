import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongoose";
import { Blog } from "@/lib/db/models/blog";
import { staticBlogs } from "@/lib/data/blogs";

export async function GET() {
  try {
    const db = await connectDB();
    if (db) {
      const blogs = await Blog.find({}).sort({ createdAt: -1 }).lean();
      return NextResponse.json(blogs);
    }
    return NextResponse.json(staticBlogs);
  } catch {
    return NextResponse.json(staticBlogs);
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.title || !body.slug || !body.content) {
      return NextResponse.json(
        { error: "Title, slug, and content are required" },
        { status: 400 }
      );
    }

    const db = await connectDB();
    if (!db) {
      return NextResponse.json(
        { error: "Database not connected" },
        { status: 503 }
      );
    }

    const blog = await Blog.create({
      ...body,
      author: body.author || "Abdelrahman Gasser",
      published: body.published ?? false,
      featured: body.featured ?? false,
      views: 0,
    });

    return NextResponse.json(blog, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to create blog" },
      { status: 500 }
    );
  }
}
