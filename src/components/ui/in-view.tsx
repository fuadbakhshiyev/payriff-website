"use client";

import { useEffect, useRef, useState, type ComponentProps } from "react";

/** Marks its subtree data-inview="true" the first time it scrolls into view. */
export function InView({ children, ...props }: ComponentProps<"div">) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} data-inview={seen} {...props}>
      {children}
    </div>
  );
}
