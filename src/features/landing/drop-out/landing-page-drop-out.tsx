"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowDown, ArrowRight, Check, Play, X, ArrowLeft } from "lucide-react";
import { Github, LinkedIn, Twitter, Globe } from "@/components/icons/social-icons";
import Link from "next/link";
import { GitHubStarsButton } from "@/components/ui/github-stars-button";
import { Header } from "@/components/layout/header";
import { GlowText } from "@/components/ui/shared";
import { TiltButton } from "@/components/ui/tilt-button";
import { useSolutionAnalytics } from "@/lib/hooks/use-solution-analytics";

function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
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

function SectionTag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 font-(family-name:--font-mono) text-[11px] uppercase tracking-[0.28em] text-neutral-300">
      {children}
    </span>
  );
}

function PlaceholderFrame({
  id,
  label,
  caption,
  dark = true,
  className = "",
}: {
  id?: string;
  label: string;
  caption: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div
      id={id}
      className={`relative overflow-hidden rounded-3xl border ${
        dark
          ? "border-white/10 bg-neutral-950/80"
          : "border-black/10 bg-white"
      } ${className}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.04),transparent_30%)]" />
      <div className="relative flex h-full min-h-[280px] flex-col items-center justify-center gap-4 p-8 text-center">
        <div className="flex size-16 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
          <Play className="size-7 text-white" />
        </div>
        <div>
          <p className="font-(family-name:--font-display) text-2xl tracking-tight text-white">
            {label}
          </p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-neutral-400">
            {caption}
          </p>
        </div>
      </div>
    </div>
  );
}

function ValueCell({ value }: { value: string | boolean }) {
  if (value === true) {
    return <Check className="mx-auto size-5 text-emerald-400" />;
  }
  if (value === false) {
    return <X className="mx-auto size-5 text-red-400/70" />;
  }

  return <span className="text-sm text-neutral-300">{value}</span>;
}

const comparisonRows = [
  {
    label: "Owns your AWS account",
    diy: true,
    dropOut: true,
    providers: false,
  },
  {
    label: "Bucket + CloudFront wiring",
    diy: "Manual",
    dropOut: "Automatic",
    providers: "Hidden behind SaaS",
  },
  {
    label: "Signed upload URLs",
    diy: "You build it",
    dropOut: "Built in",
    providers: "Built in",
  },
  {
    label: "Orphan file handling",
    diy: "You build it",
    dropOut: "Built in",
    providers: "Usually missing",
  },
  {
    label: "Setup time",
    diy: "Hours or days",
    dropOut: "Minutes",
    providers: "Minutes",
  },
  {
    label: "Pricing model",
    diy: "AWS only",
    dropOut: "AWS only",
    providers: "Per seat / per GB / per feature",
  },
  {
    label: "Vendor lock-in",
    diy: false,
    dropOut: false,
    providers: true,
  },
];

const socialLinks = [
  { icon: Github, href: "https://github.com/abdelrahmangasser555", label: "GitHub" },
  { icon: LinkedIn, href: "https://linkedin.com/in/abdelrahmangasser", label: "LinkedIn" },
  { icon: Twitter, href: "https://x.com/abdelrahmangsr", label: "X / Twitter" },
  { icon: Globe, href: "https://abdelrahmangasser.com", label: "Portfolio" },
];

export function LandingPage() {
  useSolutionAnalytics("drop-out", "DROP-OUT");
  const containerRef = useRef<HTMLDivElement>(null);

  const scrollDown = () =>
    containerRef.current?.scrollBy({
      top: window.innerHeight,
      behavior: "smooth",
    });

  return (
    <div
      ref={containerRef}
      className="h-screen overflow-y-auto scroll-smooth md:snap-y md:snap-mandatory bg-black text-white"
    >
      <Header />

      <section className="snap-start relative flex min-h-screen items-center justify-center overflow-hidden px-4 sm:px-6 md:pt-20">

        <Reveal className="relative mx-auto flex w-full max-w-6xl flex-col items-start justify-center gap-8 sm:gap-10">
          {/* Back to home */}
        

         

          <div className="max-w-4xl ">
            <div className="flex items-end gap-6">
              <h1 className="font-(family-name:--font-display) text-[clamp(2.8rem,12vw,10rem)] leading-[0.88] tracking-tight text-white">
                I <GlowText color="red">hate</GlowText>{" "}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/flaticons/bugs.png"
                  alt=""
                  aria-hidden="true"
                  className="inline-block size-[0.75em] -rotate-12 opacity-80 align-text-bottom lg:hidden"
                />
                <br />
                file <GlowText color="orange">storage.</GlowText>
              </h1>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/flaticons/bugs.png"
                alt="Bugs sticker"
                className="hidden lg:block size-86 -rotate-12 opacity-80 mb-4"
              />
            </div>
            <p className="mt-4 sm:mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-neutral-300 md:text-2xl">
              Why is every upload stack either a <span className="text-cyan-400">DIY infra tax</span> or a <span className="text-pink-400">SaaS bill</span>{" "}
              that never stops climbing?
            </p>
            <div className="mt-4">
              <GitHubStarsButton repo="abdelrahmangasser555/do-it-my-self" />
            </div>
          </div>

          <div className="grid w-full gap-4 sm:gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            {/* GIF: only visible on mobile */}
            <div className="relative rounded-3xl border border-white/10 bg-white/5 p-3 sm:p-4 backdrop-blur-sm overflow-hidden lg:hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/gifs/work throwing computer GIF.gif"
                alt="Throwing computer in frustration"
                className="w-full h-auto rounded-2xl object-cover max-h-[240px] sm:max-h-[320px]"
              />
            </div>

            {/* <div className="rounded-3xl border border-orange-400/20 bg-orange-400/10 p-5 sm:p-6">
              <p className="font-(family-name:--font-mono) text-xs uppercase tracking-[0.35em] text-orange-200/80">
                the promise
              </p>
              <p className="mt-3 sm:mt-4 text-xl sm:text-2xl font-semibold leading-tight text-white">
                Fork the repo. Create a bucket. Copy the snippet.
              </p>
              <p className="mt-3 sm:mt-4 text-sm leading-relaxed text-orange-100/80">
                You get enterprise-grade file uploads, CDN wiring, signed URLs,
                and orphan cleanup inside your own AWS account.
              </p>
            </div> */}
          </div>
        </Reveal>

        <motion.button
          onClick={scrollDown}
          className="absolute bottom-8 flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-neutral-300 transition-colors hover:bg-white/10 hover:text-white"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2.2 }}
          aria-label="Scroll to next section"
        >
          <ArrowDown className="size-4" />
          Scroll
        </motion.button>
      </section>

      <section className="snap-start relative flex min-h-screen items-center px-4 sm:px-6 py-16 sm:py-20">
        <div className="relative mx-auto grid w-full max-w-6xl gap-8 sm:gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal className="space-y-5 sm:space-y-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/flaticons/rocket for products I shipped.png"
              alt="Rocket sticker"
              className="size-12 sm:size-16 -rotate-6 opacity-80"
            />
            <h2 className="font-(family-name:--font-display) text-[clamp(2.2rem,8vw,6.5rem)] leading-[0.92] tracking-tight">
              The solution I wanted
              <br />
              when uploads got annoying.
            </h2>
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-sm text-neutral-400">
              <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 sm:py-2">
                S3
              </span>
              <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 sm:py-2">
                CloudFront
              </span>
              <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 sm:py-2">
                signed URLs
              </span>
              <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 sm:py-2">
                orphan cleanup
              </span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/flaticons/bugs.png"
                alt="Bug squashing"
                className="size-10 rotate-6 opacity-60"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="space-y-4">
              <PlaceholderFrame
                label="dashboard video placeholder"
                caption="Drop in the demo that shows projects, buckets, files, CDN status, and the full storage control room."
                className="min-h-[420px]"
              />
              <p className="font-(family-name:--font-mono) text-xs uppercase tracking-[0.35em] text-neutral-500">
                proof, not promises
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="snap-start relative flex min-h-screen items-center px-4 sm:px-6 py-16 sm:py-20">
        <div className="relative mx-auto w-full max-w-6xl">
          <Reveal className="text-center">
            <h2 className="font-(family-name:--font-display) text-[clamp(2rem,8vw,6rem)] leading-[0.92] tracking-tight">
              Only pay for
              <br />
              what you <GlowText color="green">USE.</GlowText>
            </h2>
            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 md:gap-10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/flaticons/money.png"
                alt="Money sticker"
                className="size-16 sm:size-20 md:size-28 -rotate-6"
              />
              <span className="font-(family-name:--font-display) text-4xl sm:text-6xl md:text-8xl text-neutral-600">
                ≠
              </span>
              <div className="text-left">
                <p className="font-(family-name:--font-display) text-3xl sm:text-4xl md:text-6xl text-white tracking-tight">
                  Complexity
                </p>
               
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="snap-start relative min-h-screen px-4 sm:px-6 py-16 sm:py-20">
        <div className="relative mx-auto w-full max-w-6xl">
          <Reveal className="max-w-3xl">
            <SectionTag>comparison</SectionTag>
            <h2 className="mt-4 sm:mt-6 font-(family-name:--font-display) text-[clamp(1.8rem,7vw,5.8rem)] leading-[0.94] tracking-tight">
              <GlowText color="blue">Third-party</GlowText> ease.
              <br />
              Your <GlowText color="orange">AWS</GlowText> architecture.
            </h2>
            <p className="mt-4 sm:mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-neutral-300">
              DROP-OUT sits in the middle on purpose: as easy as the hosted
              upload tools, but with the ownership and cost model of your own
              infrastructure.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="mt-12 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]">
            <div className="overflow-x-auto max-h-[70vh]">
              <div className="min-w-[820px]">
                <div className="sticky top-0 z-10 grid grid-cols-4 border-b border-white/10 bg-black/90 backdrop-blur-md text-xs uppercase tracking-[0.3em] text-neutral-400">
                  <div className="px-5 py-4">Feature</div>
                  <div className="px-5 py-4 text-center">DIY AWS</div>
                  <div className="px-5 py-4 text-center text-white font-semibold">DROP-OUT</div>
                  <div className="px-5 py-4 text-center">Third-party tools</div>
                </div>
                <div className="divide-y divide-white/[0.06]">
                  {comparisonRows.map((row) => (
                    <div
                      key={row.label}
                      className="grid grid-cols-4 items-center gap-4 px-5 py-4 text-sm hover:bg-white/[0.02] transition-colors"
                    >
                      <div className="pr-4 text-neutral-300 font-medium">{row.label}</div>
                      <div className="text-center text-neutral-400">
                        <ValueCell value={row.diy} />
                      </div>
                      <div className="text-center text-white">
                        <ValueCell value={row.dropOut} />
                      </div>
                      <div className="text-center text-neutral-400">
                        <ValueCell value={row.providers} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <div className="mt-6 sm:mt-8 grid gap-3 sm:gap-4 lg:grid-cols-3">
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4 sm:p-5 text-sm text-neutral-300">
              Own your account. Own the buckets. Own the CDN.
            </div>
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4 sm:p-5 text-sm text-neutral-300">
              No middleman. No vendor lock-in. No surprise infra rewrites.
            </div>
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4 sm:p-5 text-sm text-neutral-300">
              You only pay AWS for what you actually use.
            </div>
          </div>
        </div>
      </section>

      <section className="snap-start relative flex min-h-screen items-center px-4 sm:px-6 py-16 sm:py-20">
        <div className="relative mx-auto w-full max-w-6xl">
          <Reveal className="text-center">
            <SectionTag>setup</SectionTag>
            <h2 className="mt-4 sm:mt-6 font-(family-name:--font-display) text-[clamp(2rem,8vw,6rem)] leading-[0.92] tracking-tight">
              Looks <GlowText color="pink">cool</GlowText> right?
              <br />
              Set it up <GlowText color="blue">now.</GlowText>
            </h2>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/flaticons/personal-computer.png"
              alt="Computer sticker"
              className="mx-auto mt-4 size-16 md:size-20 rotate-6 opacity-80"
            />
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-neutral-300">
              This is the whole product loop: fork the repo, create a bucket,
              copy the code snippet, and you have an enterprise-grade upload
              stack with CDN and signed URLs ready to go.
            </p>
          </Reveal>

          <div className="mt-8 sm:mt-12 grid gap-4 sm:gap-5 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Fork repo and run it",
                copy: "Clone the project, install dependencies, and boot the dashboard locally.",
              },
              {
                step: "02",
                title: "Create a new bucket",
                copy: "Add your bucket in the UI and let DROP-OUT handle the bucket and CDN wiring.",
              },
              {
                step: "03",
                title: "Copy code snippet",
                copy: "Paste the snippet into your app and start uploading directly with signed URLs.",
              },
            ].map((item) => (
              <Reveal key={item.step} delay={Number(item.step) * 0.06}>
                <div className="h-full rounded-3xl border border-white/10 bg-white/5 p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-(family-name:--font-mono) text-sm tracking-[0.3em] text-neutral-500">
                      STEP {item.step}
                    </span>
                    <ArrowRight className="size-5 text-neutral-500" />
                  </div>
                  <h3 className="mt-5 font-(family-name:--font-display) text-3xl leading-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-neutral-300">
                    {item.copy}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="snap-start relative flex min-h-screen items-center px-4 sm:px-6 py-16 sm:py-20">
        <div className="relative mx-auto grid w-full max-w-6xl gap-8 sm:gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <Reveal className="space-y-5 sm:space-y-6">
            <SectionTag>final cta</SectionTag>
            <h2 className="font-(family-name:--font-display) text-[clamp(4rem,13vw,10rem)] leading-[0.88] tracking-tight">
              <GlowText color="orange">Fork</GlowText> it.
              <br />
              <GlowText color="pink">Own</GlowText> it.
              <br />
              <GlowText color="blue">Ship</GlowText> it.
            </h2>
            <p className="max-w-xl text-lg leading-relaxed text-neutral-300">
              Go to the repo, fork the project, install it, and follow the setup
              video. In a few minutes you have your own upload pipeline, your
              own AWS infra, and your own CDN-backed delivery path.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="https://github.com/abdelrahmangasser555/do-it-my-self"
                target="_blank"
                rel="noreferrer"
              >
                <TiltButton
                  variant="gold"
                  width={220}
                  height={52}
                  elevation={10}
                  radius={9999}
                  className="font-(family-name:--font-display) text-lg font-bold"
                >
                  Fork the repo
                </TiltButton>
              </a>
              <a href="#setup-video">
                <TiltButton
                  variant="carbon"
                  width={240}
                  height={52}
                  elevation={10}
                  radius={9999}
                  className="font-(family-name:--font-display) text-lg font-bold"
                >
                  <ArrowDown className="size-5" />
                  See setup video
                </TiltButton>
              </a>
            </div>

            <GitHubStarsButton repo="abdelrahmangasser555/do-it-my-self" size="default" />

            <p className="font-(family-name:--font-mono) text-xs uppercase tracking-[0.35em] text-neutral-500">
              fork + install + bucket + snippet
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <PlaceholderFrame
              id="setup-video"
              label="setup video placeholder"
              caption="Drop in the walkthrough for installing the repo, creating the first bucket, and copying the integration snippet."
              className="min-h-[460px]"
            />
          </Reveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="snap-start relative border-t border-white/[0.06] bg-neutral-950/50 px-4 sm:px-6 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 md:grid-cols-4">
            <div className="md:col-span-2 space-y-4">
              <span className="font-(family-name:--font-display) text-3xl font-bold text-white">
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

            <div className="space-y-3">
              <p className="font-(family-name:--font-mono) text-[10px] uppercase tracking-[0.3em] text-neutral-600">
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

            <div className="space-y-3">
              <p className="font-(family-name:--font-mono) text-[10px] uppercase tracking-[0.3em] text-neutral-600">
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

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 sm:flex-row">
            <p className="text-xs text-neutral-700">
              &copy; {new Date().getFullYear()} Abdelrahman Gasser. Ship it or shut up.
            </p>
            <p className="font-(family-name:--font-display) text-sm text-neutral-600">
              Built by <span className="text-white">AG</span><span className="text-neutral-500">.</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
