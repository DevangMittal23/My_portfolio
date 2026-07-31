"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { site } from "@/data/site";

/**
 * AI-boot-sequence loader.
 *
 * Runs for a minimum of ~4s (so it always registers as intentional) but
 * won't overshoot: once actual page `load` has fired AND minimum time has
 * elapsed, we complete and curtain out. Reduced-motion users skip entirely.
 */

const MIN_DURATION = 4000;

// Ordered stages — the current one is derived from `progress`.
const stages = [
  { at: 0, label: "Initializing runtime" },
  { at: 18, label: "Loading intelligence layer" },
  { at: 36, label: "Compiling neural pipelines" },
  { at: 54, label: "Wiring interface systems" },
  { at: 72, label: "Optimizing rendering" },
  { at: 88, label: "Finalizing" },
  { at: 100, label: "Ready" },
] as const;

// Log lines that stream in bottom-left, like a CI output.
const logLines = [
  { at: 5, text: "boot: waking modules..." },
  { at: 14, text: "load: 512 tensors -> memory" },
  { at: 24, text: "graph: 8 pipelines linked" },
  { at: 34, text: "vision: cv/2.4.1 attached" },
  { at: 44, text: "nlp: whisper stream open" },
  { at: 54, text: "ui: motion primitives armed" },
  { at: 64, text: "ui: three.js scene compiled" },
  { at: 74, text: "net: preconnect ok" },
  { at: 84, text: "core: cache warmed" },
  { at: 94, text: "boot: OK — handing off" },
] as const;

export function Loader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setReduced(true);
      setDone(true);
      return;
    }

    const start = performance.now();
    let loaded = document.readyState === "complete";

    const onLoad = () => {
      loaded = true;
    };
    window.addEventListener("load", onLoad);

    let raf = 0;
    const tick = (now: number) => {
      const elapsed = now - start;
      // Time-based progress on an easeOut curve so it decelerates near 100.
      const t = Math.min(1, elapsed / MIN_DURATION);
      const eased = 1 - Math.pow(1 - t, 2.4);
      const timeTarget = eased * 100;

      // Hold at 96 until the page has actually loaded, then race to 100.
      const target = loaded ? timeTarget : Math.min(timeTarget, 96);

      setProgress((p) => {
        const next = p + (target - p) * 0.18;
        return Math.abs(target - next) < 0.05 ? target : next;
      });

      if (elapsed >= MIN_DURATION && loaded) {
        // Snap and finish
        setProgress(100);
        setDone(true);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("load", onLoad);
    };
  }, []);

  const currentStage = useMemo(() => {
    // Highest stage whose `at` is <= progress.
    return [...stages].reverse().find((s) => progress >= s.at) ?? stages[0];
  }, [progress]);

  const visibleLogs = useMemo(
    () => logLines.filter((l) => progress >= l.at),
    [progress]
  );

  const letters = site.name.split("");

  if (reduced) return null;

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[200] flex flex-col overflow-hidden bg-[var(--color-bg)]"
          exit={{ opacity: 0, transition: { duration: 0.4, ease: "easeInOut" } }}
          role="progressbar"
          aria-label="Loading site"
          aria-valuenow={Math.round(progress)}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          {/* Curtain exit — a panel slides up */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 origin-bottom bg-[var(--color-bg)]"
            initial={{ y: 0 }}
            exit={{ y: "-100%", transition: { duration: 0.9, ease: [0.85, 0, 0.15, 1] } }}
          />

          {/* Background: grid + auroras */}
          <div aria-hidden className="absolute inset-0 bg-grid opacity-30" />
          <motion.div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-accent)]/12 blur-[130px]"
            animate={{ opacity: [0.6, 0.9, 0.6] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            aria-hidden
            className="pointer-events-none absolute right-1/4 bottom-1/4 h-[22rem] w-[22rem] rounded-full bg-[var(--color-purple)]/12 blur-[110px]"
            animate={{ opacity: [0.5, 0.85, 0.5] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
          />

          {/* Top-left corner status */}
          <div className="pointer-events-none absolute left-6 top-6 z-10 font-mono text-[10px] uppercase tracking-[0.28em] text-[var(--color-fg-subtle)] sm:left-10 sm:top-10">
            <div className="flex items-center gap-2">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-accent)] opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--color-accent-bright)]" />
              </span>
              <span>{site.shortName.toLowerCase()}.dev / boot</span>
            </div>
          </div>

          {/* Top-right version */}
          <div className="pointer-events-none absolute right-6 top-6 z-10 font-mono text-[10px] uppercase tracking-[0.28em] text-[var(--color-fg-subtle)] sm:right-10 sm:top-10">
            v1.0.0
          </div>

          {/* Center stack */}
          <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-8 px-6">
            {/* Rotating conic-gradient ring around the monogram */}
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex h-24 w-24 items-center justify-center sm:h-28 sm:w-28"
            >
              <motion.div
                aria-hidden
                className="absolute inset-0 rounded-3xl"
                style={{
                  background:
                    "conic-gradient(from 0deg, transparent, #3b82f6 30%, #8b5cf6 60%, transparent 90%)",
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              />
              <div className="absolute inset-[3px] rounded-[calc(1.5rem-3px)] bg-[var(--color-bg)]" />
              <div
                aria-hidden
                className="absolute inset-2 rounded-2xl blur-xl opacity-70"
                style={{ background: "linear-gradient(135deg,#3b82f6,#8b5cf6)" }}
              />
              <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--color-accent)] to-[var(--color-purple)] text-xl font-bold text-white sm:h-20 sm:w-20 sm:text-2xl">
                {site.initials}
              </div>
            </motion.div>

            {/* Name — letter reveal */}
            <div className="flex flex-col items-center gap-3">
              <div
                className="flex flex-wrap justify-center gap-x-1 text-2xl font-semibold tracking-tight text-[var(--color-fg)] sm:text-3xl"
                aria-hidden
              >
                {letters.map((ch, i) => (
                  <motion.span
                    key={`${ch}-${i}`}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.35 + i * 0.05,
                      duration: 0.5,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="inline-block"
                  >
                    {ch === " " ? " " : ch}
                  </motion.span>
                ))}
              </div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.1, duration: 0.5 }}
                className="font-mono text-[10px] uppercase tracking-[0.32em] text-[var(--color-fg-subtle)]"
              >
                {site.roles.join(" · ")}
              </motion.p>
            </div>

            {/* Status + progress */}
            <div className="w-full max-w-md">
              {/* Rotating status message */}
              <div className="mb-3 flex h-5 items-center gap-2 font-mono text-xs">
                <span className="text-[var(--color-accent-bright)]">›</span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={currentStage.label}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="text-[var(--color-fg-muted)]"
                  >
                    {currentStage.label}
                    <span className="ml-1 inline-block h-[1em] w-[6px] translate-y-[1px] animate-pulse bg-[var(--color-accent-bright)] align-middle" />
                  </motion.span>
                </AnimatePresence>
              </div>

              {/* Bar */}
              <div className="relative h-[3px] overflow-hidden rounded-full bg-white/10">
                <motion.div
                  animate={{ width: `${progress}%` }}
                  transition={{ ease: "easeOut", duration: 0.2 }}
                  className="h-full rounded-full bg-gradient-to-r from-[var(--color-accent)] via-[var(--color-accent-bright)] to-[var(--color-purple)]"
                />
                {/* Head glow */}
                <motion.div
                  aria-hidden
                  className="pointer-events-none absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white blur-[3px]"
                  style={{ left: `${progress}%` }}
                />
                {/* Shimmer sweep */}
                <motion.div
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 h-full w-24 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                  animate={{ x: ["-6rem", "28rem"] }}
                  transition={{
                    duration: 1.6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </div>

              {/* Counter row */}
              <div className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.28em] text-[var(--color-fg-subtle)]">
                <div className="flex items-center gap-1.5">
                  {[0, 1, 2].map((i) => (
                    <motion.span
                      key={i}
                      className="h-1 w-1 rounded-full bg-[var(--color-accent-bright)]"
                      animate={{ opacity: [0.2, 1, 0.2] }}
                      transition={{
                        duration: 1.2,
                        repeat: Infinity,
                        delay: i * 0.15,
                        ease: "easeInOut",
                      }}
                    />
                  ))}
                  <span className="ml-2 text-[var(--color-fg-muted)]">
                    stage {stages.indexOf(currentStage) + 1}/{stages.length}
                  </span>
                </div>
                <span className="tabular-nums text-[var(--color-fg)]">
                  {Math.round(progress).toString().padStart(3, "0")}
                  <span className="text-[var(--color-fg-subtle)]">%</span>
                </span>
              </div>
            </div>
          </div>

          {/* Bottom-left streaming log */}
          <div className="pointer-events-none absolute bottom-6 left-6 z-10 max-w-[85vw] font-mono text-[10px] leading-relaxed text-[var(--color-fg-subtle)] sm:left-10 sm:bottom-10 sm:text-[11px]">
            <div className="mb-2 uppercase tracking-[0.28em]">system log</div>
            <div className="space-y-0.5">
              <AnimatePresence initial={false}>
                {visibleLogs.slice(-5).map((line) => (
                  <motion.div
                    key={line.text}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <span className="text-[var(--color-accent-bright)]">›</span>{" "}
                    <span>{line.text}</span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Bottom-right session id */}
          <div className="pointer-events-none absolute bottom-6 right-6 z-10 font-mono text-[10px] uppercase tracking-[0.28em] text-[var(--color-fg-subtle)] sm:right-10 sm:bottom-10">
            sess · a29f7c
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
