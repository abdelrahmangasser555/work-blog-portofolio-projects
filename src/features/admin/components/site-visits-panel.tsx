"use client";

import { Globe, Monitor } from "lucide-react";
import type { SiteVisitData } from "../types";

export function SiteVisitsPanel({ visits }: { visits: SiteVisitData[] }) {
  return (
    <div className="space-y-3">
      {visits.length === 0 && (
        <p className="py-8 text-center text-neutral-500 text-sm">
          No site visits recorded yet.
        </p>
      )}
      {visits.map((visit) => (
        <div
          key={visit._id}
          className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm">
              <Globe className="size-3.5 text-neutral-500" />
              <span className="font-mono text-neutral-300">{visit.ip || "Unknown"}</span>
            </div>
            <span className="text-xs text-neutral-500">
              {new Date(visit.createdAt).toLocaleString()}
            </span>
          </div>
          <div className="mt-2 flex items-center gap-2 text-xs text-neutral-500">
            <Monitor className="size-3" />
            <span className="truncate max-w-lg">{visit.userAgent || "Unknown"}</span>
          </div>
          {visit.totalTimeSpent > 0 && (
            <p className="mt-1 text-xs text-cyan-400">{visit.totalTimeSpent}s total</p>
          )}
          {visit.pagesVisited.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {visit.pagesVisited.map((p, i) => (
                <span
                  key={i}
                  className="rounded bg-white/5 px-2 py-0.5 text-[10px] font-mono text-neutral-400"
                >
                  {p.page}
                </span>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
