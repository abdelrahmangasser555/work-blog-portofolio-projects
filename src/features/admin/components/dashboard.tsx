"use client";

import { useEffect } from "react";
import { Eye, Clock, FileText, Users, Heart, Mail, Home } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StatCard } from "./shared";
import { AnalyticsTab } from "./analytics-tab";
import { BlogsTab } from "./blogs-tab";
import { SiteVisitsPanel } from "./site-visits-panel";
import { SolutionsTab } from "./solutions-tab";
import { BlogFormModal } from "./blog-form-modal";
import { SubscribersPanel } from "./subscribers-panel";
import { ReactionsPanel } from "./reactions-panel";
import { HomeAnalyticsPanel } from "./home-analytics-panel";
import { useAdminData } from "../hooks/use-admin-data";

export function Dashboard() {
  const { analytics, blogs, siteVisits, solutions, subscribers, reactions, homeVisits, loading, fetchData } = useAdminData();

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const totalViews = analytics.reduce((sum, a) => sum + (a.views || 0), 0);
  const totalVisitors = analytics.reduce((sum, a) => sum + (a.visitors?.length || 0), 0);
  const totalTime = analytics.reduce((sum, a) => sum + (a.totalTimeSpent || 0), 0);
  const uniqueHomeVisitors = new Set(homeVisits.map((v) => v.visitorId)).size;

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
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-4">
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
            <div className="grid gap-4 sm:grid-cols-3 mb-10">
              <StatCard label="Subscribers" value={subscribers.length} icon={Mail} />
              <StatCard label="Reactions" value={reactions.length} icon={Heart} />
              <StatCard label="Home Unique Users" value={uniqueHomeVisitors} icon={Home} />
            </div>

            <Tabs defaultValue="analytics" className="flex! flex-col! space-y-6">
              <TabsList className="bg-neutral-900 border border-white/[0.08]">
                <TabsTrigger value="analytics" className="text-sm data-[state=active]:bg-white/10 data-[state=active]:text-white text-neutral-400">
                  Analytics
                </TabsTrigger>
                <TabsTrigger value="blogs" className="text-sm data-[state=active]:bg-white/10 data-[state=active]:text-white text-neutral-400">
                  Blogs
                </TabsTrigger>
                <TabsTrigger value="home" className="text-sm data-[state=active]:bg-white/10 data-[state=active]:text-white text-neutral-400">
                  Home
                </TabsTrigger>
                <TabsTrigger value="visits" className="text-sm data-[state=active]:bg-white/10 data-[state=active]:text-white text-neutral-400">
                  Site Visits
                </TabsTrigger>
                <TabsTrigger value="solutions" className="text-sm data-[state=active]:bg-white/10 data-[state=active]:text-white text-neutral-400">
                  Solutions
                </TabsTrigger>
                <TabsTrigger value="subscribers" className="text-sm data-[state=active]:bg-white/10 data-[state=active]:text-white text-neutral-400">
                  Subscribers
                </TabsTrigger>
                <TabsTrigger value="reactions" className="text-sm data-[state=active]:bg-white/10 data-[state=active]:text-white text-neutral-400">
                  Reactions
                </TabsTrigger>
              </TabsList>

              <TabsContent value="analytics" className="space-y-6">
                <AnalyticsTab analytics={analytics} />
              </TabsContent>

              <TabsContent value="blogs" className="space-y-4">
                <BlogsTab blogs={blogs} onSaved={fetchData} />
              </TabsContent>

              <TabsContent value="home">
                <HomeAnalyticsPanel visits={homeVisits} />
              </TabsContent>

              <TabsContent value="visits">
                <SiteVisitsPanel visits={siteVisits} />
              </TabsContent>

              <TabsContent value="solutions" className="space-y-4">
                <SolutionsTab solutions={solutions} />
              </TabsContent>

              <TabsContent value="subscribers">
                <SubscribersPanel subscribers={subscribers} />
              </TabsContent>

              <TabsContent value="reactions">
                <ReactionsPanel reactions={reactions} />
              </TabsContent>
            </Tabs>
          </>
        )}
      </div>
    </div>
  );
}
