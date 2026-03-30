"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Globe, Monitor } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { AnalyticsData } from "../types";

/* ── Stat Card ── */
export function StatCard({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string | number;
  icon: React.ElementType;
}) {
  return (
    <Card className="border-white/[0.08] bg-white/[0.02]">
      <CardContent className="">
        <div className="flex items-center justify-between">
          <p className="text-xs font-medium uppercase tracking-wider text-neutral-500">
            {label}
          </p>
          <Icon className="size-4 text-neutral-600" />
        </div>
        <p className="mt-3 text-3xl font-bold tracking-tight text-white">
          {value}
        </p>
      </CardContent>
    </Card>
  );
}

/* ── Simple Bar Chart ── */
export function SimpleBarChart({ data }: { data: { label: string; value: number }[] }) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div className="space-y-2">
      {data.map((item) => (
        <div key={item.label} className="flex items-center gap-3">
          <span className="w-32 truncate text-xs text-neutral-400 font-mono">
            {item.label}
          </span>
          <div className="flex-1 h-6 rounded bg-white/5 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(item.value / max) * 100}%` }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="h-full rounded bg-gradient-to-r from-cyan-500/80 to-blue-500/80"
            />
          </div>
          <span className="w-12 text-right text-xs text-neutral-300 font-mono">
            {item.value}
          </span>
        </div>
      ))}
    </div>
  );
}

/* ── Post Trend Badge ── */
export function PostTrend({ viewHistory }: { viewHistory: { date: string; count: number }[] }) {
  const now = Date.now();
  const msPerDay = 86_400_000;
  const last7 = viewHistory
    .filter((v) => now - new Date(v.date).getTime() <= 7 * msPerDay)
    .reduce((s, v) => s + v.count, 0);
  const prev7 = viewHistory
    .filter((v) => {
      const age = now - new Date(v.date).getTime();
      return age > 7 * msPerDay && age <= 14 * msPerDay;
    })
    .reduce((s, v) => s + v.count, 0);
  const diff = last7 - prev7;
  if (last7 === 0) return null;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[10px] font-mono ${
        diff > 0
          ? "bg-emerald-500/15 text-emerald-400"
          : diff < 0
          ? "bg-red-500/15 text-red-400"
          : "bg-white/5 text-neutral-400"
      }`}
    >
      {last7} last 7d {diff !== 0 ? `(${diff > 0 ? "+" : ""}${diff} vs prev)` : ""}
    </span>
  );
}

/* ── Visitor Detail Modal ── */
export function VisitorDetailModal({ visitors }: { visitors: AnalyticsData["visitors"] }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className="text-xs text-cyan-400 hover:text-cyan-300 transition-colors font-mono">
          View {visitors.length} visitors
        </button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto bg-neutral-950 border-white/10 text-white">
        <DialogHeader>
          <DialogTitle className="font-display text-xl">Visitor Details</DialogTitle>
        </DialogHeader>
        <div className="space-y-3 mt-4">
          {visitors.length === 0 && (
            <p className="text-neutral-500 text-sm">No visitor data recorded yet.</p>
          )}
          {visitors.map((v, i) => (
            <div
              key={i}
              className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 space-y-2"
            >
              <div className="flex items-center gap-2 text-sm">
                <Globe className="size-3.5 text-neutral-500" />
                <span className="text-neutral-300 font-mono">{v.ip || "Unknown"}</span>
                {v.country && (
                  <span className="text-neutral-500">
                    {v.city ? `${v.city}, ` : ""}
                    {v.country}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2 text-xs text-neutral-500">
                <Monitor className="size-3" />
                <span className="truncate max-w-md">{v.userAgent || "Unknown"}</span>
              </div>
              <div className="flex items-center gap-4 text-xs">
                <span className="text-neutral-400">
                  {v.visitedAt
                    ? new Date(v.visitedAt).toLocaleString()
                    : "Unknown time"}
                </span>
                {v.timeSpent > 0 && (
                  <span className="text-cyan-400">{v.timeSpent}s spent</span>
                )}
                {v.referrer && (
                  <span className="text-neutral-500 truncate max-w-xs">
                    from {v.referrer}
                  </span>
                )}
              </div>
              {v.pagesVisited.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {v.pagesVisited.map((p, j) => (
                    <span
                      key={j}
                      className="rounded bg-white/5 px-2 py-0.5 text-[10px] font-mono text-neutral-400"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
