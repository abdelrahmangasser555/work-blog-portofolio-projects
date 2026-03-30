"use client";

import { useEffect, useRef } from "react";
import { getVisitorId } from "./use-unique-user";

export function useHomeAnalytics() {
  const tracked = useRef(false);
  const startTime = useRef(Date.now());

  useEffect(() => {
    if (tracked.current) return;
    tracked.current = true;

    const visitorId = getVisitorId();
    fetch("/api/analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug: "home", action: "home-visit", visitorId }),
    }).catch(() => {});
  }, []);

  useEffect(() => {
    const start = startTime.current;

    function sendTime() {
      const seconds = Math.round((Date.now() - start) / 1000);
      if (seconds > 2) {
        const visitorId = getVisitorId();
        navigator.sendBeacon(
          "/api/analytics",
          JSON.stringify({ slug: "home", action: "home-time", visitorId, timeSpent: seconds })
        );
      }
    }

    window.addEventListener("beforeunload", sendTime);
    return () => {
      sendTime();
      window.removeEventListener("beforeunload", sendTime);
    };
  }, []);
}
