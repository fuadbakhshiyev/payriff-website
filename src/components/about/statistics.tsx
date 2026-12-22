import type { CSSProperties } from "react";
import { InView } from "@/components/ui/in-view";
import styles from "./about.module.css";

/** Reels roll from 0 to their digit; `rows` is how far they travel, `seconds` for how long (Figma timeline). */
type Reel = { rows: number; seconds: number };

const stats: { value: string; label: string; parts: (string | Reel)[]; suffix: string; delay: number }[] = [
  {
    value: "100m+",
    label: "Successful transactions",
    parts: [
      { rows: 11, seconds: 1.3 },
      { rows: 10, seconds: 1.6 },
      { rows: 10, seconds: 1.9 },
    ],
    suffix: "m+",
    delay: 0.7,
  },
  {
    value: "US$1b+",
    label: "Payment volume processed",
    parts: ["US$", { rows: 11, seconds: 1.45 }],
    suffix: "b+",
    delay: 0.85,
  },
  {
    value: "99.9%",
    label: "Historical uptime",
    parts: [{ rows: 19, seconds: 1.6 }, { rows: 19, seconds: 1.9 }, ".", { rows: 19, seconds: 2.2 }],
    suffix: "%",
    delay: 1,
  },
];

export function Statistics() {
  return (
    <section aria-label="Payriff in numbers" className="mx-auto w-full max-w-[1320px] px-5 lg:-mt-8">
      <InView className="grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-3 lg:gap-6">
        {stats.map(({ value, label, parts, suffix, delay }) => (
          <div key={value}>
            <p className="text-[44px]/[56px] font-semibold tracking-[-0.02em] md:text-[56px]/[64px] xl:text-[80px]/[92px]">
              <span className="sr-only">{value}</span>
              <span aria-hidden className="flex h-[1lh] overflow-hidden">
                {parts.map((part, index) =>
                  typeof part === "string" ? (
                    <span key={index}>{part}</span>
                  ) : (
                    <span
                      key={index}
                      className={styles.reel}
                      style={{ "--rows": part.rows, "--time": `${part.seconds}s` } as CSSProperties}
                    >
                      <span className={styles.digits}>
                        {Array.from({ length: part.rows + 1 }, (_, row) => (
                          <span key={row}>{row % 10}</span>
                        ))}
                      </span>
                    </span>
                  ),
                )}
                <span className="bg-linear-to-r from-ink to-brand-icon bg-clip-text pr-1 text-transparent">{suffix}</span>
              </span>
            </p>
            <p
              className="enter mt-2 text-sm/5 text-muted lg:mt-4 lg:text-base/6"
              style={{ "--from-y": "8px", "--delay": `${delay}s` } as CSSProperties}
            >
              {label}
            </p>
          </div>
        ))}
      </InView>
    </section>
  );
}
