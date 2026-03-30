"use client";

import { Layers } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type { SolutionData } from "../types";

export function SolutionsTab({ solutions }: { solutions: SolutionData[] }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-lg text-white">Solution Pages</h2>
        <p className="text-xs text-neutral-500 font-mono">
          {solutions.length} solution{solutions.length !== 1 ? "s" : ""} tracked
        </p>
      </div>
      {solutions.map((sol) => (
        <Card key={sol.solutionSlug} className="border-white/[0.08] bg-white/[0.02]">
          <CardContent className="">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-xl bg-white/5">
                  <Layers className="size-5 text-neutral-400" />
                </div>
                <div>
                  <h3 className="font-medium text-white">{sol.title}</h3>
                  <p className="text-xs text-neutral-500 font-mono">/solutions/{sol.solutionSlug}</p>
                </div>
              </div>
              <a
                href={`/solutions/${sol.solutionSlug}`}
                target="_blank"
                rel="noreferrer"
                className="text-xs text-cyan-400 hover:text-cyan-300 transition-colors font-mono"
              >
                View page &rarr;
              </a>
            </div>
            <Separator className="my-4 bg-white/[0.06]" />
            <div className="grid grid-cols-3 gap-4">
              <div>
                <p className="text-2xl font-bold text-white">{sol.views}</p>
                <p className="text-xs text-neutral-500 uppercase tracking-wider">Views</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{sol.visitors?.length || 0}</p>
                <p className="text-xs text-neutral-500 uppercase tracking-wider">Visitors</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">
                  {sol.totalTimeSpent > 0
                    ? `${Math.round(sol.totalTimeSpent / Math.max(sol.visitors?.length || 1, 1))}s`
                    : "0s"}
                </p>
                <p className="text-xs text-neutral-500 uppercase tracking-wider">Avg Time</p>
              </div>
            </div>
            {sol.lastViewed && (
              <p className="mt-3 text-[11px] text-neutral-600 font-mono">
                Last viewed {new Date(sol.lastViewed).toLocaleString()}
              </p>
            )}
          </CardContent>
        </Card>
      ))}
      {solutions.length === 0 && (
        <p className="py-8 text-center text-neutral-500 text-sm">
          No solution analytics yet. Visit a solution page to start tracking.
        </p>
      )}
    </div>
  );
}
