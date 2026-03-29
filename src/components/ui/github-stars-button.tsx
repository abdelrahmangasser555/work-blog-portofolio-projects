"use client";

import { useEffect, useState } from "react";
import { Github, Star } from "@/components/icons/social-icons";
import { RaisedButton } from "@/components/ui/raised-button";

interface GitHubRepo {
  stargazers_count: number;
  html_url: string;
  name: string;
  full_name: string;
}

interface GitHubStarsButtonProps {
  repo: string;
  showLabel?: boolean;
  size?: "sm" | "default" | "lg";
  className?: string;
}

export function GitHubStarsButton({
  repo,
  showLabel = true,
  size = "sm",
  className,
}: GitHubStarsButtonProps) {
  const [starCount, setStarCount] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function fetchStars() {
      try {
        const response = await fetch(`https://api.github.com/repos/${repo}`);

        if (!response.ok) {
          throw new Error("Failed to fetch repository data");
        }

        const data: GitHubRepo = await response.json();

        if (isMounted) {
          setStarCount(data.stargazers_count);
          setIsLoading(false);
        }
      } catch (error) {
        console.error("Error fetching GitHub stars:", error);
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    fetchStars();

    return () => {
      isMounted = false;
    };
  }, [repo]);

  return (
    <a
      href={`https://github.com/${repo}`}
      target="_blank"
      rel="noopener noreferrer"
    >
      <RaisedButton
        size={size}
        className={`group rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm hover:bg-white/10 hover:border-orange-500/30 ${className || ""}`}
        color="#0d0d0d"
      >
        <div className="flex items-center gap-1.5">
          <Github className="size-4" />
          {showLabel && <span className="text-neutral-300 group-hover:text-white transition-colors">GitHub</span>}
        </div>
        <div className="flex items-center gap-1 text-sm">
          <Star className="size-3.5 text-neutral-400 group-hover:text-white transition-colors" />
          <span className="font-mono font-medium text-neutral-300 group-hover:text-white transition-colors">
            {isLoading ? "···" : starCount?.toLocaleString() || "0"}
          </span>
        </div>
      </RaisedButton>
    </a>
  );
}
