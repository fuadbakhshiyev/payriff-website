"use client";

import { useEffect } from "react";

/**
 * Brings every [data-reveal] element in as it scrolls into view (styles in globals.css).
 * Only elements below the fold are hidden, and only once this runs, so content never depends on it.
 */
export function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          target.setAttribute("data-reveal", "in");
          observer.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    for (const node of document.querySelectorAll("[data-reveal]:not([data-reveal=in])")) {
      if (node.getBoundingClientRect().top < window.innerHeight) continue;
      node.setAttribute("data-reveal", "wait");
      observer.observe(node);
    }
    return () => observer.disconnect();
  }, []);

  return null;
}
