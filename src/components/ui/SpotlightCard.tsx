"use client";

import type { ReactNode } from "react";
import { useSpotlight } from "@/hooks/useSpotlight";
import { cn } from "@/lib/utils";

export function SpotlightCard({
  children,
  className,
  as: Tag = "div",
  gradient = true,
  shine = true,
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "section" | "li";
  gradient?: boolean;
  shine?: boolean;
}) {
  const [ref, handlers] = useSpotlight<HTMLDivElement>();

  return (
    <Tag
      // @ts-expect-error - dynamic tag with a shared ref target
      ref={ref}
      {...handlers}
      className={cn(
        "spotlight glass card-hover relative rounded-[var(--radius-card)]",
        gradient && "gradient-border",
        shine && "shine",
        className
      )}
    >
      {children}
    </Tag>
  );
}
