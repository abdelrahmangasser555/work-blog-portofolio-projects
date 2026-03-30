"use client";

import { ImageIcon, Video, Pencil } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { BlogFormModal } from "./blog-form-modal";
import type { BlogData } from "../types";

export function BlogsTab({
  blogs,
  onSaved,
}: {
  blogs: BlogData[];
  onSaved: () => void;
}) {
  return (
    <div className="space-y-4">
      {blogs.map((blog) => (
        <div
          key={blog.slug}
          className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.02] p-5"
        >
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="font-medium text-white truncate">{blog.title}</h3>
              {blog.coverImage && (
                <ImageIcon className="size-3.5 text-neutral-500 shrink-0" />
              )}
              {blog.youtubeUrl && (
                <Video className="size-3.5 text-red-400 shrink-0" />
              )}
            </div>
            <div className="mt-1 flex items-center gap-3 text-xs text-neutral-500 font-mono">
              <span>{blog.slug}</span>
              <span>{blog.views} views</span>
              <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0 ml-3">
            {blog.featured && (
              <Badge variant="secondary" className="bg-cyan-500/20 text-cyan-400 text-[10px] uppercase">
                Featured
              </Badge>
            )}
            <Badge
              variant="secondary"
              className={
                blog.published
                  ? "bg-emerald-500/20 text-emerald-400 text-[10px] uppercase"
                  : "bg-neutral-700/50 text-neutral-400 text-[10px] uppercase"
              }
            >
              {blog.published ? "Published" : "Draft"}
            </Badge>
            <BlogFormModal
              blog={blog}
              onSaved={onSaved}
              trigger={
                <button className="ml-1 rounded-lg p-2 text-neutral-400 hover:text-white hover:bg-white/10 transition-colors">
                  <Pencil className="size-3.5" />
                </button>
              }
            />
          </div>
        </div>
      ))}
      {blogs.length === 0 && (
        <p className="py-8 text-center text-neutral-500 text-sm">
          No blogs yet. Click &ldquo;New Blog&rdquo; to create one.
        </p>
      )}
    </div>
  );
}
