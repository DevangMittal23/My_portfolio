"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, FileText, Mail, Radio, Zap } from "lucide-react";
import { site } from "@/data/site";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SocialIcons } from "@/components/ui/SocialIcons";
import { useReducedMotionPref } from "@/hooks/useReducedMotion";
import { useTypewriter } from "@/hooks/useTypewriter";

const ParticleField = dynamic(() => import("@/components/three/ParticleField"), {
  ssr: false,
});

const BUILD_WORDS = [
  "AI products.",
  "LLM applications.",
  "computer-vision systems.",
  "automation pipelines.",
  "full-stack tools.",
];

const fade = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay: 0.15 + i * 0.1,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  }),
};

export function Hero() {
  const reduced = useReducedMotionPref();
  const nameRef = useRef<HTMLHeadingElement>(null);
  const typed = useTypewriter(BUILD_WORDS);

  // Move the spotlight on the name toward the cursor.
  const onPointerMove = (e: React.MouseEvent) => {
    const el = nameRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section
      id="top"
      onMouseMove={onPointerMove}
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pb-28 pt-28"
    >
      {/* Background — an interactive neural network that reacts to the
          cursor, layered over a slow aurora and a readability scrim. */}
      <div className="absolute inset-0 -z-10">
        {/* Slow aurora sweeps for depth */}
        <motion.div
          aria-hidden
          className="absolute left-[-10rem] top-[30%] h-[38rem] w-[54rem] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.2),transparent_60%)] blur-[60px]"
          animate={reduced ? undefined : { opacity: [0.6, 1, 0.6], scale: [1, 1.06, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden
          className="absolute right-[2%] top-[8%] h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.16),transparent_62%)] blur-[55px]"
          animate={reduced ? undefined : { opacity: [0.45, 0.85, 0.45], scale: [1.04, 1, 1.04] }}
          transition={{ duration: 13, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
        />

        {/* Interactive constellation, filling the frame with a soft vignette */}
        {!reduced && (
          <div
            className="absolute inset-0 opacity-95"
            style={{
              WebkitMaskImage:
                "radial-gradient(130% 105% at 62% 42%, #000 55%, transparent 100%)",
              maskImage:
                "radial-gradient(130% 105% at 62% 42%, #000 55%, transparent 100%)",
            }}
          >
            <ParticleField />
          </div>
        )}

        {/* Readability scrim so the headline sits on a calm surface */}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-[var(--color-bg)] via-[var(--color-bg)]/55 to-transparent"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[var(--color-bg)] to-transparent"
        />
      </div>

      <div className="container-page w-full">
        <div className="max-w-5xl">
          {/* Availability pill */}
          <motion.div
            custom={0}
            variants={fade}
            initial="hidden"
            animate="show"
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-white/[0.03] px-3.5 py-1.5 text-xs text-[var(--color-fg-muted)] backdrop-blur"
          >
            <Radio className="h-3.5 w-3.5 text-[var(--color-accent-bright)]" />
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            {site.availability}
          </motion.div>

          {/* Eyebrow */}
          <motion.p
            custom={1}
            variants={fade}
            initial="hidden"
            animate="show"
            className="mb-2 font-mono text-sm text-[var(--color-fg-subtle)]"
          >
            Hello, I&apos;m
          </motion.p>

          {/* Cursor-reactive spotlight name */}
          <motion.h1
            ref={nameRef}
            custom={2}
            variants={fade}
            initial="hidden"
            animate="show"
            className="text-spotlight select-none text-6xl font-semibold leading-[0.95] tracking-tighter text-balance sm:text-7xl md:text-8xl lg:text-[8.5rem]"
          >
            {site.name}
          </motion.h1>

          {/* Typewriter build-line */}
          <motion.div
            custom={3}
            variants={fade}
            initial="hidden"
            animate="show"
            className="mt-6 text-2xl font-medium tracking-tight text-[var(--color-fg)] sm:text-3xl md:text-4xl"
          >
            I build{" "}
            <span className="text-gradient-animated">{typed}</span>
            <span className="ml-0.5 inline-block h-[1em] w-[3px] translate-y-[3px] animate-blink bg-[var(--color-accent-bright)] align-middle" />
          </motion.div>

          {/* Roles + tagline */}
          <motion.div
            custom={4}
            variants={fade}
            initial="hidden"
            animate="show"
            className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-sm text-[var(--color-fg-subtle)]"
          >
            {site.roles.map((role, i) => (
              <span key={role} className="flex items-center gap-3">
                {i > 0 && <span className="h-1 w-1 rounded-full bg-[var(--color-accent)]" />}
                <span className="uppercase tracking-wider">{role}</span>
              </span>
            ))}
          </motion.div>

          <motion.p
            custom={5}
            variants={fade}
            initial="hidden"
            animate="show"
            className="mt-6 max-w-xl text-base leading-relaxed text-[var(--color-fg-muted)] sm:text-lg"
          >
            {site.intro}
          </motion.p>

          {/* CTAs + socials */}
          <motion.div
            custom={6}
            variants={fade}
            initial="hidden"
            animate="show"
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <MagneticButton href="#projects" variant="primary">
              View Projects <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton href={site.resumeUrl} variant="secondary" target="_blank">
              <FileText className="h-4 w-4" /> Resume
            </MagneticButton>
            <MagneticButton href="#contact" variant="ghost">
              <Mail className="h-4 w-4" /> Contact
            </MagneticButton>
            <span className="mx-1 hidden h-6 w-px bg-[var(--color-border)] sm:block" />
            <SocialIcons />
          </motion.div>
        </div>
      </div>

      {/* HUD status strip — engineer/telemetry flavour */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        className="absolute inset-x-0 bottom-0 border-t border-[var(--color-border)] bg-[var(--color-bg)]/40 backdrop-blur-sm"
      >
        <div className="container-page">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 py-3.5 font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--color-fg-subtle)]">
            <span className="flex items-center gap-2">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
              System online
            </span>
            <span className="text-[var(--color-border-strong)]">/</span>
            <span>◍ {site.location}</span>
            <span className="text-[var(--color-border-strong)]">/</span>
            <span className="flex items-center gap-1.5">
              <Zap className="h-3 w-3 text-[var(--color-accent-bright)]" />
              Focus: Agentic AI · LLMs · Vision
            </span>
            <span className="hidden text-[var(--color-border-strong)] sm:inline">/</span>
            <span className="hidden sm:inline">Reply &lt; 24h</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
