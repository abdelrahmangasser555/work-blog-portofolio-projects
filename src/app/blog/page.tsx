import { BlogListPage } from "@/features/blog/ui/blog-list-page";
import { getAllBlogs } from "@/lib/data/blogs";

export default function BlogPage() {
  const posts = getAllBlogs();
  return <BlogListPage posts={posts} />;
}
