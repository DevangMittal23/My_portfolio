"use client";

import { useEffect, useState } from "react";

interface Options {
  typeSpeed?: number;
  deleteSpeed?: number;
  pause?: number;
}

/**
 * Cycles through `words`, typing and deleting each one. Falls back to a
 * static first word when the user prefers reduced motion. `words` must be a
 * stable reference (define it as a module constant).
 */
export function useTypewriter(
  words: string[],
  { typeSpeed = 65, deleteSpeed = 32, pause = 1500 }: Options = {}
) {
  const [display, setDisplay] = useState(words[0] ?? "");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || words.length <= 1) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDisplay(words[0] ?? "");
      return;
    }

    let wordIndex = 0;
    let char = words[0].length;
    let deleting = true; // start by deleting the initially-rendered word
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const current = words[wordIndex];
      if (!deleting) {
        char++;
        setDisplay(current.slice(0, char));
        if (char >= current.length) {
          deleting = true;
          timer = setTimeout(tick, pause);
          return;
        }
        timer = setTimeout(tick, typeSpeed);
      } else {
        char--;
        setDisplay(current.slice(0, Math.max(0, char)));
        if (char <= 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % words.length;
          timer = setTimeout(tick, 280);
          return;
        }
        timer = setTimeout(tick, deleteSpeed);
      }
    };

    timer = setTimeout(tick, pause);
    return () => clearTimeout(timer);
  }, [words, typeSpeed, deleteSpeed, pause]);

  return display;
}
