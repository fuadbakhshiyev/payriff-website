"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { useCycle } from "@/components/ui/use-cycle";
import styles from "./about.module.css";

const pay = (name: string) => `/about/pay/${name}.svg`;

/** Payment methods, by column: tile above and below the shared line. `box` is the mark inside its 32px slot. */
const methods: { name: string; src: string; box: string; column: number; row: 0 | 1 }[] = [
  { name: "Google Pay", src: "google", box: "8.33% 8.33% 6.12% 8.33%", column: 0, row: 0 },
  { name: "Visa", src: "visa", box: "0", column: 1, row: 0 },
  { name: "American Express", src: "amex", box: "0", column: 2, row: 0 },
  { name: "Tabby", src: "tabby", box: "30% 0 28.75% 0", column: 3, row: 0 },
  { name: "", src: "diamond", box: "0", column: 4, row: 0 },
  { name: "Oneclick", src: "oneclick", box: "8% 8.66% 6.98% 8%", column: 5, row: 0 },
  { name: "Apple Pay", src: "apple", box: "0", column: 0, row: 1 },
  { name: "Mastercard", src: "mastercard", box: "20% 0 18.28% 0", column: 1, row: 1 },
  { name: "Tamara", src: "tamara", box: "40% 0", column: 2, row: 1 },
  { name: "stc pay", src: "stc", box: "36% 0 34% 0", column: 3, row: 1 },
  { name: "Payonix", src: "payonix", box: "0 0 1.48% 0", column: 4, row: 1 },
];

/** From the second step down, along the shared line and into one tile. */
const branch = (column: number, row: 0 | 1) => {
  const x = 144 + column * 69;
  const start = "M62 152.4V250.4A24 24 0 0 0 86 274.4";
  return row === 0
    ? `${start}H${x - 20}A20 20 0 0 0 ${x} 254.4`
    : `${start}H${x - 13}A13 13 0 0 1 ${x} 287.4V288`;
};

/** The method chosen on each round. Oneclick is left out: the cursor's label would not fit beside it. */
const chosen = ["visa", "apple", "tabby", "mastercard", "google", "payonix"].map(
  (src) => methods.find((method) => method.src === src)!,
);
/** link → method → chosen → paid → everything fades back */
const phases = 5;

const Chip = ({ children }: { children: ReactNode }) => (
  <span className="rounded bg-white p-2">{children}</span>
);

export function PaymentFlow() {
  const { ref, step } = useCycle<HTMLDivElement>(phases * chosen.length, 1400);
  const phase = step % phases;
  const method = chosen[Math.floor(step / phases)];
  const running = phase < 4;
  const picked = phase === 2 || phase === 3;
  const pointing = phase > 0 && running;

  return (
    <div ref={ref} className={styles.stage}>
      <div className={styles.canvas}>
        <div className={styles.dots} />
        <svg aria-hidden viewBox="0 0 628 502" fill="none" className="absolute inset-0 size-full">
          <g stroke="#b3b8bf">
            <path d="M62 152.4V421.4" />
            {methods.map(({ src, column, row }) => {
              const x = 144 + column * 69;
              return (
                <g key={src}>
                  <path d={branch(column, row)} />
                  <path d={row === 0 ? `m${x - 3} 257.4 3-3 3 3` : `m${x - 3} 285 3 3 3-3`} strokeLinecap="round" strokeLinejoin="round" />
                </g>
              );
            })}
          </g>
          <g stroke="#4dbdc6" strokeWidth="1.5">
            <path pathLength={1} d="M62 84.4V118.4" className={styles.trace} data-on={running || undefined} />
            {chosen.map(({ src, column, row }) => (
              <path
                key={src}
                pathLength={1}
                d={branch(column, row)}
                className={styles.trace}
                data-on={(src === method.src && pointing) || undefined}
              />
            ))}
            <path pathLength={1} d="M62 152.4V421.4" className={styles.trace} data-on={phase === 3 || undefined} />
          </g>
        </svg>

        {[
          { src: "link", top: 53.39, left: 48, on: true },
          { src: "wallet", top: 121.39, left: 48, on: pointing },
          { src: "graph", top: 424.39, left: 49, on: phase === 3 },
        ].map(({ src, top, left, on }) => (
          <span key={src} className={`${styles.step} absolute rounded p-1.5`} data-on={on || undefined} style={{ top, left }}>
            <Image src={pay(src)} alt="" width={16} height={16} />
          </span>
        ))}

        <p className="absolute top-[49.39px] left-[84px]">
          <Chip>Merchant creates and shares a payment link.</Chip>
        </p>
        <p className="absolute top-[119.39px] left-[85px] flex items-center gap-2">
          Customer selects <Chip>a payment method</Chip> and proceeds to checkout.
        </p>
        <p className="absolute top-[422.39px] left-[90px] flex items-center gap-2">
          <Chip>Customer completes the payment</Chip> securely.
        </p>

        <ul>
          {methods.map(({ name, src, box, column, row }) => (
            <li
              key={src}
              data-state={picked ? (src === method.src ? "chosen" : "other") : undefined}
              className={`${styles.tile} absolute rounded-lg border border-line bg-white p-3`}
              style={{ left: 116 + column * 69, top: row === 0 ? 195.5 : 291.5 }}
            >
              <span className="relative block size-8 overflow-hidden">
                <span className="absolute block" style={{ inset: box }}>
                  <Image src={pay(src)} alt={name} fill />
                </span>
              </span>
            </li>
          ))}
        </ul>

        <div aria-hidden className={`${styles.pointer} absolute top-0 left-0`}
          data-press={phase === 2 || undefined}
          style={{
            translate: pointing
              ? `${143 + method.column * 69}px ${method.row === 0 ? 226 : 322}px`
              : "401px 318.39px",
          }}
        >
          <span className="absolute top-0 left-0 flex size-[44.9px] items-center justify-center">
            <Image src={pay("cursor")} alt="" width={32} height={32} className="rotate-[52.03deg]" />
          </span>
          <span className="absolute top-[19px] left-[45px] rounded-full bg-brand px-3.5 py-[5px] text-base/6 font-medium whitespace-nowrap text-white">
            Payment Options
          </span>
        </div>
      </div>
    </div>
  );
}
