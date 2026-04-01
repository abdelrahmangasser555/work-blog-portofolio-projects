import { notFound } from 'next/navigation';
import { BlogPostPage } from '@/features/blog/ui/blog-post-page';
import { connectDB } from '@/lib/db/mongoose';
import { Blog } from '@/lib/db/models/blog';
import { staticBlogs } from '@/lib/data/blogs';
import type { BlogPost } from '@/lib/db/models/blog';

export const revalidate = 60;

async function getBlog(slug: string): Promise<BlogPost | null> {
  try {
    const db = await connectDB();
    if (db) {
      const blog = await Blog.findOne({ slug, published: true }).lean();
      if (blog) {
        const doc = blog as unknown as Record<string, unknown>;
        return {
          ...blog,
          _id: blog._id?.toString(),
          createdAt:
            doc.createdAt instanceof Date ? doc.createdAt.toISOString() : String(blog.createdAt),
          updatedAt:
            doc.updatedAt instanceof Date ? doc.updatedAt.toISOString() : String(blog.updatedAt),
        } as BlogPost;
      }
    }
  } catch {
    // Fall through to static
  }
  return staticBlogs.find((b) => b.slug === slug && b.published) ?? null;
}

export default async function BlogSlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getBlog(slug);

  if (!post) {
    notFound();
  }

  return <BlogPostPage post={post} />;
}
