"use client";

import { useState } from "react";
import { Layers, Globe, MapPin, ChevronDown, ChevronUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { SimpleBarChart } from "./shared";
import type { SolutionData } from "../types";

function SolutionGeoBreakdown({ visitors }: { visitors: SolutionData["visitors"] }) {
  const countryMap = new Map<string, number>();
  const cityMap = new Map<string, number>();
  for (const v of visitors || []) {
    const country = v.country || "Unknown";
    countryMap.set(country, (countryMap.get(country) || 0) + 1);
    if (v.city) {
      const city = `${v.city}${v.country ? `, ${v.country}` : ""}`;
      cityMap.set(city, (cityMap.get(city) || 0) + 1);
    }
  }
  const countries = Array.from(countryMap.entries())
    .sort(([, a], [, b]) => b - a)
    .slice(0, 10)
    .map(([label, value]) => ({ label, value }));
  const cities = Array.from(cityMap.entries())
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)
    .map(([label, value]) => ({ label, value }));

  if (countries.length === 0) {
    return (
      <p className="text-xs text-neutral-500 py-2 text-center">
        No geographic data yet.
      </p>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div>
        <p className="text-[10px] uppercase tracking-wider text-neutral-500 font-mono mb-2 flex items-center gap-1">
          <Globe className="size-3" /> By Country
        </p>
        <SimpleBarChart data={countries} />
      </div>
      {cities.length > 0 && (
        <div>
          <p className="text-[10px] uppercase tracking-wider text-neutral-500 font-mono mb-2 flex items-center gap-1">
            <MapPin className="size-3" /> Top Cities
          </p>
          <SimpleBarChart data={cities} />
        </div>
      )}
    </div>
  );
}

function SolutionVisitorTable({ visitors }: { visitors: SolutionData["visitors"] }) {
  const recent = (visitors || [])
    .sort((a, b) => new Date(b.visitedAt).getTime() - new Date(a.visitedAt).getTime())
    .slice(0, 10);

  if (recent.length === 0) return null;

  return (
    <div className="mt-3">
      <p className="text-[10px] uppercase tracking-wider text-neutral-500 font-mono mb-2">
        Recent Visitors
      </p>
      <div className="space-y-1.5">
        {recent.map((v, i) => (
          <div key={i} className="flex items-center justify-between text-[11px] font-mono rounded-lg bg-white/[0.02] px-3 py-1.5">
            <span className="text-neutral-400">
              {v.country || "Unknown"}{v.city ? `, ${v.city}` : ""}
            </span>
            <span className="text-neutral-600">
              {new Date(v.visitedAt).toLocaleDateString()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SolutionsTab({ solutions }: { solutions: SolutionData[] }) {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-lg text-white">Solution Pages</h2>
        <p className="text-xs text-neutral-500 font-mono">
          {solutions.length} solution{solutions.length !== 1 ? "s" : ""} tracked
        </p>
      </div>
      {solutions.map((sol) => {
        const isExpanded = expanded === sol.solutionSlug;
        return (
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
                <div className="flex items-center gap-3">
                  <a
                    href={`/solutions/${sol.solutionSlug}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-cyan-400 hover:text-cyan-300 transition-colors font-mono"
                  >
                    View page &rarr;
                  </a>
                  <button
                    onClick={() => setExpanded(isExpanded ? null : sol.solutionSlug)}
                    className="text-neutral-500 hover:text-white transition-colors"
                  >
                    {isExpanded ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
                  </button>
                </div>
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
              {isExpanded && (
                <div className="mt-4 space-y-4 border-t border-white/[0.06] pt-4">
                  <SolutionGeoBreakdown visitors={sol.visitors} />
                  <SolutionVisitorTable visitors={sol.visitors} />
                </div>
              )}
            </CardContent>
          </Card>
        );
      })}
      {solutions.length === 0 && (
        <p className="py-8 text-center text-neutral-500 text-sm">
          No solution analytics yet. Visit a solution page to start tracking.
        </p>
      )}
    </div>
  );
}
