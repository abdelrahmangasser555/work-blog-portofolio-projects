"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GitHubStarsButton } from "@/components/ui/github-stars-button";
import { ImageFallback } from "@/components/ui/shared";

export interface SolutionCardProps {
  title: string;
  description: string;
  href: string;
  image1?: string | null;
  image1Alt?: string;
  image2?: string | null;
  image2Alt?: string;
  tags?: string[];
  repo?: string;
  accentColor?: string;
}

export function SolutionCard({
  title,
  description,
  href,
  image1,
  image1Alt = "Screenshot 1",
  image2,
  image2Alt = "Screenshot 2",
  tags = [],
  repo,
  accentColor = "orange",
}: SolutionCardProps) {
  const accentMap: Record<string, string> = {
    orange: "from-orange-500/20 to-orange-500/0 border-orange-500/20 hover:border-orange-500/40",
    pink: "from-pink-500/20 to-pink-500/0 border-pink-500/20 hover:border-pink-500/40",
    blue: "from-cyan-500/20 to-cyan-500/0 border-cyan-500/20 hover:border-cyan-500/40",
    green: "from-emerald-500/20 to-emerald-500/0 border-emerald-500/20 hover:border-emerald-500/40",
  };

  const accent = accentMap[accentColor] || accentMap.orange;

  return (
    <motion.div
      whileHover="hover"
      initial="rest"
      variants={{
        rest: { scale: 1, rotateX: 0, rotateY: 0 },
        hover: { scale: 1.04, rotateX: -2, rotateY: 3 },
      }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
      style={{ transformPerspective: 800 }}
      className={`group relative rounded-2xl border bg-gradient-to-b ${accent} bg-neutral-950/50 backdrop-blur-sm transition-colors overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-white/[0.04]`}
    >
      <Link href={href} className="block">
        {/* Stacked images area */}
        <div className="relative h-56 sm:h-64 overflow-hidden mx-4 mt-4 rounded-xl bg-black/40">
          {/* Image 1 (back) */}
          <motion.div
            variants={{
              rest: { y: 0, rotate: -1, scale: 0.95 },
              hover: { y: -20, rotate: -4, scale: 0.92 },
            }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
            className="absolute inset-2 rounded-lg overflow-hidden shadow-2xl"
          >
            <ImageFallback
              src={image1}
              alt={image1Alt}
              className="w-full h-full object-cover rounded-lg"
              fallbackText={image1Alt}
            />
          </motion.div>

          {/* Image 2 (front) */}
          <motion.div
            variants={{
              rest: { y: 20, rotate: 1, scale: 0.98 },
              hover: { y: -10, rotate: 4, scale: 1.05 },
            }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
            className="absolute inset-2 top-8 rounded-lg overflow-hidden shadow-2xl border border-white/10"
          >
            <ImageFallback
              src={image2}
              alt={image2Alt}
              className="w-full h-full object-cover rounded-lg"
              fallbackText={image2Alt}
            />
          </motion.div>

          {/* Shine effect */}
          <motion.div
            variants={{
              rest: { x: "-100%", opacity: 0 },
              hover: { x: "100%", opacity: 0.1 },
            }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent"
          />
        </div>

        {/* Content */}
        <div className="p-5 pt-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <h3 className="font-display text-xl font-bold text-white tracking-tight group-hover:text-orange-300 transition-colors">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-400 line-clamp-2">
                {description}
              </p>
            </div>
            <motion.div
              variants={{
                rest: { x: 0, opacity: 0.5 },
                hover: { x: 4, opacity: 1 },
              }}
              className="mt-1 shrink-0"
            >
              <ArrowRight className="size-5 text-neutral-400 group-hover:text-orange-400 transition-colors" />
            </motion.div>
          </div>

          {/* Tags */}
          {tags.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-white/5 border border-white/5 px-2 py-1 text-[10px] font-mono uppercase tracking-wider text-neutral-500"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </Link>

      {/* GitHub stars (outside the Link to avoid nesting <a>) */}
      {repo && (
        <div className="px-5 pb-4">
          <GitHubStarsButton repo={repo} size="sm" />
        </div>
      )}
    </motion.div>
  );
}
