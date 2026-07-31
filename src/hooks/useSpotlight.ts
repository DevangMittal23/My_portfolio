"use client";

import { useCallback, useRef } from "react";

/**
 * Sets `--spot-x` / `--spot-y` CSS variables on a container so the
 * `.spotlight` utility can render a soft cursor-following glow.
 *
 * Returns a tuple to keep the ref out of the same object as the handlers —
 * the react-hooks "refs" rule flags reading any field off a ref-carrying
 * object during render (since it can't distinguish handler from ref access).
 */
export function useSpotlight<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null);

  const onMouseMove = useCallback((e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  }, []);

  const onMouseEnter = useCallback(() => {
    ref.current?.setAttribute("data-hovering", "true");
  }, []);
  const onMouseLeave = useCallback(() => {
    ref.current?.setAttribute("data-hovering", "false");
  }, []);

  const handlers = { onMouseMove, onMouseEnter, onMouseLeave };
  return [ref, handlers] as const;
}
