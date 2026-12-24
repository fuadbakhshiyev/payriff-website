"use client";

import { useEffect, useRef, useState, type ComponentProps } from "react";

/** The icons' longest entrance, 1.76s, with the short wait before it. */
const length = 2150;

/**
 * Card whose icon stands still and plays once, to the end, on every hover or keyboard focus.
 * Touch screens have no hover, so there it plays once when the card is reached.
 */
export function IconCard({ children, ...props }: ComponentProps<"div">) {
  const ref = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setPlaying(false), length);
    return () => clearTimeout(timer);
  }, [playing]);

  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia("(hover: hover)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setPlaying(true);
        observer.disconnect();
      },
      { threshold: 0.6 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-playing={playing || undefined}
      onPointerEnter={(event) => event.pointerType === "mouse" && setPlaying(true)}
      onFocus={(event) => event.target.matches(":focus-visible") && setPlaying(true)}
      {...props}
    >
      {children}
    </div>
  );
}
