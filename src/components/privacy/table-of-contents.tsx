"use client";

import Image from "next/image";
import { useEffect, useState, type MouseEvent } from "react";

/** Highlights the section being read and glides to the one that is chosen. */
export function TableOfContents({ items }: { items: { id: string; title: string }[] }) {
  const [active, setActive] = useState(items[0].id);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.3;
      let current = items[0].id;
      for (const { id } of items) {
        const node = document.getElementById(id);
        if (node && node.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [items]);

  const go = (event: MouseEvent, id: string) => {
    const node = document.getElementById(id);
    if (!node || event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    node.scrollIntoView({ behavior: calm ? "auto" : "smooth" });
    node.focus({ preventScroll: true });
    history.replaceState(null, "", `#${id}`);
  };

  return (
    <nav aria-labelledby="on-this-page" className="sticky top-26 flex w-60 shrink-0 flex-col gap-3 self-start text-sm/5 max-lg:hidden">
      <p id="on-this-page" className="flex items-center gap-1 font-semibold">
        <Image src="/privacy/layers.svg" alt="" width={16} height={16} />
        On this page
      </p>
      <ul>
        {items.map(({ id, title }) => {
          const current = id === active;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={current ? "location" : undefined}
                onClick={(event) => go(event, id)}
                className={`block border-l py-1.5 pl-4 transition-colors duration-300 hover:text-brand min-[1440px]:whitespace-nowrap ${
                  current ? "border-brand font-semibold text-brand" : "border-line font-medium"
                }`}
              >
                {title}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
