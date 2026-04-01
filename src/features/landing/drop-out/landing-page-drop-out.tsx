'use client';

import { useRef, useState, useCallback } from 'react';
import { motion, useInView } from 'framer-motion';
import Image from 'next/image';
import {
  ArrowDown,
  Play,
  Check,
  Upload,
  X,
  FileText,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { Github, LinkedIn, Twitter, Globe } from '@/components/icons/social-icons';
import { GitHubStarsButton } from '@/components/ui/github-stars-button';
import { Header } from '@/components/layout/header';
import { GlowText } from '@/components/ui/shared';
import { TiltButton } from '@/components/ui/tilt-button';
import { useSolutionAnalytics } from '@/lib/hooks/use-solution-analytics';
import { SiSupabase, SiFirebase } from 'react-icons/si';
import { FaAws } from 'react-icons/fa6';
import { FaBucket } from 'react-icons/fa6';

/* ------------------------------------------------------------------ */
/* Shared helpers                                                      */
/* ------------------------------------------------------------------ */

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
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function VideoPlaceholder({ id, className = '' }: { id?: string; className?: string }) {
  return (
    <div
      id={id}
      className={`relative overflow-hidden rounded-3xl border border-white/10 bg-neutral-950/80 ${className}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.04),transparent_30%)]" />
      <div className="relative flex h-full min-h-[320px] flex-col items-center justify-center gap-4 p-8">
        <div className="flex size-16 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
          <Play className="size-7 text-white" />
        </div>
        <p className="text-sm text-neutral-500">Demo video</p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Brand icon badges (react-icons/si)                                  */
/* ------------------------------------------------------------------ */

function AwsIcon() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-lg border border-orange-500/30 bg-orange-500/10 px-3 py-1.5 text-xs font-bold text-orange-400">
      <FaAws className="size-4" />
      AWS
    </span>
  );
}

function S3Icon() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-lg border border-orange-400/30 bg-orange-400/10 px-3 py-1.5 text-xs font-bold text-orange-300">
      <FaBucket className="size-4" />
      S3
    </span>
  );
}

function SupabaseIcon() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-bold text-emerald-400">
      <SiSupabase className="size-4" />
      Supabase
    </span>
  );
}

function FirebaseIcon() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-bold text-amber-400">
      <SiFirebase className="size-4" />
      Firebase
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Fake file uploader                                                  */
/* ------------------------------------------------------------------ */

interface FakeFile {
  id: string;
  name: string;
  size: number;
  progress: number;
  status: 'uploading' | 'complete' | 'error';
}

function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
}

function FakeFileUpload() {
  const [files, setFiles] = useState<FakeFile[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const simulateUpload = useCallback((file: File) => {
    const id = crypto.randomUUID();
    const entry: FakeFile = {
      id,
      name: file.name,
      size: file.size,
      progress: 0,
      status: 'uploading',
    };
    setFiles((prev) => [...prev, entry]);

    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 18 + 8;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setFiles((prev) =>
          prev.map((f) => (f.id === id ? { ...f, progress: 100, status: 'complete' } : f)),
        );
      } else {
        setFiles((prev) =>
          prev.map((f) => (f.id === id ? { ...f, progress: Math.round(progress) } : f)),
        );
      }
    }, 120);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragOver(false);
      Array.from(e.dataTransfer.files).forEach(simulateUpload);
    },
    [simulateUpload],
  );

  const handleSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      Array.from(e.target.files || []).forEach(simulateUpload);
      e.target.value = '';
    },
    [simulateUpload],
  );

  const removeFile = (id: string) => setFiles((prev) => prev.filter((f) => f.id !== id));

  return (
    <div className="space-y-3 rounded-3xl border border-white/10 bg-neutral-950/80 p-5 sm:p-6">
      {/* Drop zone */}
      <div
        onDrop={handleDrop}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragOver(true);
        }}
        onDragLeave={() => setIsDragOver(false)}
        onClick={() => inputRef.current?.click()}
        className={`flex cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed p-8 transition-colors ${
          isDragOver
            ? 'border-orange-500/60 bg-orange-500/5'
            : 'border-white/10 hover:border-white/20'
        }`}
      >
        <div className="flex size-12 items-center justify-center rounded-xl border border-white/10 bg-white/5">
          <Upload className="size-5 text-neutral-400" />
        </div>
        <div className="text-center">
          <p className="text-sm font-medium text-neutral-300">Drop files or click to browse</p>
          <p className="mt-1 text-xs text-neutral-600">Simulated upload • any file</p>
        </div>
        <input ref={inputRef} type="file" multiple onChange={handleSelect} className="hidden" />
      </div>

      {/* File list */}
      {files.length > 0 && (
        <div className="space-y-2">
          {files.map((file) => (
            <div
              key={file.id}
              className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3"
            >
              <FileText className="size-4 shrink-0 text-neutral-500" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-sm font-medium text-neutral-300">{file.name}</p>
                  <span className="shrink-0 text-xs text-neutral-600">
                    {formatBytes(file.size)}
                  </span>
                </div>
                {file.status === 'uploading' && (
                  <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-orange-500 transition-all duration-150"
                      style={{ width: `${file.progress}%` }}
                    />
                  </div>
                )}
                {file.status === 'complete' && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-emerald-500">
                    <CheckCircle2 className="size-3" /> Uploaded
                  </p>
                )}
                {file.status === 'error' && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-red-500">
                    <AlertCircle className="size-3" /> Failed
                  </p>
                )}
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  removeFile(file.id);
                }}
                className="flex size-6 shrink-0 items-center justify-center rounded-md text-neutral-600 hover:text-neutral-300"
              >
                <X className="size-3" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const socialLinks = [
  { icon: Github, href: 'https://github.com/abdelrahmangasser555', label: 'GitHub' },
  {
    icon: LinkedIn,
    href: 'https://www.linkedin.com/in/abdelrahman-gasser-74571127b',
    label: 'LinkedIn',
  },
  { icon: Twitter, href: 'https://x.com/gasser2005', label: 'X / Twitter' },
  { icon: Globe, href: 'https://abdelrahmangasser.tailoredtech.tech/', label: 'Portfolio' },
];

/* ------------------------------------------------------------------ */
/* Landing page                                                        */
/* ------------------------------------------------------------------ */

export function LandingPage() {
  useSolutionAnalytics('drop-out', 'DROP-OUT');
  const containerRef = useRef<HTMLDivElement>(null);

  const scrollDown = () =>
    containerRef.current?.scrollBy({
      top: window.innerHeight,
      behavior: 'smooth',
    });

  return (
    <div
      ref={containerRef}
      className="h-screen overflow-y-auto scroll-smooth md:snap-y md:snap-mandatory bg-black text-white"
    >
      <Header />
      {/* ============================================================= */}
      {/* 1 · HERO                                                       */}
      {/* ============================================================= */}
      <section className="snap-start relative flex min-h-screen items-center overflow-hidden px-4 sm:px-6 pt-24 pb-20 md:pt-24 md:pb-0">
        <div className="relative mx-auto grid w-full max-w-6xl gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          {/* Mobile GIF – top on mobile, hidden on desktop (desktop version rendered separately) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:hidden"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/gifs/work throwing computer GIF.gif"
              alt="Developer throwing computer in frustration"
              className="w-full rounded-2xl border border-white/10 object-cover max-h-52"
            />
          </motion.div>

          {/* Left */}
          <div className="text-center lg:text-left">
            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="font-(family-name:--font-display) text-6xl sm:text-6xl md:text-8xl font-bold leading-[1.05] tracking-tight"
            >
              I <GlowText color="red">hate</GlowText> file{' '}
              <GlowText color="orange">storage.</GlowText>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 font-(family-name:--font-display) text-xl sm:text-2xl md:text-4xl font-bold leading-[1.1] tracking-tight text-neutral-300"
            >
              Uploads should <GlowText color="green">just&nbsp;work.</GlowText>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-col items-center lg:items-start sm:flex-row sm:items-center flex-wrap gap-4"
            >
              <a
                href="https://github.com/abdelrahmangasser555/do-it-my-self"
                target="_blank"
                rel="noreferrer"
                className="w-4/5 sm:w-auto"
              >
                <TiltButton
                  variant="orange"
                  width={200}
                  height={56}
                  elevation={10}
                  radius={9999}
                  className="font-(family-name:--font-display) text-xl font-black tracking-widest uppercase w-full"
                >
                  I&apos;M IN
                </TiltButton>
              </a>
              <a href="#demo-video" className="w-4/5 sm:w-auto">
                <TiltButton
                  variant="carbon"
                  width={200}
                  height={56}
                  elevation={10}
                  radius={9999}
                  className="font-(family-name:--font-display) text-lg font-bold w-full"
                >
                  <Play className="size-4" />
                  Watch demo
                </TiltButton>
              </a>
              <GitHubStarsButton repo="abdelrahmangasser555/do-it-my-self" />
            </motion.div>
          </div>

          {/* Right – throwing computer GIF (desktop only) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:flex items-center justify-center"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/gifs/work throwing computer GIF.gif"
              alt="Developer throwing computer in frustration"
              className="w-full max-w-md rounded-3xl border border-white/10 object-cover"
            />
          </motion.div>
        </div>

        <motion.button
          onClick={scrollDown}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-neutral-400 transition-colors hover:bg-white/10 hover:text-white"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2.2 }}
          aria-label="Scroll to next section"
        >
          <ArrowDown className="size-4" />
          Scroll
        </motion.button>
      </section>

      {/* ============================================================= */}
      {/* 2 · PROBLEM STRIP                                              */}
      {/* ============================================================= */}
      <section className="snap-start relative flex min-h-screen items-center px-4 sm:px-6 py-20">
        <div className="relative mx-auto w-full max-w-5xl">
          <div className="grid gap-5 md:grid-cols-3">
            {/* Card 1 */}
            <Reveal delay={0}>
              <motion.div
                whileHover={{ scale: 1.03 }}
                className="flex flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8 text-center transition-shadow hover:shadow-[0_0_40px_rgba(255,255,255,0.04)]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/gifs/burining computer.gif"
                  alt="Burning computer"
                  className="mx-auto mb-4 h-32 w-auto rounded-xl object-cover sm:h-40"
                />
                <p className="font-(family-name:--font-display) text-2xl sm:text-3xl font-bold leading-tight tracking-tight">
                  S3 setup =&nbsp;<GlowText color="red">pain.</GlowText>
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                  <AwsIcon />
                  <S3Icon />
                </div>
              </motion.div>
            </Reveal>

            {/* Card 2 */}
            <Reveal delay={0.08}>
              <motion.div
                whileHover={{ scale: 1.03 }}
                className="flex flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8 text-center transition-shadow hover:shadow-[0_0_40px_rgba(255,255,255,0.04)]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/gifs/shut up and take my money.gif"
                  alt="Shut up and take my money"
                  className="mx-auto mb-4 h-32 w-auto rounded-xl object-cover sm:h-40"
                />
                <p className="font-(family-name:--font-display) text-2xl sm:text-3xl font-bold leading-tight tracking-tight">
                  SaaS =&nbsp;<GlowText color="red">expensive.</GlowText>
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                  <SupabaseIcon />
                  <FirebaseIcon />
                </div>
              </motion.div>
            </Reveal>

            {/* Card 3 */}
            <Reveal delay={0.16}>
              <motion.div
                whileHover={{ scale: 1.03 }}
                className="flex flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8 text-center transition-shadow hover:shadow-[0_0_40px_rgba(255,255,255,0.04)]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/gifs/lose control.gif"
                  alt="Losing control"
                  className="mx-auto mb-4 h-32 w-auto rounded-xl object-cover sm:h-40"
                />
                <p className="font-(family-name:--font-display) text-2xl sm:text-3xl font-bold leading-tight tracking-tight">
                  You lose&nbsp;<GlowText color="pink">control.</GlowText>
                </p>
              </motion.div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============================================================= */}
      {/* 2.5 · HOOK                                                     */}
      {/* ============================================================= */}
      <section className="snap-start relative flex min-h-screen flex-col items-center justify-center px-4 sm:px-6 py-20 text-center">
        <Reveal delay={0.1}>
          <h2 className="font-(family-name:--font-display) text-5xl sm:text-6xl md:text-9xl font-bold tracking-tight text-white">
            Want a<br />
            <GlowText color="green">solution</GlowText> !
          </h2>
        </Reveal>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/gifs/yes please 2.gif"
            alt="Yes please!"
            className="mx-auto h-48 w-auto rounded-2xl sm:h-56"
          />
        </motion.div>
      </section>

      {/* ============================================================= */}
      {/* 3 · SOLUTION                                                   */}
      {/* ============================================================= */}
      <section className="snap-start relative flex min-h-screen items-center px-4 sm:px-6 py-20">
        <div className="relative mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <Reveal className="space-y-6">
            <h2 className="font-(family-name:--font-display) text-5xl sm:text-6xl md:text-7xl font-bold leading-[1.05] tracking-tight">
              <GlowText color="pink">Own</GlowText> your uploads.
              <br />
              Run on <GlowText color="blue">AWS.</GlowText>
              <br />
              No <GlowText color="red">lock-in.</GlowText>
            </h2>
            <p className="max-w-md text-lg text-neutral-400">
              S3 + CDN + signed uploads. Already wired.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <motion.div
              initial={{ scale: 0.97 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <VideoPlaceholder id="demo-video" />
            </motion.div>
          </Reveal>
        </div>
      </section>

      {/* ============================================================= */}
      {/* 4 · HOW IT WORKS                                               */}
      {/* ============================================================= */}
      <section className="snap-start relative flex min-h-screen items-center px-4 sm:px-6 py-20">
        <div className="relative mx-auto w-full max-w-6xl">
          <Reveal className="text-center">
            <h2 className="font-(family-name:--font-display) text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight">
              3 steps. <GlowText color="orange">Done.</GlowText>
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {[
              { num: '1', title: 'Run dashboard.', sub: 'Start locally.' },
              { num: '2', title: 'Create bucket.', sub: 'Auto wired.' },
              { num: '3', title: 'Upload files.', sub: 'Signed URLs ready.' },
            ].map((item, i) => (
              <Reveal key={item.num} delay={i * 0.08}>
                <div className="relative h-full rounded-3xl border border-white/10 bg-white/5 p-7">
                  {/* Number image – top right */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/assets/flaticons/number ${item.num}.png`}
                    alt={item.num}
                    className="absolute -top-4 -right-2 size-14 object-contain drop-shadow-lg"
                  />
                  <h3 className="mt-2 font-(family-name:--font-display) text-3xl sm:text-4xl font-bold leading-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-base text-neutral-400">{item.sub}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Done cat gif */}
          <Reveal delay={0.28} className="mt-10 flex justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/gifs/done cat.gif"
              alt="Done!"
              className="h-32 w-auto rounded-2xl sm:h-40"
            />
          </Reveal>
        </div>
      </section>

      {/* ============================================================= */}
      {/* 5 · CODE                                                       */}
      {/* ============================================================= */}
      <section className="snap-start relative flex min-h-screen items-center px-4 sm:px-6 py-20">
        <div className="relative mx-auto w-full max-w-6xl">
          <Reveal className="text-center">
            <h2 className="font-(family-name:--font-display) text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight">
              No boilerplate.
              <br />
              Just upload.
            </h2>
          </Reveal>

          {/* Code + fake uploader: stacked on mobile, side-by-side on desktop */}
          <div className="mt-12 flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
            <Reveal delay={0.1} className="flex-1">
              <div className="rounded-3xl border border-white/10 bg-neutral-950/80 p-7 sm:p-8 text-left shadow-[0_0_60px_-12px_rgba(255,255,255,0.06)]">
                <p className="font-(family-name:--font-mono) mb-4 text-[10px] uppercase tracking-[0.3em] text-neutral-600">
                  your entire upload code
                </p>
                <pre className="font-(family-name:--font-mono) text-sm sm:text-base leading-relaxed text-neutral-200">
                  <code>
                    <span className="text-pink-400">const</span>{' '}
                    <span className="text-blue-400">storage</span>{' '}
                    <span className="text-neutral-500">=</span>{' '}
                    <span className="text-orange-400">createStorage</span>
                    <span className="text-neutral-400">();</span>
                    {'\n'}
                    <span className="text-pink-400">await</span>{' '}
                    <span className="text-blue-400">storage</span>
                    <span className="text-neutral-400">.</span>
                    <span className="text-orange-400">upload</span>
                    <span className="text-neutral-400">(</span>
                    <span className="text-emerald-400">file</span>
                    <span className="text-neutral-400">);</span>
                  </code>
                </pre>
              </div>
            </Reveal>

            <Reveal delay={0.18} className="flex-1">
              <p className="font-(family-name:--font-mono) mb-4 text-[10px] uppercase tracking-[0.3em] text-neutral-600">
                try it — simulated
              </p>
              <FakeFileUpload />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============================================================= */}
      {/* 6 · BEFORE / AFTER                                             */}
      {/* ============================================================= */}
      <section className="snap-start relative flex min-h-screen items-center px-4 sm:px-6 py-20">
        <div className="relative mx-auto w-full max-w-5xl">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Without */}
            <Reveal>
              <div className="h-full rounded-3xl border border-white/10 bg-white/[0.05] p-7">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/flaticons/bugs.png"
                  alt="Bugs"
                  className="mx-auto mb-5 size-20 object-contain"
                />
                <h3 className="font-(family-name:--font-display) text-2xl font-bold text-center text-neutral-400">
                  Manual AWS Setup
                </h3>
                <ul className="mt-6 space-y-4 text-base text-neutral-500">
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 block size-1.5 rounded-full bg-neutral-600 shrink-0" />{' '}
                    Create bucket
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 block size-1.5 rounded-full bg-neutral-600 shrink-0" />{' '}
                    Setup CDN
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 block size-1.5 rounded-full bg-neutral-600 shrink-0" />{' '}
                    Write upload logic
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 block size-1.5 rounded-full bg-neutral-600 shrink-0" />{' '}
                    Handle file cleanup
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1.5 block size-1.5 rounded-full bg-neutral-600 shrink-0" />{' '}
                    Guess your <GlowText color="red">costs</GlowText>
                  </li>
                </ul>
              </div>
            </Reveal>

            {/* With */}
            <Reveal delay={0.1}>
              <div className="h-full rounded-3xl border border-orange-500/20 bg-white/[0.04] p-7 shadow-[0_0_60px_-12px_rgba(255,138,0,0.12)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/flaticons/rocket for products I shipped.png"
                  alt="Rocket"
                  className="mx-auto mb-5 size-20 object-contain"
                />
                <h3 className="font-(family-name:--font-display) text-2xl font-bold text-center text-white">
                  Our Solution
                </h3>
                <ul className="mt-6 space-y-4 text-base text-neutral-200">
                  <li className="flex items-start gap-3">
                    <Check className="mt-0.5 size-5 text-emerald-400 shrink-0" /> Create project
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="mt-0.5 size-5 text-emerald-400 shrink-0" /> Click create
                    bucket
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="mt-0.5 size-5 text-emerald-400 shrink-0" /> Copy endpoint
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="mt-0.5 size-5 text-emerald-400 shrink-0" />{' '}
                    <GlowText color="orange">Upload</GlowText> files
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="mt-0.5 size-5 text-emerald-400 shrink-0" /> See{' '}
                    <GlowText color="pink">everything</GlowText>
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="mt-10 text-center">
            <p className="font-(family-name:--font-display) text-2xl sm:text-3xl font-bold tracking-tight text-neutral-300">
              Same AWS. Same <GlowText color="blue">money.</GlowText>{' '}
              <GlowText color="orange">Less effort.</GlowText>
            </p>
          </Reveal>
        </div>
      </section>

      {/* ============================================================= */}
      {/* 7 · TARGET USERS                                               */}
      {/* ============================================================= */}
      <section className="snap-start relative flex min-h-screen items-center px-4 sm:px-6 py-20">
        <div className="relative mx-auto w-full max-w-5xl">
          <Reveal className="text-center">
            <h2 className="font-(family-name:--font-display) text-4xl sm:text-5xl md:text-6xl font-bold leading-tight tracking-tight">
              For developers who
              <br />
              just want uploads to work.
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {[
              { text: 'Building an app?' },
              { text: 'Handling user files?' },
              {
                text: (
                  <>
                    Don&apos;t want <GlowText color="pink">surprises?</GlowText>
                  </>
                ),
              },
              {
                text: (
                  <>
                    Don&apos;t want <GlowText color="red">complexity?</GlowText>
                  </>
                ),
              },
            ].map((card, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6 sm:p-7 text-center transition-shadow hover:shadow-[0_0_30px_rgba(255,255,255,0.03)]"
                >
                  <p className="font-(family-name:--font-display) text-xl sm:text-2xl font-bold text-white">
                    {card.text}
                  </p>
                </motion.div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3} className="mt-10 text-center">
            <p className="text-lg text-neutral-500">
              You don&apos;t need to learn AWS. You just need uploads.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ============================================================= */}
      {/* 8 · WHAT YOU GET                                               */}
      {/* ============================================================= */}
      <section className="snap-start relative flex min-h-screen items-center px-4 sm:px-6 py-20">
        <div className="relative mx-auto w-full max-w-5xl">
          <Reveal className="text-center">
            <h2 className="font-(family-name:--font-display) text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight">
              What you get.
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: '/assets/flaticons/fast.png',
                iconAlt: 'Speed',
                text: (
                  <>
                    Upload files <GlowText color="orange">fast.</GlowText>
                  </>
                ),
              },
              {
                icon: '/assets/flaticons/analytics.png',
                iconAlt: 'Analytics',
                text: (
                  <>
                    Know your <GlowText color="blue">usage.</GlowText>
                  </>
                ),
              },
              {
                icon: '/assets/flaticons/clean easily.png',
                iconAlt: 'Clean easily',
                text: (
                  <>
                    <GlowText color="pink">Clean</GlowText> things easily.
                  </>
                ),
              },
            ].map((card, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  className="relative rounded-3xl border border-white/10 bg-white/[0.03] p-8 sm:p-10 text-center transition-shadow hover:shadow-[0_0_40px_rgba(255,255,255,0.04)]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={card.icon}
                    alt={card.iconAlt}
                    className="absolute -top-5 -right-3 size-14 object-contain drop-shadow-lg"
                  />
                  <p className="font-(family-name:--font-display) text-2xl sm:text-3xl font-bold leading-tight tracking-tight">
                    {card.text}
                  </p>
                </motion.div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3} className="mt-10 text-center">
            <p className="text-lg text-neutral-500">All running on your AWS.</p>
          </Reveal>
        </div>
      </section>

      {/* ============================================================= */}
      {/* 9 · FINAL CTA                                                  */}
      {/* ============================================================= */}
      <section className="snap-start relative flex min-h-screen items-center px-4 sm:px-6 py-20">
        <div className="relative mx-auto w-full max-w-4xl text-center">
          <Reveal>
            <h2 className="font-(family-name:--font-display) text-6xl sm:text-7xl md:text-8xl font-bold leading-[1] tracking-tight">
              So are you <GlowText color="orange">in?</GlowText>
            </h2>
          </Reveal>

          <Reveal
            delay={0.1}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="https://github.com/abdelrahmangasser555/do-it-my-self"
              target="_blank"
              rel="noreferrer"
            >
              <TiltButton
                variant="orange"
                width={300}
                height={56}
                elevation={10}
                radius={9999}
                className="font-(family-name:--font-display) text-lg font-bold"
              >
                YOU HAD ME BRO
              </TiltButton>
            </a>
            <a href="#demo-video">
              <TiltButton
                variant="carbon"
                width={240}
                height={56}
                elevation={10}
                radius={9999}
                className="font-(family-name:--font-display) text-lg font-bold"
              >
                <Play className="size-4" />
                Watch setup video
              </TiltButton>
            </a>
          </Reveal>

          <Reveal delay={0.2} className="mt-8 flex flex-col items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/gifs/please drop a star.gif"
              alt="Please drop a star"
              className="h-24 w-auto rounded-xl sm:h-28"
            />
            <p className="flex items-center gap-2 text-base text-neutral-400">
              <span className="text-xl">⭐</span> Please drop a star
            </p>
            <GitHubStarsButton repo="abdelrahmangasser555/do-it-my-self" size="default" />
          </Reveal>
        </div>
      </section>

      {/* ============================================================= */}
      {/* FOOTER                                                         */}
      {/* ============================================================= */}
      <footer className="snap-start relative border-t border-white/[0.06] bg-neutral-950/50 px-4 sm:px-6 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 md:grid-cols-4">
            <div className="md:col-span-2 space-y-4">
              <Image
                src="/assets/logos/logo white.png"
                alt="AG Logo"
                width={40}
                height={40}
                className="h-10 w-auto"
              />
              <p className="max-w-sm text-sm leading-relaxed text-neutral-500">
                I ship open-source tools that solve real developer problems.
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
                  { href: '/', label: 'Home' },
                  { href: '/#solutions', label: 'Solutions' },
                  { href: '/blog', label: 'Blog' },
                  { href: '/solutions/drop-out', label: 'DROP-OUT' },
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
              Built by <span className="text-white">AG</span>
              <span className="text-neutral-500">.</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
