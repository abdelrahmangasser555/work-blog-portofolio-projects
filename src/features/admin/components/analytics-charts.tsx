"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { SimpleBarChart } from "./shared";
import type { AnalyticsData } from "../types";

export function ViewsOverTimeChart({ analytics }: { analytics: AnalyticsData[] }) {
  const dateMap = new Map<string, number>();
  for (const a of analytics) {
    for (const v of a.viewHistory || []) {
      const day = String(v.date).slice(0, 10);
      dateMap.set(day, (dateMap.get(day) || 0) + v.count);
    }
  }
  const data = Array.from(dateMap.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, count]) => ({
      date: new Date(date).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      views: count,
    }));

  if (data.length === 0) {
    return (
      <p className="text-sm text-neutral-500 py-8 text-center">
        No view history yet — views will appear here as blog posts are visited.
      </p>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={220}>
      <AreaChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
        <defs>
          <linearGradient id="viewsGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
        <XAxis
          dataKey="date"
          tick={{ fontSize: 11, fill: "#737373" }}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          allowDecimals={false}
          tick={{ fontSize: 11, fill: "#737373" }}
          tickLine={false}
          axisLine={false}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "#0a0a0a",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "8px",
            fontSize: "12px",
          }}
          labelStyle={{ color: "#e5e5e5" }}
          itemStyle={{ color: "#06b6d4" }}
        />
        <Area
          type="monotone"
          dataKey="views"
          stroke="#06b6d4"
          strokeWidth={2}
          fill="url(#viewsGradient)"
          dot={false}
          activeDot={{ r: 4, fill: "#06b6d4" }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function GeoBreakdown({ analytics }: { analytics: AnalyticsData[] }) {
  const countryMap = new Map<string, number>();
  const cityMap = new Map<string, number>();
  for (const a of analytics) {
    for (const v of a.visitors || []) {
      const country = v.country || "Unknown";
      countryMap.set(country, (countryMap.get(country) || 0) + 1);
      if (v.city) {
        const city = `${v.city}${v.country ? `, ${v.country}` : ""}`;
        cityMap.set(city, (cityMap.get(city) || 0) + 1);
      }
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
      <p className="text-sm text-neutral-500 py-4 text-center">
        No geographic data yet — visitor locations will appear once blog posts are visited.
      </p>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div>
        <p className="text-xs uppercase tracking-wider text-neutral-500 font-mono mb-3">By Country</p>
        <SimpleBarChart data={countries} />
      </div>
      {cities.length > 0 && (
        <div>
          <p className="text-xs uppercase tracking-wider text-neutral-500 font-mono mb-3">Top Cities</p>
          <SimpleBarChart data={cities} />
        </div>
      )}
    </div>
  );
}
