"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, Eye, Tag } from "lucide-react";
import type { BlogPost } from "@/lib/db/models/blog";
import {
  GlowText,
  Reveal,
  ImageFallback,
} from "@/components/ui/shared";
import { Header } from "@/components/layout/header";

function YouTubeEmbed({ url }: { url: string }) {
  // Extract video ID from various YouTube URL formats
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  if (!match) return null;
  const videoId = match[1];

  return (
    <div className="my-8 overflow-hidden rounded-xl border border-white/10">
      <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}`}
          title="YouTube video"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      </div>
    </div>
  );
}

function MarkdownRenderer({ content }: { content: string }) {
  // Code-oriented markdown renderer with better styling
  const html = content
    // Headings
    .replace(/^### (.+)$/gm, '<h3 class="mt-10 mb-3 font-display text-lg font-bold text-white border-b border-white/[0.06] pb-2">$1</h3>')
    .replace(/^## (.+)$/gm, '<h2 class="mt-12 mb-4 font-display text-2xl font-bold text-white">$1</h2>')
    .replace(/^# (.+)$/gm, '<h1 class="mt-12 mb-5 font-display text-3xl font-bold text-white">$1</h1>')
    // Bold
    .replace(/\*\*(.+?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>')
    // Blockquotes
    .replace(/^> (.+)$/gm, '<blockquote class="my-6 border-l-2 border-neutral-700 pl-4 pr-3 text-neutral-400 italic">$1</blockquote>')
    // Lists
    .replace(/^- (.+)$/gm, '<li class="ml-4 mb-1 text-neutral-300 list-disc">$1</li>')
    .replace(/^\d+\. (.+)$/gm, '<li class="ml-4 mb-1 text-neutral-300 list-decimal">$1</li>')
    // Code blocks — code-oriented terminal style
    .replace(
      /```(\w*)\n([\s\S]*?)```/g,
      '<div class="my-6 rounded-xl border border-white/[0.08] bg-[#0a0a0a] overflow-hidden">' +
        '<div class="flex items-center gap-2 px-4 py-2 border-b border-white/[0.06] bg-white/[0.02]">' +
          '<div class="flex gap-1.5"><span class="size-2.5 rounded-full bg-neutral-700"></span><span class="size-2.5 rounded-full bg-neutral-700"></span><span class="size-2.5 rounded-full bg-neutral-700"></span></div>' +
          '<span class="ml-2 text-[10px] font-mono uppercase tracking-wider text-neutral-600">$1</span>' +
        '</div>' +
        '<pre class="overflow-x-auto p-4"><code class="text-sm text-emerald-300/90 font-mono leading-relaxed">$2</code></pre>' +
      '</div>'
    )
    // YouTube links — detect and render as embeds
    .replace(
      /\[youtube\]\(([^)]+)\)/g,
      '<div data-youtube="$1"></div>'
    )
    // Inline code
    .replace(/`([^`]+)`/g, '<code class="rounded bg-white/[0.08] px-1.5 py-0.5 text-[13px] text-neutral-200 font-mono">$1</code>')
    // Links
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-neutral-200 underline decoration-neutral-600 underline-offset-2 hover:decoration-neutral-300 transition-colors">$1</a>')
    // Paragraphs
    .replace(/\n\n/g, '</p><p class="my-4 text-neutral-400 leading-relaxed">')
    .replace(/^(?!<[hblupda])(.+)$/gm, '<p class="my-4 text-neutral-400 leading-relaxed">$1</p>');

  return (
    <div
      className="prose-custom"
      // Content is from our own static data files, not user input
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export function BlogPostPage({ post }: { post: BlogPost }) {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />

      <article className="relative mx-auto max-w-3xl px-6 pt-28 pb-20">
        {/* Back link */}
        <Reveal>
          <Link
            href="/#blogs"
            className="group mb-8 inline-flex items-center gap-2 text-sm text-neutral-500 transition-colors hover:text-white"
          >
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
            Back to all posts
          </Link>
        </Reveal>

        {/* Header */}
        <Reveal delay={0.05}>
          <div className="mb-10">
            {/* Tags */}
            <div className="mb-4 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 rounded-md bg-white/5 border border-white/5 px-2 py-1 text-[10px] font-mono uppercase tracking-wider text-neutral-500"
                >
                  <Tag className="size-2.5" />
                  {tag}
                </span>
              ))}
            </div>

            {/* Title */}
            <h1 className="font-display text-[clamp(2rem,5vw,3.5rem)] leading-[1] tracking-tight">
              <GlowText color="pink">{post.title}</GlowText>
            </h1>

            {/* Meta */}
            <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-neutral-500">
              <span className="flex items-center gap-1.5 font-mono">
                <Calendar className="size-3.5" />
                {new Date(post.createdAt).toLocaleDateString("en-US", {
                  month: "short",
                  year: "numeric",
                })}
              </span>
              {post.readTime && (
                <span className="flex items-center gap-1.5 font-mono">
                  <Clock className="size-3.5" />
                  {post.readTime}
                </span>
              )}
              <span className="flex items-center gap-1.5 font-mono">
                <Eye className="size-3.5" />
                {post.views.toLocaleString()} views
              </span>
            </div>

            {/* Author */}
            <div className="mt-6 flex items-center gap-3 border-t border-white/5 pt-6">
              <div className="size-10 rounded-full bg-neutral-900 border border-white/10 flex items-center justify-center">
                <span className="text-xs font-bold text-neutral-400">AG</span>
              </div>
              <div>
                <p className="text-sm font-medium text-white">{post.author}</p>
                <p className="text-xs text-neutral-500">Entrepreneur & Builder</p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Cover Image */}
        {post.coverImage && (
          <Reveal delay={0.1}>
            <div className="mb-10 overflow-hidden rounded-2xl border border-white/10">
              <ImageFallback
                src={post.coverImage}
                alt={post.title}
                className="w-full h-auto"
              />
            </div>
          </Reveal>
        )}

        {/* Content */}
        <Reveal delay={0.12}>
          <div className="rounded-2xl border border-white/[0.06] bg-white/[0.01] p-6 sm:p-10">
            <MarkdownRenderer content={post.content} />
          </div>
        </Reveal>

        {/* YouTube Video */}
        {post.youtubeUrl && (
          <Reveal delay={0.15}>
            <YouTubeEmbed url={post.youtubeUrl} />
          </Reveal>
        )}

        {/* Footer CTA */}
        <Reveal delay={0.2}>
          <motion.div
            whileHover={{ scale: 1.01 }}
            className="mt-12 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-8 text-center"
          >
            <p className="font-display text-2xl text-white">
              Liked this? Check out my{" "}
              <GlowText color="orange">solutions</GlowText>
            </p>
            <p className="mt-2 text-sm text-neutral-400">
              Real products solving real problems — all open source.
            </p>
            <Link
              href="/#solutions"
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-black transition-transform hover:-translate-y-0.5"
            >
              View Solutions
            </Link>
          </motion.div>
        </Reveal>
      </article>
    </div>
  );
}
