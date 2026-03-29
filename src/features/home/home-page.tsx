"use client";

import { motion } from "framer-motion";
import { ArrowRight, Flame, Rocket, Code, Zap } from "lucide-react";
import {
  Github,
  LinkedIn,
  Twitter,
  Globe,
} from "@/components/icons/social-icons";
import {
  Reveal,
  SectionTag,
  GlowText,
} from "@/components/ui/shared";
import { TiltButton } from "@/components/ui/tilt-button";
import { SolutionCard } from "@/features/home/ui/solution-card";
import { BlogCard } from "@/features/home/ui/blog-card";
import { Header } from "@/components/layout/header";

const socialLinks = [
  {
    icon: Github,
    href: "https://github.com/abdelrahmangasser555",
    label: "GitHub",
    variant: "carbon" as const,
  },
  {
    icon: LinkedIn,
    href: "https://linkedin.com/in/abdelrahmangasser",
    label: "LinkedIn",
    variant: "steel" as const,
  },
  {
    icon: Twitter,
    href: "https://x.com/abdelrahmangsr",
    label: "X / Twitter",
    variant: "dark" as const,
  },
  {
    icon: Globe,
    href: "https://abdelrahmangasser.com",
    label: "Portfolio",
    variant: "lavender" as const,
  },
];

const solutions = [
  {
    title: "DROP-OUT",
    description:
      "Self-hosted file uploads in your AWS. Enterprise-grade storage with CDN, signed URLs, and orphan cleanup — without the SaaS bill.",
    href: "/solutions/drop-out",
    image1: "/assets/products/dashboard_01.png",
    image1Alt: "DROP-OUT Dashboard",
    image2: "/assets/products/dashboard_self_hosting.png",
    image2Alt: "DROP-OUT Upload Flow",
    tags: ["AWS", "S3", "CloudFront", "Self-hosted"],
    repo: "abdelrahmangasser555/do-it-my-self",
    accentColor: "orange",
  },
  // Add more solutions here
];

interface BlogProp {
  title: string;
  description: string;
  slug: string;
  readTime?: string;
  coverImage?: string | null;
  tags: string[];
  featured?: boolean;
  createdAt: string;
}

export function HomePage({ blogs = [] }: { blogs?: BlogProp[] }) {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />

      {/* Hero Section */}
      <section className="relative flex min-h-screen items-center justify-center px-6 pt-16">
        <Reveal className="relative mx-auto flex w-full max-w-5xl flex-col items-center text-center gap-8">
          {/* Profile row with stickers */}
          <div className="flex items-center gap-6 sm:gap-10">
            {/* Old computer sticker — left */}
            <motion.div
              initial={{ opacity: 0, x: -30, rotate: -10 }}
              animate={{ opacity: 1, x: 0, rotate: -6 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="hidden sm:block"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/flaticons/old computer saying hello.png"
                alt="Retro computer"
                className="size-20 md:size-28 drop-shadow-2xl"
              />
            </motion.div>

            {/* Profile image placeholder */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative"
            >
              <div className="size-28 md:size-32 rounded-full border border-white/10 bg-neutral-900 flex items-center justify-center overflow-hidden">
                <span className="text-4xl font-display font-bold text-neutral-500">
                  AG
                </span>
              </div>
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ repeat: Infinity, duration: 2.5 }}
                className="absolute -top-1 -right-1 size-4 rounded-full bg-emerald-400 border-2 border-black"
              />
            </motion.div>

            {/* Money sticker — right */}
            <motion.div
              initial={{ opacity: 0, x: 30, rotate: 10 }}
              animate={{ opacity: 1, x: 0, rotate: 6 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="hidden sm:block"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/flaticons/money.png"
                alt="Money"
                className="size-20 md:size-28 drop-shadow-2xl"
              />
            </motion.div>
          </div>

          {/* Main headline with decorative quotes */}
          <div className="relative">
            <span className="absolute -top-6 -left-4 text-6xl md:text-8xl font-display text-neutral-800 leading-none select-none" aria-hidden="true">&ldquo;</span>
            <h1 className="font-display text-[clamp(2.5rem,8vw,5.5rem)] leading-[0.92] tracking-tight">
              I <GlowText color="orange">build</GlowText> things that
              <br />
              <GlowText color="pink">developers</GlowText> actually{" "}
              <GlowText color="blue">use</GlowText>
            </h1>
            <span className="absolute -bottom-8 -right-4 text-6xl md:text-8xl font-display text-neutral-800 leading-none select-none" aria-hidden="true">&rdquo;</span>
          </div>

          {/* Social Links */}
          <div className="flex flex-wrap items-start gap-4 mt-4">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <TiltButton
                  variant={link.variant}
                  height={36}
                  elevation={5}
                  radius={10}
                  className="text-sm"
                >
                  <span className="flex items-center gap-2 px-3">
                    <link.icon className="size-4" />
                    <span className="hidden sm:inline">{link.label}</span>
                  </span>
                </TiltButton>
              </a>
            ))}
          </div>

          {/* Scroll indicator */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="mt-8"
          >
            <div className="flex flex-col items-center gap-2 text-neutral-600 text-xs font-mono uppercase tracking-wider">
              <span>scroll</span>
              <div className="h-8 w-px bg-gradient-to-b from-neutral-600 to-transparent" />
            </div>
          </motion.div>
        </Reveal>
      </section>

      {/* About / Stats Section */}
      <section className="relative px-6 py-24">
        <div className="relative mx-auto max-w-6xl">
          <Reveal>
            <div className="grid gap-6 md:grid-cols-4">
              {[
                {
                  icon: Flame,
                  value: "Shipping",
                  label: "Always building",
                  color: "text-orange-400",
                },
                {
                  icon: Code,
                  value: "Full Stack",
                  label: "Frontend to infra",
                  color: "text-cyan-400",
                },
                {
                  icon: Rocket,
                  value: "Products",
                  label: "Not just code",
                  color: "text-pink-400",
                },
                {
                  icon: Zap,
                  value: "Open Source",
                  label: "Built in public",
                  color: "text-emerald-400",
                },
              ].map((stat, i) => (
                <Reveal key={stat.label} delay={i * 0.08}>
                  <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-6 text-center backdrop-blur-sm hover:border-white/10 transition-colors">
                    <stat.icon
                      className={`mx-auto size-6 ${stat.color} mb-3`}
                    />
                    <p className="font-display text-2xl font-bold text-white">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs font-mono uppercase tracking-wider text-neutral-500">
                      {stat.label}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Solutions Section */}
      <section id="solutions" className="relative px-6 py-24">
        <div className="relative mx-auto max-w-6xl">
          <Reveal className="mb-12">
            <div className="flex items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/flaticons/rocket for products I shipped.png"
                alt="Rocket"
                className="size-14 md:size-16 -rotate-12 drop-shadow-xl"
              />
              <h2 className="font-display text-[clamp(2.2rem,6vw,4.5rem)] leading-[0.94] tracking-tight">
                Products I <GlowText color="orange">shipped</GlowText>
              </h2>
            </div>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-neutral-400">
              Each one solves a real pain I hit as a developer and entrepreneur.
              Fork them, use them, or just steal the ideas — it&apos;s all open source.
            </p>
          </Reveal>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2">
            {solutions.map((solution, i) => (
              <Reveal key={solution.title} delay={i * 0.08}>
                <SolutionCard {...solution} rank={i + 1} />
              </Reveal>
            ))}

            {/* Placeholder for next solution */}
            <Reveal delay={0.16}>
              <div className="flex h-full min-h-[380px] items-center justify-center rounded-2xl border border-dashed border-white/10 bg-white/[0.01] p-8">
                <div className="text-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/gifs/vibe code all day.gif"
                    alt="Monkey vibe coding"
                    className="mx-auto mb-4 size-40 rounded-xl object-cover"
                  />
                  <p className="font-display text-xl text-white">
                    Writing code in progress<span className="text-orange-400">_</span>
                  </p>
                  <p className="mt-2 font-mono text-xs uppercase tracking-widest text-neutral-500">
                    // shipping something new soon
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Blogs Section */}
      <section id="blogs" className="relative px-6 py-24">
        <div className="relative mx-auto max-w-6xl">
          <Reveal className="mb-12">
            <div className="flex items-start gap-6">
              <div className="flex-1">
                <SectionTag>Blog</SectionTag>
                <h2 className="mt-6 font-display text-[clamp(2.2rem,6vw,4.5rem)] leading-[0.94] tracking-tight">
                  Thoughts & <GlowText color="pink">builds</GlowText>
                </h2>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-neutral-400">
                  Deep dives into the tools I build, the decisions behind them, and
                  hard-won lessons from shipping real products.
                </p>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/flaticons/blogs.png"
                alt="Blog sticker"
                className="hidden md:block size-24 lg:size-28 -rotate-6 opacity-80"
              />
            </div>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {blogs.map((blog, i) => (
              <Reveal key={blog.slug} delay={i * 0.08}>
                <BlogCard
                  title={blog.title}
                  description={blog.description}
                  href={`/blog/${blog.slug}`}
                  date={new Date(blog.createdAt).toLocaleDateString("en-US", {
                    month: "short",
                    year: "numeric",
                  })}
                  readTime={blog.readTime}
                  image={blog.coverImage}
                  tags={blog.tags}
                  featured={blog.featured}
                />
              </Reveal>
            ))}
          </div>

          {/* More blogs placeholder */}
          <Reveal delay={0.3}>
            <div className="mt-8 text-center">
              <a href="/blog">
                <TiltButton
                  variant="carbon"
                  width={200}
                  height={44}
                  elevation={8}
                  radius={12}
                  className="text-sm font-medium"
                >
                  View all posts
                  <ArrowRight className="size-4" />
                </TiltButton>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-white/[0.06] bg-neutral-950/50 px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 md:grid-cols-4">
            {/* Brand */}
            <div className="md:col-span-2 space-y-4">
              <span className="font-display text-3xl font-bold text-white">
                AG<span className="text-neutral-600">.</span>
              </span>
              <p className="max-w-sm text-sm leading-relaxed text-neutral-500">
                Entrepreneur & builder. I ship open-source tools that solve real
                developer problems — then write about them.
              </p>
              <div className="flex items-center gap-3 pt-2">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center size-9 rounded-lg border border-white/[0.06] bg-white/[0.02] text-neutral-500 transition-all hover:bg-white/[0.08] hover:text-white"
                  >
                    <link.icon className="size-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Nav links */}
            <div className="space-y-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-neutral-600">
                Navigate
              </p>
              <div className="flex flex-col gap-2">
                {[
                  { href: "/", label: "Home" },
                  { href: "/#solutions", label: "Solutions" },
                  { href: "/blog", label: "Blog" },
                  { href: "/solutions/drop-out", label: "DROP-OUT" },
                ].map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-sm text-neutral-500 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Connect */}
            <div className="space-y-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-neutral-600">
                Connect
              </p>
              <div className="flex flex-col gap-2">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-neutral-500 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 sm:flex-row">
            <p className="text-xs text-neutral-700">
              &copy; {new Date().getFullYear()} Abdelrahman Gasser. Ship it or shut up.
            </p>
            <p className="font-display text-sm text-neutral-600">
              Built by <span className="text-white">AG</span><span className="text-neutral-500">.</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
