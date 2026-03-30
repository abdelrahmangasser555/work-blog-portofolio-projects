"use client";

import { Mail, Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { SubscriberData } from "../types";

export function SubscribersPanel({ subscribers }: { subscribers: SubscriberData[] }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-lg text-white">Email Subscribers</h2>
        <p className="text-xs text-neutral-500 font-mono">
          {subscribers.length} subscriber{subscribers.length !== 1 ? "s" : ""}
        </p>
      </div>

      {subscribers.length === 0 ? (
        <p className="py-8 text-center text-neutral-500 text-sm">
          No subscribers yet. They&apos;ll appear here as readers subscribe from blog posts.
        </p>
      ) : (
        <Card className="border-white/[0.08] bg-white/[0.02]">
          <CardContent>
            <div className="space-y-2">
              {subscribers.map((sub) => (
                <div
                  key={sub._id}
                  className="flex items-center justify-between rounded-lg bg-white/[0.02] px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex size-8 items-center justify-center rounded-lg bg-orange-500/10">
                      <Mail className="size-4 text-orange-400" />
                    </div>
                    <span className="text-sm text-white font-mono">{sub.email}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] text-neutral-500 font-mono">
                    <Calendar className="size-3" />
                    {new Date(sub.subscribedAt || sub.createdAt).toLocaleDateString()}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
