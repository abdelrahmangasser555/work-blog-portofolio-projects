"use client";

import { useState, useEffect } from "react";
import { Plus, Trash2, Link as LinkIcon, ImageIcon, Video } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { BlogData } from "../types";

const emptyForm = {
  title: "",
  slug: "",
  description: "",
  content: "",
  tags: "",
  coverImage: "",
  youtubeUrl: "",
  twitterUrl: "",
  mediumUrl: "",
  dailyDevUrl: "",
  readTime: "",
  published: true,
  featured: false,
};

export function BlogFormModal({
  onSaved,
  blog,
  trigger,
}: {
  onSaved: () => void;
  blog?: BlogData | null;
  trigger?: React.ReactNode;
}) {
  const isEdit = !!blog;
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (open && blog) {
      setForm({
        title: blog.title || "",
        slug: blog.slug || "",
        description: blog.description || "",
        content: blog.content || "",
        tags: blog.tags?.join(", ") || "",
        coverImage: blog.coverImage || "",
        youtubeUrl: blog.youtubeUrl || "",
        twitterUrl: blog.twitterUrl || "",
        mediumUrl: blog.mediumUrl || "",
        dailyDevUrl: blog.dailyDevUrl || "",
        readTime: blog.readTime || "",
        published: blog.published ?? true,
        featured: blog.featured ?? false,
      });
    } else if (open && !blog) {
      setForm(emptyForm);
    }
  }, [open, blog]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const payload = {
        ...form,
        tags: form.tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        coverImage: form.coverImage || null,
        youtubeUrl: form.youtubeUrl || null,
        twitterUrl: form.twitterUrl || null,
        mediumUrl: form.mediumUrl || null,
        dailyDevUrl: form.dailyDevUrl || null,
        readTime: form.readTime || undefined,
        ...(isEdit ? { _id: blog._id } : {}),
      };

      const res = await fetch("/api/admin/blogs", {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setOpen(false);
        setForm(emptyForm);
        onSaved();
      }
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete() {
    if (!blog?._id) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/blogs?id=${blog._id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setOpen(false);
        onSaved();
      }
    } finally {
      setDeleting(false);
    }
  }

  function setField<K extends keyof typeof emptyForm>(key: K, value: (typeof emptyForm)[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button className="gap-2">
            <Plus className="size-4" />
            New Blog
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="min-w-5xl max-h-[90vh] bg-neutral-950 border-white/10 text-white p-0 grid grid-rows-[auto_1fr_auto]">
        <DialogHeader className="px-6 pt-6 pb-0">
          <DialogTitle className="font-display text-xl">
            {isEdit ? "Edit Blog Post" : "Create New Blog Post"}
          </DialogTitle>
        </DialogHeader>
        <ScrollArea className="px-6 overflow-y-auto">
          <form id="blog-form" onSubmit={handleSubmit} className="space-y-5 py-4">
            {/* Title */}
            <div className="space-y-2">
              <Label htmlFor="blog-title">Title</Label>
              <Input
                id="blog-title"
                required
                value={form.title}
                onChange={(e) => {
                  setField("title", e.target.value);
                  if (!isEdit) {
                    setField(
                      "slug",
                      e.target.value
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, "-")
                        .replace(/(^-|-$)/g, "")
                    );
                  }
                }}
                className="border-white/10 bg-white/5 text-white"
              />
            </div>

            {/* Slug */}
            <div className="space-y-2">
              <Label htmlFor="blog-slug">Slug</Label>
              <Input
                id="blog-slug"
                required
                value={form.slug}
                onChange={(e) => setField("slug", e.target.value)}
                className="border-white/10 bg-white/5 text-white font-mono"
              />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="blog-description">Description</Label>
              <Input
                id="blog-description"
                required
                value={form.description}
                onChange={(e) => setField("description", e.target.value)}
                className="border-white/10 bg-white/5 text-white"
              />
            </div>

            {/* Cover Image */}
            <div className="space-y-2">
              <Label htmlFor="blog-cover" className="flex items-center gap-2">
                <ImageIcon className="size-3.5" /> Thumbnail / Cover Image URL
              </Label>
              <Input
                id="blog-cover"
                placeholder="https://example.com/image.jpg or /assets/..."
                value={form.coverImage}
                onChange={(e) => setField("coverImage", e.target.value)}
                className="border-white/10 bg-white/5 text-white"
              />
              {form.coverImage && (
                <div className="mt-2 h-32 w-full overflow-hidden rounded-lg border border-white/10 bg-white/5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={form.coverImage}
                    alt="Cover preview"
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
            </div>

            {/* YouTube URL */}
            <div className="space-y-2">
              <Label htmlFor="blog-youtube" className="flex items-center gap-2">
                <Video className="size-3.5" /> YouTube Video URL
              </Label>
              <Input
                id="blog-youtube"
                placeholder="https://youtube.com/watch?v=..."
                value={form.youtubeUrl}
                onChange={(e) => setField("youtubeUrl", e.target.value)}
                className="border-white/10 bg-white/5 text-white"
              />
            </div>

            {/* External Links */}
            <div className="space-y-3">
              <Label className="flex items-center gap-2">
                <LinkIcon className="size-3.5" /> External Links
              </Label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <span className="text-[11px] text-neutral-500 uppercase tracking-wider">
                    Twitter / X
                  </span>
                  <Input
                    placeholder="https://x.com/..."
                    value={form.twitterUrl}
                    onChange={(e) => setField("twitterUrl", e.target.value)}
                    className="border-white/10 bg-white/5 text-white text-sm"
                  />
                </div>
                <div className="space-y-1">
                  <span className="text-[11px] text-neutral-500 uppercase tracking-wider">
                    Medium
                  </span>
                  <Input
                    placeholder="https://medium.com/..."
                    value={form.mediumUrl}
                    onChange={(e) => setField("mediumUrl", e.target.value)}
                    className="border-white/10 bg-white/5 text-white text-sm"
                  />
                </div>
                <div className="space-y-1">
                  <span className="text-[11px] text-neutral-500 uppercase tracking-wider">
                    daily.dev
                  </span>
                  <Input
                    placeholder="https://app.daily.dev/..."
                    value={form.dailyDevUrl}
                    onChange={(e) => setField("dailyDevUrl", e.target.value)}
                    className="border-white/10 bg-white/5 text-white text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="space-y-2">
              <Label htmlFor="blog-content">Content (Markdown)</Label>
              <Textarea
                id="blog-content"
                required
                rows={12}
                value={form.content}
                onChange={(e) => setField("content", e.target.value)}
                className="border-white/10 bg-white/5 text-white font-mono text-sm"
              />
            </div>

            {/* Tags + Read Time row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="blog-tags">Tags (comma separated)</Label>
                <Input
                  id="blog-tags"
                  value={form.tags}
                  onChange={(e) => setField("tags", e.target.value)}
                  className="border-white/10 bg-white/5 text-white"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="blog-readtime">Read Time</Label>
                <Input
                  id="blog-readtime"
                  placeholder="5 min read"
                  value={form.readTime}
                  onChange={(e) => setField("readTime", e.target.value)}
                  className="border-white/10 bg-white/5 text-white"
                />
              </div>
            </div>

            {/* Toggles */}
            <div className="flex gap-8">
              <div className="flex items-center gap-3">
                <Checkbox
                  id="blog-published"
                  checked={form.published}
                  onCheckedChange={(checked) =>
                    setField("published", checked === true)
                  }
                />
                <Label htmlFor="blog-published" className="text-sm text-neutral-300 cursor-pointer">
                  Published
                </Label>
              </div>
              <div className="flex items-center gap-3">
                <Checkbox
                  id="blog-featured"
                  checked={form.featured}
                  onCheckedChange={(checked) =>
                    setField("featured", checked === true)
                  }
                />
                <Label htmlFor="blog-featured" className="text-sm text-neutral-300 cursor-pointer">
                  Featured
                </Label>
              </div>
            </div>
          </form>
        </ScrollArea>
        <DialogFooter className="border-white/10 bg-neutral-950/95 px-6">
          <div className="flex w-full items-center justify-between">
            <div>
              {isEdit && (
                <Button
                  type="button"
                  variant="destructive"
                  size="sm"
                  disabled={deleting}
                  onClick={handleDelete}
                  className="gap-1.5"
                >
                  <Trash2 className="size-3.5" />
                  {deleting ? "Deleting..." : "Delete"}
                </Button>
              )}
            </div>
            <div className="flex gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
                className="border-white/10 text-neutral-400 hover:text-white"
              >
                Cancel
              </Button>
              <Button type="submit" form="blog-form" disabled={submitting}>
                {submitting
                  ? isEdit
                    ? "Saving..."
                    : "Creating..."
                  : isEdit
                    ? "Save Changes"
                    : "Create Post"}
              </Button>
            </div>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
