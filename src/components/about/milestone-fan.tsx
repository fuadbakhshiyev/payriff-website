"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties } from "react";
import styles from "./milestone-fan.module.css";

const milestones = [
  {
    image: "citycard",
    color: "0 103 205",
    title: "A National Transport Milestone",
    text: "Powered CityCard, Azerbaijan’s first national transportation payment ecosystem.",
  },
  {
    image: "licence",
    color: "138 90 20",
    title: "Electronic Money Institution (EMI) License",
    text: "Obtained an Electronic Money Institution (EMI) License from the Central Bank of Azerbaijan.",
  },
  {
    image: "security",
    color: "63 61 143",
    title: "Top-Tier Security",
    text: "Achieved compliance with the highest payment industry benchmarks by securing both PCI DSS Level 1 and PCI PIN Security certifications.",
  },
  {
    image: "birpay",
    color: "195 36 47",
    title: "Simplified Payments with Bir Pay",
    text: "Introduced a faster, more seamless checkout experience with Bir Pay.",
  },
  {
    image: "abbpay",
    color: "11 95 107",
    title: "First ABB Pay Integration",
    text: "Became the first online payment platform in Azerbaijan to integrate ABB Pay.",
  },
  {
    image: "sectors",
    color: "21 122 85",
    title: "Industry-Specific Payment Ecosystems",
    text: "Built customized payment ecosystems to meet the unique needs of businesses across different sectors.",
  },
];

const count = milestones.length;
/** Degrees between neighbours. Every card keeps its own place; only the open one grows. */
const step = 8.5;
const twoDigits = (value: number) => String(value).padStart(2, "0");

export function MilestoneFan() {
  const [active, setActive] = useState(0);
  const scroller = useRef<HTMLDivElement>(null);

  const show = (index: number) => {
    setActive(index);
    // Below 1024px the fan is wider than the screen: bring a cut-off card into view
    const box = scroller.current;
    const card = box?.querySelectorAll("li")[index];
    if (!box || !card || box.scrollWidth <= box.clientWidth) return;
    const outer = box.getBoundingClientRect();
    const inner = card.getBoundingClientRect();
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    box.scrollBy({
      left: inner.left + inner.width / 2 - outer.left - outer.width / 2,
      behavior: calm ? "auto" : "smooth",
    });
  };

  return (
    <div role="group" aria-label="Milestones" className={styles.fan}>
      <div ref={scroller} className={styles.scroller}>
        <ul className={styles.stage}>
        {milestones.map(({ image, color, title, text }, index) => {
          const open = index === active;
          return (
            <li
              key={image}
              className={styles.card}
              data-open={open || undefined}
              data-side={index > active ? "right" : "left"}
              style={
                {
                  "--angle": `${(index - (count - 1) / 2) * step}deg`,
                  "--level": count - Math.abs(index - active),
                  "--color": color,
                } as CSSProperties
              }
            >
              <div className={styles.face}>
                <Image src={`/about/milestones/${image}-gray.webp`} alt="" fill sizes="380px" className={styles.gray} />
                <span className={styles.dark} />
                <span className={styles.color}>
                  <Image src={`/about/milestones/${image}.webp`} alt="" fill sizes="380px" className={styles.photo} />
                  <span className={styles.tint} />
                </span>
                <span aria-hidden className={styles.number}>
                  {twoDigits(index + 1)}
                </span>
                <span aria-hidden className={`${styles.name} ${styles.left}`}>
                  {title}
                </span>
                <span aria-hidden className={`${styles.name} ${styles.right}`}>
                  {title}
                </span>
                <svg aria-hidden width="36" height="40" viewBox="0 0 36 40" fill="none" className={styles.contactless}>
                  <path
                    d="M5 14C8 18 8 22 5 26M13 9C18.5 16 18.5 24 13 31M21 4C29 14 29 26 21 36"
                    stroke="white"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
                <div className={styles.text}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
              <button
                type="button"
                aria-label={`Show milestone ${index + 1}: ${title}`}
                aria-current={open || undefined}
                tabIndex={open ? -1 : undefined}
                onClick={() => show(index)}
                className={styles.hit}
              />
            </li>
          );
        })}
        </ul>
      </div>

      <div className={styles.controls}>
        <button
          type="button"
          aria-label="Previous milestone"
          onClick={() => show((active - 1 + count) % count)}
          className={styles.arrow}
        >
          <Arrow className="rotate-180" />
        </button>
        <p className="min-w-16 text-center text-base/6 font-medium text-muted tabular-nums">
          {twoDigits(active + 1)} / {twoDigits(count)}
        </p>
        <button
          type="button"
          aria-label="Next milestone"
          onClick={() => show((active + 1) % count)}
          className={styles.arrow}
        >
          <Arrow />
        </button>
      </div>
    </div>
  );
}

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden width="24" height="24" viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M4 12H20M14 18L20 12L14 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
