"use client";

import { useState, useCallback } from "react";
import type { AnalyticsData, BlogData, SiteVisitData, SolutionData } from "../types";

export function useAdminData() {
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

  return { analytics, blogs, siteVisits, solutions, loading, fetchData };
}
