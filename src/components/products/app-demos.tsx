"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useCycle } from "@/components/ui/use-cycle";
import css from "./products.module.css";

/** Figma prototype values; `bars` are heights on the 105px chart. */
const reports = [
  { tab: "Revenue", total: "78,257", cents: ".32 ₼", change: "+20.1%", color: "#8072ff", bars: [56, 86, 64, 105, 44, 72] },
  { tab: "Refunded", total: "12,257", cents: ".32 ₼", change: "-10.1%", color: "#005687", bars: [41, 64, 91, 64, 77, 105] },
  { tab: "Paid", total: "16,324", cents: ".20 ₼", change: "+5%", color: "#005687", bars: [105, 55, 72, 49, 78, 49] },
  { tab: "Declined", total: "24,232", cents: ".02 ₼", change: "-1.1%", color: "#005687", bars: [64, 105, 83, 49, 64, 33] },
];
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
const EASE = "duration-500 ease-in-out";

export function RevenueDemo() {
  const { ref, step } = useCycle<HTMLDivElement>(reports.length, 3400);
  const [chosen, setChosen] = useState<number | null>(null);
  const active = chosen ?? step;
  const { total, cents, change, color, bars } = reports[active];

  return (
    <div ref={ref} className="smooth-32 h-[305px] w-[375px] bg-white p-5">
      <div className="relative grid h-11 grid-cols-4 rounded-2xl bg-surface p-1 text-xs/4 font-medium">
        <span
          aria-hidden
          className={`absolute inset-y-1 left-1 w-[calc(25%-2px)] rounded-xl bg-white transition-transform ${EASE}`}
          style={{ transform: `translateX(${active * 100}%)` }}
        />
        {reports.map(({ tab }, i) => (
          <button
            key={tab}
            type="button"
            aria-pressed={i === active}
            onClick={() => setChosen(i)}
            className={`relative cursor-pointer rounded-xl transition-colors duration-500 ${i === active ? "" : "text-muted hover:text-ink"}`}
          >
            {tab}
          </button>
        ))}
      </div>
      <p className="mt-3 text-2xl/8 font-semibold tracking-[-.02em] text-ink-strong">
        {total}
        <span className="text-base font-normal text-muted">{cents}</span>
      </p>
      <p className="mt-1 text-sm/5 text-[#0ab510]">{change} from last month</p>
      <div className="relative mt-6 h-[129px]" aria-hidden>
        {["100k", "50k", "25k", "0"].map((mark, i) => (
          <span key={mark} className="absolute inset-x-0 text-[10px]/[10px] text-[#71717a]" style={{ top: i * 31.67 }}>
            {mark}
            <span className="absolute inset-x-0 top-[9px] h-px bg-[#e4e4e7]/50" />
          </span>
        ))}
        <div className="absolute inset-y-0 right-0 left-[35px] grid grid-cols-6 gap-4">
          {bars.map((height, i) => (
            <span key={months[i]} className="flex flex-col justify-end">
              <span className={`rounded-t-md transition-all ${EASE}`} style={{ height, background: color }} />
              <span className="mt-2 text-center text-xs/4 text-[#71717a]">{months[i]}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

const invoice = [
  ["Full name:", "Payriff User"],
  ["Instalment period:", "0"],
  ["Amount:", "1 AZN"],
  ["Expire date:", "25.06.25, 13:38"],
];

export function InvoiceDemo() {
  return (
    <div role="img" aria-label="Payriff invoice with a QR code and payment details" className="smooth-22 h-[392px] w-[280px] bg-white p-[23px]">
      <span className="relative block size-[234px] overflow-hidden rounded-[14px] border border-line">
        <Image src="/mobile-app/qr.webp" alt="" width={412} height={412} sizes="206px" className="absolute top-[13px] left-[13px] size-[206px]" />
        <span className={`absolute inset-0 ${css.scan}`}>
          <span className="absolute inset-x-0 top-1/2 h-20 -translate-y-1/2 bg-linear-to-b from-white/0 via-brand/45 to-white/0" />
        </span>
        <span className="absolute top-1/2 left-1/2 flex size-[46px] -translate-1/2 items-center justify-center rounded-[9.3px] bg-white">
          <Image src="/mobile-app/payriff.svg" alt="" width={23} height={20} />
        </span>
      </span>
      <div className="mt-6 flex flex-col gap-[5px] text-[11.6px]/[17px]">
        {invoice.map(([label, value]) => (
          <p key={label} className="flex justify-between text-muted">
            {label} <span className="font-medium text-ink">{value}</span>
          </p>
        ))}
      </div>
    </div>
  );
}

const fields = [
  { label: "From merchant", value: "Payriff Merchant", end: "chevron" },
  { label: "To bank", value: "Bank name", end: "chevron" },
  { label: "Card Number", value: "1111-2222-3333-4444", end: "card" },
  { label: "Full name", value: "Payriff User" },
  { label: "Fin Code", value: "123yy56" },
  { label: "Amount", value: "257 ₼" },
];

/** Figma prototype: a field fills every 0.7s, the button wakes up, then the form starts over. */
export function PayoutDemo() {
  const { ref, step } = useCycle<HTMLDivElement>(12, 700);
  const ready = step >= 6;
  const pressed = step === 8;
  return (
    <div ref={ref} role="img" aria-label="Payout form being filled in: merchant, bank, card number, name, FIN code and amount" className="smooth-20 h-[383px] w-[269px] bg-white p-5">
      <div className="flex flex-col gap-[8.6px]">
        {fields.map(({ label, value, end }, i) => {
          const filled = step > i;
          return (
            <div key={label} className="relative h-10 rounded-lg bg-surface">
              <span
                className={`absolute top-3 left-[11.5px] origin-top-left text-xs/4 text-muted transition ${EASE} ${filled ? "-translate-y-1.5 scale-75" : ""}`}
              >
                {label}
              </span>
              <span className={`absolute top-[19px] left-[11.5px] text-[10px]/[14px] transition ${EASE} ${filled ? "" : "translate-y-1 opacity-0"}`}>{value}</span>
              {end === "chevron" && <Image src="/shared/chevron.svg" alt="" width={14} height={14} className="absolute top-[13px] right-3 rotate-180 opacity-60 invert" />}
              {end === "card" && <Image src="/oneclick/mastercard.svg" alt="" width={36} height={24} className="absolute top-2 right-0.5" />}
            </div>
          );
        })}
      </div>
      <span
        className={`mt-5 flex h-10 items-center justify-center rounded-full bg-[#121212] text-xs text-white transition ${EASE} ${ready ? "" : "opacity-50"} ${pressed ? "scale-95" : ""}`}
      >
        Transfer
      </span>
    </div>
  );
}

/** Counts up once while the phones rise. */
export function Counter({ to, className }: { to: number; className: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const start = performance.now() + 500;
    const tick = (now: number) => {
      const progress = Math.min(Math.max((now - start) / 2000, 0), 1);
      node.textContent = `${Math.round(to * (1 - (1 - progress) ** 4))}+`;
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      node.textContent = `${to}+`;
    };
  }, [to]);
  return (
    <p ref={ref} className={className}>
      {`${to}+`}
    </p>
  );
}
