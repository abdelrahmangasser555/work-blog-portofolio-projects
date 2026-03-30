"use client";

import { ThumbsUp, Lightbulb, ThumbsDown } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type { BlogReactionData } from "../types";

export function ReactionsPanel({ reactions }: { reactions: BlogReactionData[] }) {
  // Group by blog slug
  const bySlug = new Map<string, { like: number; helpful: number; dislike: number }>();
  for (const r of reactions) {
    const existing = bySlug.get(r.blogSlug) || { like: 0, helpful: 0, dislike: 0 };
    if (r.reaction in existing) existing[r.reaction]++;
    bySlug.set(r.blogSlug, existing);
  }

  const slugEntries = Array.from(bySlug.entries())
    .sort(([, a], [, b]) => (b.like + b.helpful + b.dislike) - (a.like + a.helpful + a.dislike));

  const totalLikes = reactions.filter((r) => r.reaction === "like").length;
  const totalHelpful = reactions.filter((r) => r.reaction === "helpful").length;
  const totalDislikes = reactions.filter((r) => r.reaction === "dislike").length;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-lg text-white">Blog Reactions</h2>
        <p className="text-xs text-neutral-500 font-mono">
          {reactions.length} total reaction{reactions.length !== 1 ? "s" : ""}
        </p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="border-cyan-500/10 bg-cyan-500/5">
          <CardContent className="flex items-center gap-3 py-4">
            <ThumbsUp className="size-5 text-cyan-400" />
            <div>
              <p className="text-2xl font-bold text-white">{totalLikes}</p>
              <p className="text-xs text-neutral-500 uppercase tracking-wider">Likes</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-amber-500/10 bg-amber-500/5">
          <CardContent className="flex items-center gap-3 py-4">
            <Lightbulb className="size-5 text-amber-400" />
            <div>
              <p className="text-2xl font-bold text-white">{totalHelpful}</p>
              <p className="text-xs text-neutral-500 uppercase tracking-wider">Helpful</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-red-500/10 bg-red-500/5">
          <CardContent className="flex items-center gap-3 py-4">
            <ThumbsDown className="size-5 text-red-400" />
            <div>
              <p className="text-2xl font-bold text-white">{totalDislikes}</p>
              <p className="text-xs text-neutral-500 uppercase tracking-wider">Dislikes</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {slugEntries.length === 0 ? (
        <p className="py-8 text-center text-neutral-500 text-sm">
          No reactions yet. They&apos;ll appear here as readers react to blog posts.
        </p>
      ) : (
        <Card className="border-white/[0.08] bg-white/[0.02]">
          <CardContent>
            <div className="space-y-3">
              {slugEntries.map(([slug, counts]) => (
                <div key={slug}>
                  <div className="flex items-center justify-between py-2">
                    <p className="text-sm font-medium text-white truncate max-w-[60%]">{slug}</p>
                    <div className="flex items-center gap-4 text-xs font-mono">
                      <span className="flex items-center gap-1 text-cyan-400">
                        <ThumbsUp className="size-3" /> {counts.like}
                      </span>
                      <span className="flex items-center gap-1 text-amber-400">
                        <Lightbulb className="size-3" /> {counts.helpful}
                      </span>
                      <span className="flex items-center gap-1 text-red-400">
                        <ThumbsDown className="size-3" /> {counts.dislike}
                      </span>
                    </div>
                  </div>
                  <Separator className="bg-white/[0.04]" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
