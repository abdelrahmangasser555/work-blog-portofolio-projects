"use client";

import {
  GlowText,
  Reveal,
  SectionTag,
} from "@/components/ui/shared";
import { BlogCard } from "@/features/home/ui/blog-card";
import { Header } from "@/components/layout/header";
import type { BlogPost } from "@/lib/db/models/blog";

export function BlogListPage({ posts }: { posts: BlogPost[] }) {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />

      <div className="relative mx-auto max-w-6xl px-6 pt-28 pb-20">
        <Reveal className="mb-14">
          <SectionTag>All Posts</SectionTag>
          <h1 className="mt-6 font-display text-[clamp(2.5rem,7vw,5rem)] leading-[0.92] tracking-tight">
            The <GlowText color="blue">Blog</GlowText>
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-neutral-400">
            Deep dives, hard opinions, and build logs from someone who ships first and
            writes docs second.
          </p>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.06}>
              <BlogCard
                title={post.title}
                description={post.description}
                href={`/blog/${post.slug}`}
                date={new Date(post.createdAt).toLocaleDateString("en-US", {
                  month: "short",
                  year: "numeric",
                })}
                readTime={post.readTime}
                image={post.coverImage}
                tags={post.tags}
                featured={post.featured}
              />
            </Reveal>
          ))}
        </div>

        {posts.length === 0 && (
          <div className="py-20 text-center">
            <p className="font-display text-2xl text-neutral-500">
              No posts yet — stay tuned.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
