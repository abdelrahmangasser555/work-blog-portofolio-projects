"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Eye,
  Clock,
  FileText,
  Users,
  Plus,
  X,
  Globe,
  Monitor,
  TrendingUp,
  BarChart3,
  Layers,
  Pencil,
  Trash2,
  Link as LinkIcon,
  ImageIcon,
  Video,
  MapPin,
  Activity,
} from "lucide-react";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const PASSCODE = "2106";

/* ── Types ── */
interface AnalyticsData {
  blogSlug: string;
  views: number;
  uniqueVisitors: number;
  totalTimeSpent: number;
  avgTimeSpent: number;
  viewHistory: { date: string; count: number }[];
  visitors: {
    ip: string;
    userAgent: string;
    referrer: string;
    country: string;
    city: string;
    visitedAt: string;
    timeSpent: number;
    pagesVisited: string[];
  }[];
}

interface BlogData {
  _id?: string;
  slug: string;
  title: string;
  description: string;
  content: string;
  coverImage?: string | null;
  youtubeUrl?: string | null;
  twitterUrl?: string | null;
  mediumUrl?: string | null;
  dailyDevUrl?: string | null;
  tags: string[];
  author?: string;
  published: boolean;
  featured: boolean;
  views: number;
  readTime?: string;
  createdAt: string;
}

interface SiteVisitData {
  _id: string;
  ip: string;
  userAgent: string;
  referrer: string;
  pagesVisited: { page: string; enteredAt: string; leftAt: string }[];
  totalTimeSpent: number;
  createdAt: string;
}

interface SolutionData {
  _id: string;
  solutionSlug: string;
  title: string;
  views: number;
  uniqueVisitors: number;
  totalTimeSpent: number;
  lastViewed: string;
  visitors: {
    ip: string;
    userAgent: string;
    referrer: string;
    visitedAt: string;
    timeSpent: number;
  }[];
}

/* ── OTP Gate ── */
function OTPGate({ onAuth }: { onAuth: () => void }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);

  function handleComplete(otp: string) {
    if (otp === PASSCODE) {
      onAuth();
    } else {
      setError(true);
      setValue("");
      setTimeout(() => setError(false), 1500);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-black">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-8"
      >
        <div>
          <h1 className="font-display text-4xl text-white">Admin</h1>
          <p className="mt-2 text-sm text-neutral-500">Enter the 4-digit passcode</p>
        </div>

        <div className="flex justify-center">
          <InputOTP
            maxLength={4}
            value={value}
            onChange={setValue}
            onComplete={handleComplete}
          >
            <InputOTPGroup>
              <InputOTPSlot index={0} className="size-14 text-xl text-white border-neutral-700 bg-neutral-900" />
              <InputOTPSlot index={1} className="size-14 text-xl text-white border-neutral-700 bg-neutral-900" />
              <InputOTPSlot index={2} className="size-14 text-xl text-white border-neutral-700 bg-neutral-900" />
              <InputOTPSlot index={3} className="size-14 text-xl text-white border-neutral-700 bg-neutral-900" />
            </InputOTPGroup>
          </InputOTP>
        </div>

        <AnimatePresence>
          {error && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-sm text-red-400"
            >
              Wrong passcode. Try again.
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

/* ── Stat Card ── */
function StatCard({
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
function SimpleBarChart({ data }: { data: { label: string; value: number }[] }) {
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

/* ── Views Over Time Chart ── */
function ViewsOverTimeChart({ analytics }: { analytics: AnalyticsData[] }) {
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

/* ── Geo Breakdown ── */
function GeoBreakdown({ analytics }: { analytics: AnalyticsData[] }) {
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

/* ── Post Trend Badge ── */
function PostTrend({ viewHistory }: { viewHistory: { date: string; count: number }[] }) {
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
      <Activity className="size-3" />
      {last7} last 7d {diff !== 0 ? `(${diff > 0 ? "+" : ""}${diff} vs prev)` : ""}
    </span>
  );
}

/* ── Visitor Detail Modal ── */
function VisitorDetailModal({ visitors }: { visitors: AnalyticsData["visitors"] }) {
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

/* ── Blog Form Modal (Create + Edit) ── */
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

function BlogFormModal({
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

  // Populate form when editing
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

            {/* Actions are in the DialogFooter below */}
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

/* ── Site Visits Table ── */
function SiteVisitsPanel({ visits }: { visits: SiteVisitData[] }) {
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

/* ── Main Admin Dashboard ── */
function Dashboard() {
  const [analytics, setAnalytics] = useState<AnalyticsData[]>([]);
  const [blogs, setBlogs] = useState<BlogData[]>([]);
  const [siteVisits, setSiteVisits] = useState<SiteVisitData[]>([]);
  const [solutions, setSolutions] = useState<SolutionData[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [analyticsRes, blogsRes, visitsRes, solutionsRes] = await Promise.all([
        fetch("/api/admin/analytics"),
        fetch("/api/admin/blogs"),
        fetch("/api/admin/analytics?type=visits"),
        fetch("/api/admin/solutions"),
      ]);
      const [analyticsData, blogsData, visitsData, solutionsData] = await Promise.all([
        analyticsRes.json(),
        blogsRes.json(),
        visitsRes.json(),
        solutionsRes.json(),
      ]);
      setAnalytics(Array.isArray(analyticsData) ? analyticsData : []);
      setBlogs(Array.isArray(blogsData) ? blogsData : []);
      setSiteVisits(Array.isArray(visitsData) ? visitsData : []);
      setSolutions(Array.isArray(solutionsData) ? solutionsData : []);
    } catch {
      // Leave empty arrays
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const totalViews = analytics.reduce((sum, a) => sum + (a.views || 0), 0);
  const totalVisitors = analytics.reduce(
    (sum, a) => sum + (a.visitors?.length || 0),
    0
  );
  const totalTime = analytics.reduce(
    (sum, a) => sum + (a.totalTimeSpent || 0),
    0
  );

  const chartData = blogs.map((b) => {
    const a = analytics.find((an) => an.blogSlug === b.slug);
    return { label: b.slug, value: a?.views || b.views || 0 };
  });

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="font-display text-4xl text-white">Dashboard</h1>
            <p className="mt-1 text-sm text-neutral-500 font-mono">
              Admin &middot; Analytics &middot; Content
            </p>
          </div>
          <BlogFormModal onSaved={fetchData} />
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="size-8 animate-spin rounded-full border-2 border-neutral-700 border-t-white" />
          </div>
        ) : (
          <>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-10">
              <StatCard label="Total Views" value={totalViews} icon={Eye} />
              <StatCard label="Blog Posts" value={blogs.length} icon={FileText} />
              <StatCard label="Visitors" value={totalVisitors} icon={Users} />
              <StatCard
                label="Avg Time"
                value={
                  totalVisitors > 0
                    ? `${Math.round(totalTime / Math.max(totalVisitors, 1))}s`
                    : "0s"
                }
                icon={Clock}
              />
            </div>

            <Tabs defaultValue="analytics" className="flex! flex-col! space-y-6">
              <TabsList className="bg-neutral-900 border border-white/[0.08]">
                <TabsTrigger value="analytics" className="text-sm data-[state=active]:bg-white/10 data-[state=active]:text-white text-neutral-400">
                  Analytics
                </TabsTrigger>
                <TabsTrigger value="blogs" className="text-sm data-[state=active]:bg-white/10 data-[state=active]:text-white text-neutral-400">
                  Blogs
                </TabsTrigger>
                <TabsTrigger value="visits" className="text-sm data-[state=active]:bg-white/10 data-[state=active]:text-white text-neutral-400">
                  Site Visits
                </TabsTrigger>
                <TabsTrigger value="solutions" className="text-sm data-[state=active]:bg-white/10 data-[state=active]:text-white text-neutral-400">
                  Solutions
                </TabsTrigger>
              </TabsList>

              <TabsContent value="analytics" className="space-y-6">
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
              </TabsContent>

              <TabsContent value="blogs" className="space-y-4">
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
                        <span>
                          {new Date(blog.createdAt).toLocaleDateString()}
                        </span>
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
                        onSaved={fetchData}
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
              </TabsContent>

              <TabsContent value="visits">
                <SiteVisitsPanel visits={siteVisits} />
              </TabsContent>

              <TabsContent value="solutions" className="space-y-4">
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
              </TabsContent>
            </Tabs>
          </>
        )}
      </div>
    </div>
  );
}

/* ── Page ── */
export default function AdminPage() {
  const [authed, setAuthed] = useState(false);

  // Only show admin locally via env var check
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    // In development, always allow. In production, check env.
    if (
      process.env.NODE_ENV === "development" ||
      process.env.NEXT_PUBLIC_ENABLE_ADMIN === "true"
    ) {
      setAllowed(true);
    }
  }, []);

  if (!allowed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black">
        <div className="text-center">
          <X className="mx-auto size-12 text-neutral-700" />
          <p className="mt-4 text-lg text-neutral-500">Not available</p>
        </div>
      </div>
    );
  }

  if (!authed) {
    return <OTPGate onAuth={() => setAuthed(true)} />;
  }

  return <Dashboard />;
}
