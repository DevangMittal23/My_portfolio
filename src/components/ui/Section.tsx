import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { SectionEyebrow } from "./SectionEyebrow";

interface SectionProps {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  className?: string;
  align?: "left" | "center";
}

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
  align = "left",
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn("relative scroll-mt-24 py-20 sm:py-28", className)}
    >
      <div className="container-page">
        {(eyebrow || title || description) && (
          <Reveal
            className={cn(
              "mb-12 max-w-2xl sm:mb-16",
              align === "center" && "mx-auto text-center"
            )}
          >
            {eyebrow && <SectionEyebrow align={align}>{eyebrow}</SectionEyebrow>}
            {title && (
              <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl md:text-5xl">
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-4 text-base leading-relaxed text-[var(--color-fg-muted)] sm:text-lg">
                {description}
              </p>
            )}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}
