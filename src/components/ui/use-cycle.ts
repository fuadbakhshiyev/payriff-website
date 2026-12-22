"use client";

import { useEffect, useRef, useState } from "react";

/** Steps 0…count-1 in a loop while the element is on screen. Stays on 0 when motion is reduced. */
export function useCycle<T extends HTMLElement>(count: number, interval: number) {
  const ref = useRef<T>(null);
  const [turn, setTurn] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        clearInterval(timer);
        if (entry.isIntersecting) timer = setInterval(() => setTurn((value) => value + 1), interval);
      },
      { threshold: 0.25 },
    );
    observer.observe(node);
    return () => {
      clearInterval(timer);
      observer.disconnect();
    };
  }, [interval]);

  return { ref, step: turn % count, previous: turn > 0 ? (turn - 1) % count : -1 };
}
