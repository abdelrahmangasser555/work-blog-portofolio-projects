'use client';

import { useRef, ReactNode } from 'react';
import { motion, useInView } from 'framer-motion';
import Image from 'next/image';

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function FadeIn({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.6, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SlideIn({
  children,
  className,
  delay = 0,
  direction = 'left',
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'left' | 'right' | 'up' | 'down';
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  const dirMap = {
    left: { x: -40, y: 0 },
    right: { x: 40, y: 0 },
    up: { x: 0, y: 40 },
    down: { x: 0, y: -40 },
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, ...dirMap[direction] }}
      animate={inView ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, ...dirMap[direction] }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionTag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.28em] text-neutral-400">
      {children}
    </span>
  );
}

export function GlowText({
  children,
  className = '',
  color = 'orange',
}: {
  children: ReactNode;
  className?: string;
  color?: 'orange' | 'pink' | 'blue' | 'green' | 'red';
}) {
  const colorMap = {
    orange: 'text-orange-400 drop-shadow-[0_0_12px_rgba(255,115,0,0.5)]',
    pink: 'text-pink-400 drop-shadow-[0_0_12px_rgba(236,72,153,0.5)]',
    blue: 'text-cyan-400 drop-shadow-[0_0_12px_rgba(34,211,238,0.5)]',
    green: 'text-emerald-400 drop-shadow-[0_0_12px_rgba(52,211,153,0.5)]',
    red: 'text-red-500 drop-shadow-[0_0_12px_rgba(239,68,68,0.5)]',
  };

  return <span className={`${colorMap[color]} ${className}`}>{children}</span>;
}

export function GridBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      <div className="absolute inset-0 opacity-[0.03] [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:64px_64px]" />
    </div>
  );
}

export function ImageFallback({
  src,
  alt,
  className = '',
  fallbackText,
}: {
  src?: string | null;
  alt: string;
  className?: string;
  fallbackText?: string;
}) {
  if (!src) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-neutral-900 to-neutral-800 border border-white/5 ${className}`}
      >
        <span className="text-neutral-500 text-sm font-mono">
          {fallbackText || alt.slice(0, 20)}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      className={className}
      loading="lazy"
      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 800px"
    />
  );
}
