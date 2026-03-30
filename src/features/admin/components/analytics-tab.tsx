"use client";

import { Eye, Clock, Users, Activity, MapPin, TrendingUp, BarChart3 } from "lucide-react";
import { PostTrend, VisitorDetailModal, SimpleBarChart } from "./shared";
import { ViewsOverTimeChart, GeoBreakdown } from "./analytics-charts";
import type { AnalyticsData } from "../types";

export function AnalyticsTab({ analytics }: { analytics: AnalyticsData[] }) {
  const chartData = analytics.map((a) => ({ label: a.blogSlug, value: a.views || 0 }));

  return (
    <div className="space-y-6">
      {/* Views Over Time */}
      <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6">
        <div className="flex items-center gap-2 mb-1">
          <TrendingUp className="size-4 text-cyan-400" />
          <h2 className="font-display text-lg text-white">Views Over Time</h2>
        </div>
        <p className="text-xs text-neutral-500 font-mono mb-5">
          Combined daily views across all blog posts
        </p>
        <ViewsOverTimeChart analytics={analytics} />
      </div>

      {/* Geographic Distribution */}
      <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6">
        <div className="flex items-center gap-2 mb-1">
          <MapPin className="size-4 text-emerald-400" />
          <h2 className="font-display text-lg text-white">Geographic Distribution</h2>
        </div>
        <p className="text-xs text-neutral-500 font-mono mb-5">
          Where your readers are coming from
        </p>
        <GeoBreakdown analytics={analytics} />
      </div>

      {/* Views by Post */}
      <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6">
        <div className="flex items-center gap-2 mb-4">
          <BarChart3 className="size-4 text-blue-400" />
          <h2 className="font-display text-lg text-white">Views by Blog Post</h2>
        </div>
        {chartData.length > 0 ? (
          <SimpleBarChart data={chartData} />
        ) : (
          <p className="text-sm text-neutral-500">No analytics data yet.</p>
        )}
      </div>

      {/* Per-Post Analytics */}
      <div className="space-y-4">
        <h2 className="font-display text-lg text-white">Per-Post Analytics</h2>
        {analytics.map((a) => {
          const topCountries = Array.from(
            (a.visitors || []).reduce((m, v) => {
              const c = v.country || "Unknown";
              m.set(c, (m.get(c) || 0) + 1);
              return m;
            }, new Map<string, number>())
          )
            .sort(([, x], [, y]) => y - x)
            .slice(0, 3);

          return (
            <div
              key={a.blogSlug}
              className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-5 space-y-3"
            >
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <h3 className="text-sm font-medium text-white font-mono">
                  {a.blogSlug}
                </h3>
                <div className="flex items-center gap-3">
                  <PostTrend viewHistory={a.viewHistory || []} />
                  <VisitorDetailModal visitors={a.visitors || []} />
                </div>
              </div>
              <div className="flex flex-wrap gap-4 text-xs text-neutral-400 font-mono">
                <span className="flex items-center gap-1">
                  <Eye className="size-3" /> {a.views} views
                </span>
                <span className="flex items-center gap-1">
                  <Users className="size-3" /> {a.visitors?.length || 0} visitors
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="size-3" /> {a.totalTimeSpent || 0}s total
                </span>
                <span className="flex items-center gap-1">
                  <Activity className="size-3" /> {a.avgTimeSpent || 0}s avg
                </span>
              </div>
              {topCountries.length > 0 && (
                <div className="flex items-center gap-2 flex-wrap">
                  <MapPin className="size-3 text-neutral-600 shrink-0" />
                  {topCountries.map(([country, count]) => (
                    <span
                      key={country}
                      className="rounded bg-white/5 px-2 py-0.5 text-[10px] font-mono text-neutral-400"
                    >
                      {country} &middot; {count}
                    </span>
                  ))}
                </div>
              )}
            </div>
          );
        })}
        {analytics.length === 0 && (
          <p className="text-sm text-neutral-500">
            No analytics recorded yet. Visit some blog posts first.
          </p>
        )}
      </div>
    </div>
  );
}
