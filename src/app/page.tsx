import { HomePage } from "@/features/home/home-page";
import { connectDB } from "@/lib/db/mongoose";
import { Blog } from "@/lib/db/models/blog";
import { staticBlogs } from "@/lib/data/blogs";

export const dynamic = "force-dynamic";

async function getRecentBlogs() {
  try {
    const db = await connectDB();
    if (db) {
      const blogs = await Blog.find({ published: true })
        .sort({ createdAt: -1 })
        .limit(6)
        .select("title description slug readTime coverImage tags featured createdAt")
        .lean();
      if (blogs.length > 0) {
        return blogs.map((b) => {
          const doc = b as unknown as Record<string, unknown>;
          return {
            ...b,
            _id: b._id?.toString(),
            createdAt: doc.createdAt instanceof Date ? doc.createdAt.toISOString() : String(b.createdAt),
            updatedAt: doc.updatedAt instanceof Date ? doc.updatedAt.toISOString() : String(b.updatedAt),
          };
        });
      }
    }
  } catch {
    // Fall through to static
  }
  return [...staticBlogs]
    .filter((b) => b.published)
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
    .slice(0, 6);
}

export default async function Home() {
  const blogs = await getRecentBlogs();
  return <HomePage blogs={blogs} />;
}
