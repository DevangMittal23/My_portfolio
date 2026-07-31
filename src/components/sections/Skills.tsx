"use client";

import { motion } from "motion/react";
import {
  BarChart3,
  Brain,
  Code2,
  LayoutGrid,
  Server,
  Wrench,
} from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Stagger, staggerItem } from "@/components/ui/Reveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { skillGroups, techMarquee } from "@/data/skills";

const icons: Record<string, typeof Code2> = {
  code: Code2,
  brain: Brain,
  server: Server,
  layout: LayoutGrid,
  chart: BarChart3,
  wrench: Wrench,
};

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title={<span className="text-gradient-animated">A full-stack AI toolkit.</span>}
      description="Everything from model training and NLP to backends, dashboards, and modern frontends."
    >
      <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => {
          const Icon = icons[group.icon] ?? Code2;
          return (
            <motion.div key={group.name} variants={staggerItem}>
              <SpotlightCard className="group h-full p-6">
                <div className="mb-5 flex items-center gap-3">
                  <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--color-accent)]/25 to-[var(--color-purple)]/25 text-[var(--color-accent-bright)] transition-all duration-500 group-hover:from-[var(--color-accent)]/40 group-hover:to-[var(--color-purple)]/40">
                    <div className="absolute inset-0 rounded-xl opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-100" style={{ background: "linear-gradient(135deg, var(--color-accent), var(--color-purple))" }} />
                    <Icon className="relative h-5 w-5 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110" />
                  </div>
                  <h3 className="font-medium text-[var(--color-fg)]">{group.name}</h3>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="chip rounded-lg border border-[var(--color-border)] bg-white/[0.02] px-2.5 py-1 text-xs text-[var(--color-fg-muted)]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </Stagger>

      {/* Tech marquee — pair of rows drifting opposite directions */}
      <div className="relative mt-14 space-y-3 overflow-hidden mask-fade-x">
        <div className="flex w-max animate-marquee gap-3">
          {[...techMarquee, ...techMarquee].map((tech, i) => (
            <span
              key={`row1-${tech}-${i}`}
              className="chip whitespace-nowrap rounded-full border border-[var(--color-border)] bg-white/[0.02] px-4 py-2 text-sm text-[var(--color-fg-muted)]"
            >
              {tech}
            </span>
          ))}
        </div>
        <div className="flex w-max animate-marquee gap-3" style={{ animationDirection: "reverse", animationDuration: "40s" }}>
          {[...techMarquee.slice().reverse(), ...techMarquee.slice().reverse()].map((tech, i) => (
            <span
              key={`row2-${tech}-${i}`}
              className="chip whitespace-nowrap rounded-full border border-[var(--color-border)] bg-white/[0.02] px-4 py-2 text-sm text-[var(--color-fg-muted)]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </Section>
  );
}
