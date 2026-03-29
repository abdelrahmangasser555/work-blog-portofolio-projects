import { notFound } from "next/navigation";
import { BlogPostPage } from "@/features/blog/ui/blog-post-page";
import { getBlogBySlug, getAllBlogs } from "@/lib/data/blogs";

export function generateStaticParams() {
  return getAllBlogs().map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);

  if (!post) {
    notFound();
  }

  return <BlogPostPage post={post} />;
}
