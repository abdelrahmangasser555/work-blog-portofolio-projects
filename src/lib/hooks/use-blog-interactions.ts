"use client";

import { useState, useEffect, useCallback } from "react";
import { getVisitorId } from "./use-unique-user";

const REACTIONS_KEY = "tt_blog_reactions";
const SUBSCRIBED_KEY = "tt_subscribed";

type ReactionType = "like" | "helpful" | "dislike";

interface ReactionCounts {
  like: number;
  helpful: number;
  dislike: number;
}

function getSavedReactions(): Record<string, ReactionType> {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem(REACTIONS_KEY) || "{}");
  } catch {
    return {};
  }
}

function saveReaction(slug: string, reaction: ReactionType | null) {
  const saved = getSavedReactions();
  if (reaction) {
    saved[slug] = reaction;
  } else {
    delete saved[slug];
  }
  localStorage.setItem(REACTIONS_KEY, JSON.stringify(saved));
}

export function useBlogReactions(slug: string) {
  const [counts, setCounts] = useState<ReactionCounts>({ like: 0, helpful: 0, dislike: 0 });
  const [userReaction, setUserReaction] = useState<ReactionType | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const saved = getSavedReactions();
    setUserReaction(saved[slug] || null);

    fetch(`/api/analytics?slug=${slug}&type=reactions`)
      .then((r) => r.json())
      .then((data) => {
        if (data.counts) setCounts(data.counts);
      })
      .catch(() => {});
  }, [slug]);

  const react = useCallback(
    async (reaction: ReactionType) => {
      if (loading) return;
      setLoading(true);

      const visitorId = getVisitorId();
      const isSame = userReaction === reaction;

      try {
        const res = await fetch("/api/analytics", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            slug,
            action: "reaction",
            reaction: isSame ? null : reaction,
            visitorId,
          }),
        });
        const data = await res.json();
        if (data.counts) setCounts(data.counts);

        if (isSame) {
          setUserReaction(null);
          saveReaction(slug, null);
        } else {
          setUserReaction(reaction);
          saveReaction(slug, reaction);
        }
      } catch {
        // silent
      } finally {
        setLoading(false);
      }
    },
    [slug, userReaction, loading]
  );

  return { counts, userReaction, react, loading };
}

export function useSubscription() {
  const [isSubscribed, setIsSubscribed] = useState(false);

  useEffect(() => {
    setIsSubscribed(localStorage.getItem(SUBSCRIBED_KEY) === "true");
  }, []);

  const subscribe = useCallback(async (email: string) => {
    const res = await fetch("/api/subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const data = await res.json();
    if (data.success) {
      localStorage.setItem(SUBSCRIBED_KEY, "true");
      setIsSubscribed(true);
    }
    return data;
  }, []);

  return { isSubscribed, subscribe };
}
