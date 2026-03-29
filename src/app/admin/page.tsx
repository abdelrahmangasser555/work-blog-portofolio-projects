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
  tags: string[];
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
      <CardContent className="p-5">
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

/* ── Create Blog Modal ── */
function CreateBlogModal({ onCreated }: { onCreated: () => void }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    title: "",
    slug: "",
    description: "",
    content: "",
    tags: "",
    published: true,
    featured: false,
  });
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/admin/blogs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          tags: form.tags
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean),
        }),
      });
      if (res.ok) {
        setOpen(false);
        setForm({
          title: "",
          slug: "",
          description: "",
          content: "",
          tags: "",
          published: true,
          featured: false,
        });
        onCreated();
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2">
          <Plus className="size-4" />
          New Blog
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-neutral-950 border-white/10 text-white">
        <DialogHeader>
          <DialogTitle className="font-display text-xl">Create New Blog Post</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="blog-title">Title</Label>
            <Input
              id="blog-title"
              required
              value={form.title}
              onChange={(e) =>
                setForm((f) => ({
                  ...f,
                  title: e.target.value,
                  slug: e.target.value
                    .toLowerCase()
                    .replace(/[^a-z0-9]+/g, "-")
                    .replace(/(^-|-$)/g, ""),
                }))
              }
              className="border-white/10 bg-white/5 text-white"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="blog-slug">Slug</Label>
            <Input
              id="blog-slug"
              required
              value={form.slug}
              onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
              className="border-white/10 bg-white/5 text-white font-mono"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="blog-description">Description</Label>
            <Input
              id="blog-description"
              required
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              className="border-white/10 bg-white/5 text-white"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="blog-content">Content (Markdown)</Label>
            <Textarea
              id="blog-content"
              required
              rows={10}
              value={form.content}
              onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))}
              className="border-white/10 bg-white/5 text-white font-mono"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="blog-tags">Tags (comma separated)</Label>
            <Input
              id="blog-tags"
              value={form.tags}
              onChange={(e) => setForm((f) => ({ ...f, tags: e.target.value }))}
              className="border-white/10 bg-white/5 text-white"
            />
          </div>
          <div className="flex gap-6">
            <label className="flex items-center gap-2 text-sm text-neutral-300">
              <input
                type="checkbox"
                checked={form.published}
                onChange={(e) =>
                  setForm((f) => ({ ...f, published: e.target.checked }))
                }
                className="rounded"
              />
              Published
            </label>
            <label className="flex items-center gap-2 text-sm text-neutral-300">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) =>
                  setForm((f) => ({ ...f, featured: e.target.checked }))
                }
                className="rounded"
              />
              Featured
            </label>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              className="border-white/10 text-neutral-400 hover:text-white"
            >
              Cancel
            </Button>
            <Button type="submit" disabled={submitting}>
              {submitting ? "Creating..." : "Create Post"}
            </Button>
          </div>
        </form>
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
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [analyticsRes, blogsRes, visitsRes] = await Promise.all([
        fetch("/api/admin/analytics"),
        fetch("/api/admin/blogs"),
        fetch("/api/admin/analytics?type=visits"),
      ]);
      const [analyticsData, blogsData, visitsData] = await Promise.all([
        analyticsRes.json(),
        blogsRes.json(),
        visitsRes.json(),
      ]);
      setAnalytics(Array.isArray(analyticsData) ? analyticsData : []);
      setBlogs(Array.isArray(blogsData) ? blogsData : []);
      setSiteVisits(Array.isArray(visitsData) ? visitsData : []);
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
          <CreateBlogModal onCreated={fetchData} />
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
              </TabsList>

              <TabsContent value="analytics" className="space-y-6">
                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6">
                  <h2 className="font-display text-lg text-white mb-4">
                    Views by Blog Post
                  </h2>
                  {chartData.length > 0 ? (
                    <SimpleBarChart data={chartData} />
                  ) : (
                    <p className="text-sm text-neutral-500">No analytics data yet.</p>
                  )}
                </div>

                <div className="space-y-4">
                  <h2 className="font-display text-lg text-white">
                    Per-Post Analytics
                  </h2>
                  {analytics.map((a) => (
                    <div
                      key={a.blogSlug}
                      className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-5"
                    >
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-medium text-white font-mono">
                          {a.blogSlug}
                        </h3>
                        <VisitorDetailModal visitors={a.visitors || []} />
                      </div>
                      <div className="mt-3 flex gap-6 text-xs text-neutral-400 font-mono">
                        <span>{a.views} views</span>
                        <span>{a.visitors?.length || 0} visitors</span>
                        <span>{a.totalTimeSpent || 0}s total time</span>
                        <span>
                          {a.avgTimeSpent || 0}s avg
                        </span>
                      </div>
                    </div>
                  ))}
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
                    <div>
                      <h3 className="font-medium text-white">{blog.title}</h3>
                      <div className="mt-1 flex items-center gap-3 text-xs text-neutral-500 font-mono">
                        <span>{blog.slug}</span>
                        <span>{blog.views} views</span>
                        <span>
                          {new Date(blog.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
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
