"use client";

import { Globe, MapPin, Users, Eye, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { SimpleBarChart } from "./shared";
import type { HomeVisitData } from "../types";

export function HomeAnalyticsPanel({ visits }: { visits: HomeVisitData[] }) {
  const uniqueVisitors = new Set(visits.map((v) => v.visitorId)).size;
  const totalVisits = visits.length;
  const avgTime =
    visits.length > 0
      ? Math.round(visits.reduce((s, v) => s + (v.timeSpent || 0), 0) / visits.length)
      : 0;

  // Geo breakdown
  const countryMap = new Map<string, number>();
  const cityMap = new Map<string, number>();
  for (const v of visits) {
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

  // Recent visitors
  const recent = visits.slice(0, 15);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-lg text-white">Home Page Analytics</h2>
        <p className="text-xs text-neutral-500 font-mono">
          {totalVisits} visit{totalVisits !== 1 ? "s" : ""}
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Card className="border-white/[0.08] bg-white/[0.02]">
          <CardContent className="flex items-center gap-3 py-4">
            <Eye className="size-5 text-cyan-400" />
            <div>
              <p className="text-2xl font-bold text-white">{totalVisits}</p>
              <p className="text-xs text-neutral-500 uppercase tracking-wider">Total Visits</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-white/[0.08] bg-white/[0.02]">
          <CardContent className="flex items-center gap-3 py-4">
            <Users className="size-5 text-emerald-400" />
            <div>
              <p className="text-2xl font-bold text-white">{uniqueVisitors}</p>
              <p className="text-xs text-neutral-500 uppercase tracking-wider">Unique Users</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-white/[0.08] bg-white/[0.02]">
          <CardContent className="flex items-center gap-3 py-4">
            <Clock className="size-5 text-amber-400" />
            <div>
              <p className="text-2xl font-bold text-white">{avgTime}s</p>
              <p className="text-xs text-neutral-500 uppercase tracking-wider">Avg Time</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Geo Breakdown */}
      {countries.length > 0 && (
        <Card className="border-white/[0.08] bg-white/[0.02]">
          <CardContent>
            <p className="mb-4 text-sm font-medium text-white">Geographic Breakdown</p>
            <div className="grid gap-6 md:grid-cols-2">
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
          </CardContent>
        </Card>
      )}

      {/* Recent Visitors */}
      {recent.length > 0 && (
        <Card className="border-white/[0.08] bg-white/[0.02]">
          <CardContent>
            <p className="mb-3 text-sm font-medium text-white">Recent Home Page Visitors</p>
            <div className="space-y-1.5">
              {recent.map((v) => (
                <div key={v._id}>
                  <div className="flex items-center justify-between py-2 text-[11px] font-mono">
                    <div className="flex items-center gap-3">
                      <span className="text-neutral-300">
                        {v.country || "Unknown"}{v.city ? `, ${v.city}` : ""}
                      </span>
                      <span className="text-neutral-600 truncate max-w-[200px]">
                        {v.visitorId?.slice(0, 8)}...
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-neutral-500">
                      {v.timeSpent > 0 && <span>{v.timeSpent}s</span>}
                      <span>{new Date(v.visitedAt || v.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <Separator className="bg-white/[0.04]" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {visits.length === 0 && (
        <p className="py-8 text-center text-neutral-500 text-sm">
          No home page analytics yet. Visits will appear as users view the home page.
        </p>
      )}
    </div>
  );
}
