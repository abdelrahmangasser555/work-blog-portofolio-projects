"use client";

import { useEffect, useRef } from "react";

export function useSolutionAnalytics(slug: string, title: string) {
  const tracked = useRef(false);
  const startTime = useRef(Date.now());

  // Track page view once
  useEffect(() => {
    if (tracked.current) return;
    tracked.current = true;

    fetch("/api/analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug, action: "solution", title }),
    }).catch(() => {});
  }, [slug, title]);

  // Track time spent on unmount / page leave
  useEffect(() => {
    const start = startTime.current;

    function sendTime() {
      const seconds = Math.round((Date.now() - start) / 1000);
      if (seconds > 2) {
        navigator.sendBeacon(
          "/api/analytics",
          JSON.stringify({ slug, action: "solution-time", timeSpent: seconds })
        );
      }
    }

    window.addEventListener("beforeunload", sendTime);
    return () => {
      sendTime();
      window.removeEventListener("beforeunload", sendTime);
    };
  }, [slug]);
}
