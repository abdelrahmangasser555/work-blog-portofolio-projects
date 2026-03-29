"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Calendar, ArrowRight } from "lucide-react";
import { ImageFallback } from "@/components/ui/shared";

export interface BlogCardProps {
  title: string;
  description: string;
  href: string;
  date: string;
  readTime?: string;
  image?: string | null;
  tags?: string[];
  featured?: boolean;
}

export function BlogCard({
  title,
  description,
  href,
  date,
  readTime,
  image,
  tags = [],
  featured = false,
}: BlogCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`group relative rounded-2xl border ${
        featured
          ? "border-pink-500/20 bg-gradient-to-b from-pink-500/10 to-transparent"
          : "border-white/10 bg-white/[0.02]"
      } overflow-hidden backdrop-blur-sm hover:border-white/20 transition-colors`}
    >
      <Link href={href} className="block">
        {/* Image */}
        <div className="relative h-40 overflow-hidden">
          <ImageFallback
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            fallbackText={title}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          {featured && (
            <span className="absolute top-3 left-3 rounded-full bg-pink-500/90 px-3 py-1 text-[10px] font-mono uppercase tracking-wider text-white">
              Featured
            </span>
          )}
        </div>

        {/* Content */}
        <div className="p-5">
          <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-wider text-neutral-500">
            <span className="flex items-center gap-1.5">
              <Calendar className="size-3" />
              {date}
            </span>
            {readTime && (
              <>
                <span className="text-neutral-700">·</span>
                <span>{readTime}</span>
              </>
            )}
          </div>

          <h3 className="mt-3 font-display text-lg font-bold text-white tracking-tight group-hover:text-pink-300 transition-colors line-clamp-2">
            {title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-neutral-400 line-clamp-2">
            {description}
          </p>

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

          <div className="mt-4 flex items-center gap-2 text-xs font-medium text-neutral-400 group-hover:text-pink-400 transition-colors">
            Read more
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
