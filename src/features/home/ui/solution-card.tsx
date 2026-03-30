"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { GitHubStarsButton } from "@/components/ui/github-stars-button";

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
  rank?: number;
}

const numberStickers: Record<number, string> = {
  1: "/assets/flaticons/number 1.png",
  2: "/assets/flaticons/number 2.png",
  3: "/assets/flaticons/number 3.png",
  4: "/assets/flaticons/number 4.png",
  5: "/assets/flaticons/number 5.png",
  6: "/assets/flaticons/number 6.png",
  7: "/assets/flaticons/number 8.png",
  8: "/assets/flaticons/number 8.png",
};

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
  rank,
}: SolutionCardProps) {
  return (
    <motion.div
      whileHover="hover"
      initial="rest"
      variants={{
        rest: { scale: 1, rotateX: 0, rotateY: 0 },
        hover: { scale: 1.05, rotateX: -3, rotateY: 4 },
      }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
      style={{ transformPerspective: 900 }}
      className="group relative rounded-2xl border border-white/10 bg-neutral-950/60 backdrop-blur-sm transition-colors shadow-lg hover:shadow-2xl hover:shadow-white/[0.06] hover:border-white/20"
    >
      {/* Number ranking sticker */}
      {rank && numberStickers[rank] && (
        <motion.div
          variants={{
            rest: { scale: 1, rotate: -8 },
            hover: { scale: 1.15, rotate: 0 },
          }}
          className="absolute -top-5 -right-5 z-20"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={numberStickers[rank]}
            alt={`#${rank}`}
            className="size-14 drop-shadow-lg"
          />
        </motion.div>
      )}

      <Link href={href} className="block">
        {/* Stacked images area — no overflow hidden so cards pop out */}
        <div className="relative h-48 sm:h-56 mx-4 mt-4 rounded-xl bg-black/40">
          {/* Image 1 (back) */}
          <motion.div
            variants={{
              rest: { y: 0, rotate: -2, scale: 0.93, x: -4 },
              hover: { y: -28, rotate: -6, scale: 0.88, x: -16 },
            }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
            className="absolute inset-4 rounded-lg overflow-hidden shadow-2xl"
          >
            {image1 ? (
              <Image
                src={image1}
                alt={image1Alt}
                fill
                className="object-cover rounded-lg"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                quality={90}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-linear-to-br from-neutral-900 to-neutral-800">
                <span className="text-neutral-500 text-xs font-mono">{image1Alt}</span>
              </div>
            )}
          </motion.div>

          {/* Image 2 (front) */}
          <motion.div
            variants={{
              rest: { y: 12, rotate: 2, scale: 0.97, x: 4 },
              hover: { y: -16, rotate: 6, scale: 1.02, x: 16 },
            }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
            className="absolute inset-4 top-6 rounded-lg overflow-hidden shadow-2xl border border-white/10"
          >
            {image2 ? (
              <Image
                src={image2}
                alt={image2Alt}
                fill
                className="object-cover rounded-lg"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                quality={90}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-linear-to-br from-neutral-900 to-neutral-800">
                <span className="text-neutral-500 text-xs font-mono">{image2Alt}</span>
              </div>
            )}
          </motion.div>

          {/* Shine effect */}
          
        </div>

        {/* Content */}
        <div className="p-5 pt-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <h3 className="font-display text-xl font-bold text-white tracking-tight group-hover:text-cyan-300 transition-colors">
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
              <ArrowRight className="size-5 text-neutral-400 group-hover:text-cyan-400 transition-colors" />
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
