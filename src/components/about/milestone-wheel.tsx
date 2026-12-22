"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import styles from "./about.module.css";

const milestones = [
  {
    title: "A National Transport Milestone",
    text: "Powered CityCard, Azerbaijan’s first national transportation payment ecosystem.",
  },
  {
    title: "Electronic Money Institution (EMI) License",
    text: "Obtained an Electronic Money Institution (EMI) License from the Central Bank of Azerbaijan.",
  },
  {
    title: "Top-Tier Security",
    text: "Achieved compliance with the highest payment industry benchmarks by securing both PCI DSS Level 1 and PCI PIN Security certifications.",
  },
  {
    title: "Simplified Payments with Bir Pay",
    text: "Introduced a faster, more seamless checkout experience with Bir Pay.",
  },
  {
    title: "Industry-Specific Payment Ecosystems",
    text: "Built customized payment ecosystems to meet the unique needs of businesses across different sectors.",
  },
  {
    title: "First ABB Pay Integration",
    text: "Became the first online payment platform in Azerbaijan to integrate ABB Pay.",
  },
];

/** Angle on the wheel by distance from the active milestone, measured in Figma. */
const angles = [0, 22, 40.6, 60];
const wrap = (slot: number) => ((slot % milestones.length) + milestones.length) % milestones.length;

/**
 * An endless wheel: slots keep counting up while milestones repeat, so turning past the last one
 * carries on in the same direction. Only the two neighbours on each side are visible.
 */
export function MilestoneWheel() {
  const [active, setActive] = useState(2);
  const [playing, setPlaying] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = root.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => setPlaying(entry.isIntersecting), { threshold: 0.4 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Restarts after every change, so a chosen milestone always gets its full time.
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setActive((slot) => slot + 1), 4200);
    return () => clearTimeout(timer);
  }, [playing, active]);

  const slots = Array.from({ length: 7 }, (_, index) => active - 3 + index);
  const current = wrap(active);

  return (
    <div
      ref={root}
      onPointerEnter={(event) => event.pointerType === "mouse" && setPlaying(false)}
      onPointerLeave={(event) => event.pointerType === "mouse" && setPlaying(true)}
      className="absolute inset-0 top-[228px] lg:top-[392px]"
    >
      <div className={styles.wheel}>
        <span className={styles.ring} />
        {slots.map((slot) => {
          const offset = slot - active;
          const hidden = Math.abs(offset) > 2;
          return (
            <button
              key={slot}
              type="button"
              aria-label={`${milestones[wrap(slot)].title}, milestone ${wrap(slot) + 1} of ${milestones.length}`}
              aria-current={offset === 0 || undefined}
              tabIndex={hidden ? -1 : undefined}
              aria-hidden={hidden || undefined}
              data-hidden={hidden || undefined}
              onClick={() => setActive(slot)}
              className={styles.spoke}
              style={{ "--angle": `${Math.sign(offset) * angles[Math.abs(offset)]}deg` } as CSSProperties}
            >
              <span className={styles.dot} />
              <span className={styles.number}>{String(wrap(slot) + 1).padStart(2, "0")}</span>
            </button>
          );
        })}
      </div>

      <div className="absolute inset-x-5 top-0 grid lg:top-[520px] lg:right-auto lg:left-[43.3%] lg:w-[518px] lg:-translate-y-1/2">
        {milestones.map(({ title, text }, index) => (
          <div
            key={title}
            aria-hidden={index !== current || undefined}
            data-active={index === current || undefined}
            className={`${styles.milestone} col-start-1 row-start-1 flex flex-col gap-3`}
          >
            <h3 className="text-lg/6 font-medium lg:text-[32px]/10">{title}</h3>
            <p className="text-base/6 lg:text-2xl/8">{text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
