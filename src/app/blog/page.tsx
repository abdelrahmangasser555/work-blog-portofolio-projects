import { BlogListPage } from "@/features/blog/ui/blog-list-page";
import { connectDB } from "@/lib/db/mongoose";
import { Blog } from "@/lib/db/models/blog";
import { staticBlogs } from "@/lib/data/blogs";
import type { BlogPost } from "@/lib/db/models/blog";

export const dynamic = "force-dynamic";

async function getBlogs(): Promise<BlogPost[]> {
  try {
    const db = await connectDB();
    if (db) {
      const blogs = await Blog.find({ published: true })
        .sort({ createdAt: -1 })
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
        }) as BlogPost[];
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
    );
}

export default async function BlogPage() {
  const posts = await getBlogs();
  return <BlogListPage posts={posts} />;
}
