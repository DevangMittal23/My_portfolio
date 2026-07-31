"use client";

import { Brain, Cpu, MapPin, ShieldCheck, Sparkles, Workflow } from "lucide-react";
import { motion } from "motion/react";
import { Section } from "@/components/ui/Section";
import { Reveal, Stagger, staggerItem } from "@/components/ui/Reveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { CountUp } from "@/components/ui/CountUp";
import { site } from "@/data/site";

const focus = [
  {
    icon: Brain,
    title: "AI & Intelligent Systems",
    body: "LLM applications, RAG, NLP, and computer vision — from prototype to production-style systems.",
  },
  {
    icon: Workflow,
    title: "Automation",
    body: "Scraping pipelines, data workflows, and agentic tooling that remove manual, repetitive work.",
  },
  {
    icon: Cpu,
    title: "Full Stack Engineering",
    body: "End-to-end products with Django, REST APIs, and modern responsive frontends.",
  },
  {
    icon: ShieldCheck,
    title: "AI + Cybersecurity",
    body: "Security-focused AI — smart-contract auditing and detection systems for real threats.",
  },
];

const stats: Array<{
  value: number;
  decimals?: number;
  suffix?: string;
  label: string;
}> = [
  { value: 8, suffix: "+", label: "Projects shipped" },
  { value: 1, label: "Hackathon finale" },
  { value: 3, suffix: "rd", label: "Year B.Tech" },
];

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title={
        <span className="text-gradient-animated">Engineer, not just a student.</span>
      }
    >
      {/* Band 1 — narrative -------------------------------------------------- */}
      <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Lead statement + meta */}
        <Reveal className="lg:col-span-5">
          <div className="relative h-full">
            <div className="absolute left-0 top-1 h-[calc(100%-0.5rem)] w-px bg-gradient-to-b from-[var(--color-accent)] via-[var(--color-purple)] to-transparent" />
            <div className="pl-6">
              <span className="font-mono text-xs uppercase tracking-[0.24em] text-[var(--color-fg-subtle)]">
                01 — Who I am
              </span>
              <p className="mt-4 text-2xl font-medium leading-snug tracking-tight text-[var(--color-fg)] sm:text-3xl">
                I turn <span className="text-gradient-animated">messy, real-world problems</span> into fast, reliable software.
              </p>

              <div className="mt-8 space-y-3">
                <div className="flex items-center gap-2.5 text-sm text-[var(--color-fg-muted)]">
                  <MapPin className="h-4 w-4 text-[var(--color-accent-bright)]" />
                  Based in {site.location}
                </div>
                <div className="flex items-center gap-2.5 text-sm text-[var(--color-fg-muted)]">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  {site.availability}
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Detailed narrative */}
        <Reveal direction="left" className="lg:col-span-7">
          <div className="space-y-5 text-lg leading-relaxed text-[var(--color-fg-muted)]">
            <p>{site.about}</p>
            <p>
              I&apos;m a curious builder who enjoys taking products from scratch —
              wiring up models, APIs, dashboards, and interfaces into something
              people can actually use. My long-term goal is to work as an{" "}
              <span className="text-[var(--color-fg)]">AI Engineer</span> on
              intelligent systems, agentic AI, and large-scale software.
            </p>
          </div>
        </Reveal>
      </div>

      {/* Band 2 — stats ----------------------------------------------------- */}
      <div className="mt-14 grid grid-cols-3 gap-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.6 }}
          >
            <SpotlightCard className="p-5">
              <div className="text-3xl font-semibold tracking-tight text-[var(--color-fg)] sm:text-4xl">
                <CountUp
                  value={s.value}
                  decimals={s.decimals ?? 0}
                  suffix={s.suffix ?? ""}
                />
              </div>
              <div className="mt-1.5 text-xs uppercase tracking-wider text-[var(--color-fg-subtle)]">
                {s.label}
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>

      {/* Band 3 — focus areas ---------------------------------------------- */}
      <div className="mt-16">
        <div className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-[var(--color-fg-subtle)]">
          <Sparkles className="h-3.5 w-3.5 text-[var(--color-accent-bright)]" />
          What I focus on
        </div>
        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {focus.map((f) => (
            <motion.div key={f.title} variants={staggerItem} className="h-full">
              <SpotlightCard className="group flex h-full flex-col p-5">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-accent)]/10 text-[var(--color-accent-bright)] transition-all duration-500 group-hover:scale-110 group-hover:bg-[var(--color-accent)]/20">
                  <f.icon className="h-5 w-5 transition-transform duration-500 group-hover:rotate-6" />
                </div>
                <h3 className="font-medium text-[var(--color-fg)]">{f.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-fg-muted)]">
                  {f.body}
                </p>
              </SpotlightCard>
            </motion.div>
          ))}
        </Stagger>
      </div>
    </Section>
  );
}
