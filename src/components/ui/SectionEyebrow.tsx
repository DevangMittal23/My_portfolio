"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

/** Small animated eyebrow line — appears with a growing bar underneath. */
export function SectionEyebrow({
  children,
  align = "left",
  className,
}: {
  children: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mb-4 flex items-center gap-2",
        align === "center" && "justify-center",
        className
      )}
    >
      <motion.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="h-px w-8 origin-left bg-gradient-to-r from-transparent via-[var(--color-accent)] to-[var(--color-purple)]"
      />
      <span className="font-mono text-xs uppercase tracking-[0.24em] text-[var(--color-accent-bright)]">
        {children}
      </span>
    </div>
  );
}
