"use client";

import Image from "next/image";
import { useCycle } from "@/components/ui/use-cycle";
import { ArtStage } from "./art-stage";
import styles from "./stat-stack.module.css";

export type Stat = { label: string; value: string; change: string; up: boolean };

/** Where the Figma cursor rests beside each enlarged card. */
const cursor = [
  [389, 55],
  [383, 147],
  [390, 242],
  [401, 339],
];

/** Four figures; the cursor goes down the stack and the card under it grows. */
export function StatStack({ stats, badge = "top" }: { stats: Stat[]; badge?: "top" | "bottom" }) {
  const { ref, step } = useCycle<HTMLDivElement>(stats.length, 1900);
  const [x, y] = cursor[step];

  return (
    <div ref={ref} className="absolute inset-0">
      <ArtStage width={508} height={376} scale={0.783}>
        <dl>
          {stats.map(({ label, value, change, up }, i) => {
            const distance = Math.abs(i - step);
            const top = i * 92 + (i > step ? 16 : i === step ? 8 : 0);
            return (
              <div
                key={label}
                className={`${styles.card} absolute top-0 left-[104px] flex h-[84px] w-[300px] justify-between rounded-xl border border-line bg-white p-4 leading-none`}
                style={{
                  transform: `translateY(${top}px) scale(${distance ? 1 : 1.1667})`,
                  opacity: distance > 1 ? 0.5 : distance ? 0.9 : 1,
                  zIndex: distance ? 0 : 1,
                  boxShadow: `0 10px 28px rgb(20 19 24 / ${distance ? 0 : 0.07})`,
                }}
              >
                <div>
                  <dt className="text-[17px]/[23px] text-muted">{label}</dt>
                  <dd className="text-[20px]/[29px] font-medium">{value}</dd>
                </div>
                <div
                  className={`flex h-[22px] items-center gap-0.5 text-[11.7px] text-[#1c1c1c] ${badge === "top" ? "self-start rounded-[5.6px] bg-surface px-[4.7px]" : "self-end"}`}
                >
                  {change}
                  <svg aria-hidden viewBox="0 0 14 14" fill="none" className={`size-3.5 ${up ? "text-[#42ba30]" : "rotate-180 text-[#ff3236]"}`}>
                    <path d="m2 10 3.4-3.6 2.2 2.2L12 4.2M8.7 4H12v3.3" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            );
          })}
        </dl>
        <Image
          src="/solutions/shared/cursor.svg"
          alt=""
          width={56}
          height={56}
          className={`${styles.cursor} absolute top-0 left-0 z-10 max-w-none`}
          style={{ transform: `translate(${x}px, ${y}px)` }}
        />
      </ArtStage>
    </div>
  );
}
