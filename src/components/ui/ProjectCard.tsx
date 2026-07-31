"use client";

import { Award, Check, ExternalLink, Sparkles } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import type { Project } from "@/types";
import { SpotlightCard } from "./SpotlightCard";
import { cn } from "@/lib/utils";

export function ProjectCard({ project }: { project: Project }) {
  const { links } = project;

  return (
    <SpotlightCard as="article" className="group flex h-full flex-col p-6">
      {/* Header: glyph + title + badge */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[var(--color-border)] bg-gradient-to-br from-[var(--color-accent)]/15 to-[var(--color-purple)]/15 text-2xl transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
            {project.glyph ?? "🧩"}
          </div>
          <div>
            <h3 className="font-semibold leading-tight text-[var(--color-fg)] transition-colors duration-300 group-hover:text-[var(--color-accent-bright)]">
              {project.title}
            </h3>
            <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--color-fg-subtle)]">
              {project.category.join(" · ")}
            </div>
          </div>
        </div>

        {(project.award || project.featured) && (
          <span
            className={cn(
              "inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-1 text-[10px] font-medium",
              project.award
                ? "border-amber-400/30 bg-amber-400/10 text-amber-300"
                : "border-[var(--color-accent)]/30 bg-[var(--color-accent)]/10 text-[var(--color-accent-bright)]"
            )}
          >
            {project.award ? (
              <>
                <Award className="h-3 w-3" /> Finalist
              </>
            ) : (
              <>
                <Sparkles className="h-3 w-3" /> Featured
              </>
            )}
          </span>
        )}
      </div>

      {/* Tagline */}
      <p className="mt-4 text-sm leading-relaxed text-[var(--color-fg-muted)]">
        {project.tagline}
      </p>

      {/* Key highlights */}
      <ul className="mt-4 space-y-2">
        {project.features.slice(0, 3).map((f) => (
          <li
            key={f}
            className="flex items-start gap-2 text-sm text-[var(--color-fg-muted)]"
          >
            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-accent-bright)]" />
            <span>{f}</span>
          </li>
        ))}
      </ul>

      {/* Tech stack */}
      <div className="mt-5 flex flex-wrap gap-1.5">
        {project.stack.map((s) => (
          <span
            key={s}
            className="rounded-md border border-[var(--color-border)] bg-white/[0.02] px-2 py-0.5 text-[11px] text-[var(--color-fg-subtle)] transition-colors duration-300 group-hover:border-[var(--color-border-strong)] group-hover:text-[var(--color-fg-muted)]"
          >
            {s}
          </span>
        ))}
      </div>

      {/* Actions */}
      <div className="mt-auto flex items-center gap-2.5 pt-6">
        {links.github ? (
          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="hover"
            className="shine inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[var(--color-border)] bg-white/[0.02] px-4 py-2.5 text-sm font-medium text-[var(--color-fg)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--color-border-strong)] hover:bg-white/[0.05]"
          >
            <FaGithub className="h-4 w-4" /> Code
          </a>
        ) : (
          <span className="inline-flex flex-1 cursor-not-allowed items-center justify-center gap-2 rounded-full border border-dashed border-[var(--color-border)] px-4 py-2.5 text-sm text-[var(--color-fg-subtle)]">
            <FaGithub className="h-4 w-4" /> Repo soon
          </span>
        )}

        {links.demo ? (
          <a
            href={links.demo}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="hover"
            className="shine inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[var(--color-accent)] px-4 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--color-accent-bright)] hover:shadow-[0_10px_28px_-10px_var(--color-accent-glow)]"
          >
            <ExternalLink className="h-4 w-4" /> Live Demo
          </a>
        ) : (
          <span className="inline-flex flex-1 cursor-not-allowed items-center justify-center gap-2 rounded-full border border-dashed border-[var(--color-border)] px-4 py-2.5 text-sm text-[var(--color-fg-subtle)]">
            <ExternalLink className="h-4 w-4" /> Demo soon
          </span>
        )}
      </div>
    </SpotlightCard>
  );
}
