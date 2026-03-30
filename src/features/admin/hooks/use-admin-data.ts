"use client";

import { useState, useCallback } from "react";
import type { AnalyticsData, BlogData, SiteVisitData, SolutionData, SubscriberData, BlogReactionData, HomeVisitData } from "../types";

export function useAdminData() {
  const [analytics, setAnalytics] = useState<AnalyticsData[]>([]);
  const [blogs, setBlogs] = useState<BlogData[]>([]);
  const [siteVisits, setSiteVisits] = useState<SiteVisitData[]>([]);
  const [solutions, setSolutions] = useState<SolutionData[]>([]);
  const [subscribers, setSubscribers] = useState<SubscriberData[]>([]);
  const [reactions, setReactions] = useState<BlogReactionData[]>([]);
  const [homeVisits, setHomeVisits] = useState<HomeVisitData[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [analyticsRes, blogsRes, visitsRes, solutionsRes, subscribersRes, reactionsRes, homeRes] = await Promise.all([
        fetch("/api/admin/analytics"),
        fetch("/api/admin/blogs"),
        fetch("/api/admin/analytics?type=visits"),
        fetch("/api/admin/solutions"),
        fetch("/api/subscribe"),
        fetch("/api/admin/analytics?type=reactions"),
        fetch("/api/analytics?type=home"),
      ]);
      const [analyticsData, blogsData, visitsData, solutionsData, subscribersData, reactionsData, homeData] = await Promise.all([
        analyticsRes.json(),
        blogsRes.json(),
        visitsRes.json(),
        solutionsRes.json(),
        subscribersRes.json(),
        reactionsRes.json(),
        homeRes.json(),
      ]);
      setAnalytics(Array.isArray(analyticsData) ? analyticsData : []);
      setBlogs(Array.isArray(blogsData) ? blogsData : []);
      setSiteVisits(Array.isArray(visitsData) ? visitsData : []);
      setSolutions(Array.isArray(solutionsData) ? solutionsData : []);
      setSubscribers(Array.isArray(subscribersData) ? subscribersData : []);
      setReactions(Array.isArray(reactionsData) ? reactionsData : []);
      setHomeVisits(Array.isArray(homeData) ? homeData : []);
    } catch {
      // Leave empty arrays
    } finally {
      setLoading(false);
    }
  }, []);

  return { analytics, blogs, siteVisits, solutions, subscribers, reactions, homeVisits, loading, fetchData };
}
