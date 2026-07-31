"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import {
  Flag,
  GraduationCap,
  Briefcase,
  Trophy,
  Sparkles,
} from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { timeline } from "@/data/education";
import type { TimelineItem } from "@/types";

const kindMeta: Record<
  TimelineItem["kind"],
  { icon: typeof Flag; color: string; ring: string }
> = {
  education: { icon: GraduationCap, color: "text-sky-300 bg-sky-400/10 border-sky-400/30", ring: "shadow-[0_0_20px_rgba(56,189,248,0.35)]" },
  internship: { icon: Briefcase, color: "text-emerald-300 bg-emerald-400/10 border-emerald-400/30", ring: "shadow-[0_0_20px_rgba(52,211,153,0.35)]" },
  hackathon: { icon: Trophy, color: "text-amber-300 bg-amber-400/10 border-amber-400/30", ring: "shadow-[0_0_20px_rgba(251,191,36,0.35)]" },
  project: { icon: Sparkles, color: "text-violet-300 bg-violet-400/10 border-violet-400/30", ring: "shadow-[0_0_20px_rgba(167,139,250,0.35)]" },
  goal: { icon: Flag, color: "text-[var(--color-accent-bright)] bg-[var(--color-accent)]/10 border-[var(--color-accent)]/30", ring: "shadow-[0_0_20px_rgba(96,165,250,0.35)]" },
};

export function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 20%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <Section
      id="timeline"
      eyebrow="Journey"
      title={<span className="text-gradient-animated">The path so far.</span>}
    >
      <div ref={containerRef} className="relative">
        {/* Static background line */}
        <div className="absolute left-4 top-0 h-full w-px bg-white/5 md:left-1/2 md:-translate-x-1/2" />
        {/* Growing scroll line */}
        <motion.div
          style={{ scaleY: lineScale }}
          className="absolute left-4 top-0 h-full w-px origin-top bg-gradient-to-b from-[var(--color-accent)] via-[var(--color-accent-bright)] to-[var(--color-purple)] md:left-1/2 md:-translate-x-1/2"
        />

        <div className="space-y-8">
          {timeline.map((item, i) => {
            const meta = kindMeta[item.kind];
            const Icon = meta.icon;
            const left = i % 2 === 0;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.6,
                  ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
                }}
                className={`relative flex items-start gap-6 md:w-1/2 ${
                  left ? "md:mr-auto md:pr-12" : "md:ml-auto md:flex-row-reverse md:pl-12"
                }`}
              >
                {/* Node */}
                <div
                  className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border ${meta.color} ${meta.ring} md:absolute md:top-1 ${
                    left ? "md:-right-[18px]" : "md:-left-[18px]"
                  } left-0`}
                >
                  <span className="absolute inset-0 animate-pulse-ring rounded-full border border-current opacity-0 md:opacity-100" />
                  <Icon className="relative h-4 w-4" />
                </div>

                <SpotlightCard
                  className={`group flex-1 p-5 ${left ? "md:text-right" : "md:text-left"}`}
                >
                  <span className="font-mono text-xs uppercase tracking-wider text-[var(--color-accent-bright)]">
                    {item.year}
                  </span>
                  <h3 className="mt-1 font-semibold text-[var(--color-fg)] transition-colors duration-300 group-hover:text-[var(--color-accent-bright)]">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-sm text-[var(--color-fg-muted)]">
                    {item.subtitle}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-fg-subtle)]">
                    {item.description}
                  </p>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
