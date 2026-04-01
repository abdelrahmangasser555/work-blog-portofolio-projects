'use client';

import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { motion, AnimatePresence, animate } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowLeft,
  Calendar,
  Clock,
  Eye,
  Tag,
  ExternalLink,
  ThumbsUp,
  Lightbulb,
  ThumbsDown,
  Mail,
  Check,
  Loader2,
} from 'lucide-react';
import type { BlogPost } from '@/lib/db/models/blog';
import { GlowText, Reveal, ImageFallback } from '@/components/ui/shared';
import { Header } from '@/components/layout/header';
import { TiltButton } from '@/components/ui/tilt-button';
import { useBlogReactions, useSubscription } from '@/lib/hooks/use-blog-interactions';

/* ── Social Icons ── */
function TwitterIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function MediumIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" />
    </svg>
  );
}

function DailyDevIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M18.9 2.5H5.1A2.6 2.6 0 002.5 5.1v13.8a2.6 2.6 0 002.6 2.6h13.8a2.6 2.6 0 002.6-2.6V5.1a2.6 2.6 0 00-2.6-2.6zm-1.3 12.8a3.9 3.9 0 01-3.9 3.9H10a3.9 3.9 0 01-3.9-3.9V8.7A3.9 3.9 0 0110 4.8h3.7a3.9 3.9 0 013.9 3.9z" />
    </svg>
  );
}

/* ── YouTube Embed ── */
function YouTubeEmbed({ url }: { url: string }) {
  const match = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  if (!match) return null;
  const videoId = match[1];

  return (
    <div className="my-8 overflow-hidden rounded-xl border border-white/10">
      <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}`}
          title="YouTube video"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      </div>
    </div>
  );
}

/* ── Table of Contents ── */
function extractHeadings(content: string) {
  const headings: { level: number; text: string; id: string }[] = [];
  const regex = /^(#{1,3}) (.+)$/gm;
  let match;
  while ((match = regex.exec(content)) !== null) {
    const text = match[2].trim();
    const id = text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    headings.push({ level: match[1].length, text, id });
  }
  return headings;
}

function TableOfContents({ content }: { content: string }) {
  const headings = useMemo(() => extractHeadings(content), [content]);
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-80px 0px -60% 0px', threshold: 0.1 },
    );

    for (const h of headings) {
      const el = document.getElementById(h.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [headings]);

  if (headings.length < 2) return null;

  return (
    <nav className="space-y-1">
      <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-neutral-600">
        On this page
      </p>
      {headings.map((h) => (
        <a
          key={h.id}
          href={`#${h.id}`}
          className={`block text-[13px] leading-relaxed transition-colors ${
            h.level === 1 ? 'font-medium' : h.level === 2 ? 'pl-3' : 'pl-6 text-[12px]'
          } ${activeId === h.id ? 'text-white' : 'text-neutral-600 hover:text-neutral-300'}`}
        >
          {h.text}
        </a>
      ))}
    </nav>
  );
}

/* ── Markdown Renderer ── */
function MarkdownRenderer({ content }: { content: string }) {
  const html = content
    .replace(/^### (.+)$/gm, (_m: string, p1: string) => {
      const id = p1
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
      return `<h3 id="${id}" class="mt-10 mb-3 scroll-mt-24 font-display text-lg font-bold text-white border-b border-white/[0.06] pb-2">${p1}</h3>`;
    })
    .replace(/^## (.+)$/gm, (_m: string, p1: string) => {
      const id = p1
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
      return `<h2 id="${id}" class="mt-12 mb-4 scroll-mt-24 font-display text-2xl font-bold text-white">${p1}</h2>`;
    })
    .replace(/^# (.+)$/gm, (_m: string, p1: string) => {
      const id = p1
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
      return `<h1 id="${id}" class="mt-12 mb-5 scroll-mt-24 font-display text-3xl font-bold text-white">${p1}</h1>`;
    })
    .replace(/\*\*(.+?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>')
    .replace(
      /^> (.+)$/gm,
      '<blockquote class="my-6 border-l-2 border-neutral-700 pl-4 pr-3 text-neutral-400 italic">$1</blockquote>',
    )
    .replace(/^- (.+)$/gm, '<li class="ml-4 mb-1 text-neutral-300 list-disc">$1</li>')
    .replace(/^\d+\. (.+)$/gm, '<li class="ml-4 mb-1 text-neutral-300 list-decimal">$1</li>')
    .replace(
      /```(\w*)\n([\s\S]*?)```/g,
      '<div class="my-6 rounded-xl border border-white/[0.08] bg-[#0a0a0a] overflow-hidden">' +
        '<div class="flex items-center gap-2 px-4 py-2 border-b border-white/[0.06] bg-white/[0.02]">' +
        '<div class="flex gap-1.5"><span class="size-2.5 rounded-full bg-neutral-700"></span><span class="size-2.5 rounded-full bg-neutral-700"></span><span class="size-2.5 rounded-full bg-neutral-700"></span></div>' +
        '<span class="ml-2 text-[10px] font-mono uppercase tracking-wider text-neutral-600">$1</span>' +
        '</div>' +
        '<pre class="overflow-x-auto p-4"><code class="text-sm text-emerald-300/90 font-mono leading-relaxed">$2</code></pre>' +
        '</div>',
    )
    .replace(/\[youtube\]\(([^)]+)\)/g, '<div data-youtube="$1"></div>')
    .replace(
      /`([^`]+)`/g,
      '<code class="rounded bg-white/[0.08] px-1.5 py-0.5 text-[13px] text-neutral-200 font-mono">$1</code>',
    )
    .replace(
      /\[([^\]]+)\]\(([^)]+)\)/g,
      '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-cyan-400 underline decoration-cyan-800 underline-offset-2 hover:decoration-cyan-400 transition-colors">$1</a>',
    )
    .replace(/\n\n/g, '</p><p class="my-4 text-neutral-300 leading-[1.8]">')
    .replace(/^(?!<[hblupda])(.+)$/gm, '<p class="my-4 text-neutral-300 leading-[1.8]">$1</p>');

  return <div className="prose-custom" dangerouslySetInnerHTML={{ __html: html }} />;
}

/* ── Sticky Blog Header ── */
function BlogScrollHeader({ post }: { post: BlogPost }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    function onScroll() {
      setShow(window.scrollY > 400);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: -60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -60, opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.06] bg-black/60 backdrop-blur-2xl backdrop-saturate-150"
        >
          <div className="mx-auto flex h-12 max-w-6xl items-center gap-3 px-6">
            <div className="size-7 shrink-0 rounded-full bg-neutral-900 border border-white/10 flex items-center justify-center">
              <span className="text-[9px] font-bold text-neutral-400">AG</span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-white">{post.title}</p>
            </div>
            <Link
              href="/blog"
              className="shrink-0 text-xs text-neutral-500 transition-colors hover:text-white"
            >
              All posts
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ── Live Views (tracks page view + fetches live count) ── */
function useLiveViews(slug: string): number | null {
  const [views, setViews] = useState<number | null>(null);
  const tracked = useRef(false);

  useEffect(() => {
    if (tracked.current) return;
    tracked.current = true;

    fetch('/api/analytics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ slug }),
    })
      .then(() => fetch(`/api/analytics?slug=${encodeURIComponent(slug)}`))
      .then((r) => r.json())
      .then((data) => {
        if (typeof data.views === 'number') setViews(data.views);
      })
      .catch(() => {});
  }, [slug]);

  return views;
}

/* ── Animated Counter ── */
function AnimatedCounter({ value }: { value: number }) {
  const [display, setDisplay] = useState('0');
  const prevRef = useRef(0);

  useEffect(() => {
    const from = prevRef.current;
    prevRef.current = value;
    if (value === 0) return;

    const controls = animate(from, value, {
      duration: 1.8,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v).toLocaleString()),
    });
    return () => controls.stop();
  }, [value]);

  return (
    <motion.span
      key={value}
      initial={{ opacity: 0.4, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      {display}
    </motion.span>
  );
}

/* ── Time Spent Tracker ── */
function useTimeTracker(slug: string) {
  const startTime = useRef(Date.now());

  useEffect(() => {
    const start = startTime.current;

    function sendTime() {
      const seconds = Math.round((Date.now() - start) / 1000);
      if (seconds > 2) {
        navigator.sendBeacon(
          '/api/analytics',
          JSON.stringify({ slug, action: 'time', timeSpent: seconds }),
        );
      }
    }

    window.addEventListener('beforeunload', sendTime);
    return () => {
      sendTime();
      window.removeEventListener('beforeunload', sendTime);
    };
  }, [slug]);
}

/* ── Blog Reaction Buttons ── */
function BlogReactionButtons({ slug }: { slug: string }) {
  const { counts, userReaction, react, loading } = useBlogReactions(slug);

  const buttons: Array<{
    type: 'like' | 'helpful' | 'dislike';
    icon: typeof ThumbsUp;
    label: string;
    activeVariant: 'lime' | 'gold' | 'arcade' | 'error';
  }> = [
    { type: 'like', icon: ThumbsUp, label: 'Like', activeVariant: 'lime' },
    { type: 'helpful', icon: Lightbulb, label: 'Helpful', activeVariant: 'gold' },
    { type: 'dislike', icon: ThumbsDown, label: 'Dislike', activeVariant: 'error' },
  ];

  return (
    <div className="mt-12 rounded-2xl border border-white/8 bg-white/2 p-5 sm:p-6">
      <p className="mb-5 text-center text-sm text-neutral-400">
        help me make better content so tell me your opinion
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        {buttons.map(({ type, icon: Icon, label, activeVariant }) => {
          const isActive = userReaction === type;
          const count = counts[type];
          return (
            <TiltButton
              key={type}
              variant={activeVariant}
              height={36}
              elevation={5}
              radius={10}
              className="text-sm"
              disabled={loading}
              onClick={() => react(type)}
            >
              <span className="flex items-center gap-2 px-3">
                <Icon className="size-4" />
                <span className="ml-2 ">{label}</span>
                {count > 0 && (
                  <span className="ml-2 rounded-full bg-black/25 px-1.5 py-0.5 text-[10px] font-mono">
                    {count}
                  </span>
                )}
              </span>
            </TiltButton>
          );
        })}
      </div>
    </div>
  );
}

/* ── Subscribe Section ── */
function SubscribeSection() {
  const { isSubscribed, subscribe } = useSubscription();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!email.trim()) return;
      setStatus('loading');
      setErrorMsg('');
      try {
        const result = await subscribe(email.trim());
        if (result.success) {
          setStatus('success');
          setEmail('');
        } else {
          setStatus('error');
          setErrorMsg(result.error || 'Something went wrong');
        }
      } catch {
        setStatus('error');
        setErrorMsg('Failed to subscribe');
      }
    },
    [email, subscribe],
  );

  if (isSubscribed || status === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-8 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-8 text-center"
      >
        <Image
          src="/assets/flaticons/stay connected.png"
          alt="Stay connected"
          width={128}
          height={128}
          className="mx-auto w-32 mb-2"
        />
        <p className="font-display text-lg text-white">You&apos;re subscribed!</p>
        <p className="mt-1 text-sm text-neutral-400">
          You&apos;ll be notified when new posts & solutions drop.
        </p>
      </motion.div>
    );
  }

  return (
    <div className="mt-8 rounded-2xl border border-white/8 bg-linear-to-br from-white/3 to-transparent p-6 sm:p-8 text-center">
      <Image
        src="/assets/flaticons/stay connected.png"
        alt="Stay connected"
        width={128}
        height={128}
        className="mx-auto w-32 mb-2"
      />
      <p className="font-display text-xl text-white">
        Stay in the <GlowText color="orange">loop</GlowText>
      </p>
      <p className="mt-1 text-sm text-neutral-400">
        Get notified when I publish new articles & solutions. No spam, ever.
      </p>
      <form
        onSubmit={handleSubmit}
        className="mx-auto mt-5 flex max-w-sm flex-col gap-2 sm:flex-row"
      >
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          required
          className="flex-1 rounded-xl border border-white/8 bg-white/3 px-4 py-2.5 text-sm text-white placeholder:text-neutral-600 focus:border-orange-500/40 focus:outline-none focus:ring-1 focus:ring-orange-500/20"
        />
        <TiltButton
          type="submit"
          variant="orange"
          disabled={status === 'loading'}
          radius={12}
          elevation={8}
        >
          {status === 'loading' ? <Loader2 className="size-4 animate-spin" /> : 'Subscribe'}
          {status === 'loading' && 'subscribing'}
        </TiltButton>
      </form>
      {status === 'error' && <p className="mt-2 text-xs text-red-400">{errorMsg}</p>}
    </div>
  );
}

/* ── Main Component ── */
export function BlogPostPage({ post }: { post: BlogPost }) {
  const liveViews = useLiveViews(post.slug);
  useTimeTracker(post.slug);
  const viewCount = liveViews ?? post.views;

  const socialLinks = [
    post.twitterUrl && { icon: TwitterIcon, href: post.twitterUrl, label: 'Twitter / X' },
    post.mediumUrl && { icon: MediumIcon, href: post.mediumUrl, label: 'Medium' },
    post.dailyDevUrl && { icon: DailyDevIcon, href: post.dailyDevUrl, label: 'daily.dev' },
  ].filter(Boolean) as { icon: React.FC<{ className?: string }>; href: string; label: string }[];

  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <BlogScrollHeader post={post} />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 pt-24 sm:pt-28 pb-16 sm:pb-20">
        <div className="lg:grid lg:grid-cols-[1fr_220px] lg:gap-12">
          {/* Main content */}
          <article className="min-w-0">
            <Reveal>
              <Link
                href="/blog"
                className="group mb-8 inline-flex items-center gap-2 text-sm text-neutral-500 transition-colors hover:text-white"
              >
                <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
                Back to all posts
              </Link>
            </Reveal>

            <Reveal delay={0.05}>
              <div className="mb-10">
                <div className="mb-4 flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 rounded-md bg-white/5 border border-white/5 px-2 py-1 text-[10px] font-mono uppercase tracking-wider text-neutral-500"
                    >
                      <Tag className="size-2.5" />
                      {tag}
                    </span>
                  ))}
                </div>

                <h1 className="font-display text-[clamp(2rem,5vw,3.5rem)] leading-[1.05] tracking-tight text-white">
                  {post.title}
                </h1>

                <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-neutral-500">
                  <span className="flex items-center gap-1.5 font-mono">
                    <Calendar className="size-3.5" />
                    {new Date(post.createdAt).toLocaleDateString('en-US', {
                      month: 'short',
                      year: 'numeric',
                    })}
                  </span>
                  {post.readTime && (
                    <span className="flex items-center gap-1.5 font-mono">
                      <Clock className="size-3.5" />
                      {post.readTime}
                    </span>
                  )}
                  <span className="flex items-center gap-1.5 font-mono">
                    <Eye className="size-3.5" />
                    <AnimatedCounter value={viewCount} /> views
                  </span>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/5 pt-6">
                  <div className="flex items-center gap-3">
                    <div className="size-10 rounded-full overflow-hidden border border-white/10">
                      <Image
                        src="/assets/personal/zoomed in front black skin.png"
                        alt={post.author}
                        width={40}
                        height={40}
                        className="size-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">{post.author}</p>
                      <p className="text-xs text-neutral-500">Entrepreneur & Builder</p>
                    </div>
                  </div>

                  {socialLinks.length > 0 && (
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-600">
                        Also on
                      </span>
                      {socialLinks.map((link) => (
                        <a
                          key={link.label}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1.5 text-xs text-neutral-400 transition-all hover:bg-white/[0.08] hover:text-white"
                          title={link.label}
                        >
                          <link.icon className="size-3.5" />
                          <ExternalLink className="size-2.5" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </Reveal>

            {post.coverImage && (
              <Reveal delay={0.1}>
                <div className="mb-10 relative aspect-video overflow-hidden rounded-2xl border border-white/10">
                  <ImageFallback src={post.coverImage} alt={post.title} className="object-cover" />
                </div>
              </Reveal>
            )}

            <Reveal delay={0.12}>
              <div className="max-w-none">
                <MarkdownRenderer content={post.content} />
              </div>
            </Reveal>

            {post.youtubeUrl && (
              <Reveal delay={0.15}>
                <YouTubeEmbed url={post.youtubeUrl} />
              </Reveal>
            )}

            {/* Reaction Buttons */}
            <Reveal delay={0.17}>
              <BlogReactionButtons slug={post.slug} />
            </Reveal>

            {/* Subscribe Section */}
            <Reveal delay={0.19}>
              <SubscribeSection />
            </Reveal>

            <Reveal delay={0.2}>
              <motion.div
                whileHover={{ scale: 1.01 }}
                className="mt-16 rounded-2xl border border-white/8 bg-white/2 p-6 sm:p-8 text-center"
              >
                <p className="font-display text-2xl text-white">
                  Liked this? Check out my <GlowText color="orange">solutions</GlowText>
                </p>
                <p className="mt-2 text-sm text-neutral-400">
                  Real products solving real problems — all open source.
                </p>
                <Link href="/#solutions" className="mt-4 inline-block">
                  <TiltButton
                    variant="solid"
                    width={180}
                    height={44}
                    elevation={8}
                    radius={12}
                    className="text-sm font-bold"
                  >
                    View Solutions
                  </TiltButton>
                </Link>
              </motion.div>
            </Reveal>
          </article>

          {/* TOC Sidebar — desktop only */}
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <TableOfContents content={post.content} />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
