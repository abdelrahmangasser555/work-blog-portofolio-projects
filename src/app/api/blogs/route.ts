import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongoose";
import { Blog } from "@/lib/db/models/blog";
import { staticBlogs } from "@/lib/data/blogs";

export async function GET(request: NextRequest) {
  try {
    const slug = request.nextUrl.searchParams.get("slug");

    const db = await connectDB();

    if (slug) {
      if (db) {
        const blog = await Blog.findOne({ slug, published: true }).lean();
        if (blog) return NextResponse.json(blog);
      }
      const staticBlog = staticBlogs.find(
        (b) => b.slug === slug && b.published
      );
      if (staticBlog) return NextResponse.json(staticBlog);
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    // Return all published blogs, newest first
    if (db) {
      const blogs = await Blog.find({ published: true })
        .sort({ createdAt: -1 })
        .lean();
      if (blogs.length > 0) return NextResponse.json(blogs);
    }

    // Fallback to static blogs, sorted newest first
    const sorted = [...staticBlogs]
      .filter((b) => b.published)
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    return NextResponse.json(sorted);
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch blogs" },
      { status: 500 }
    );
  }
}
