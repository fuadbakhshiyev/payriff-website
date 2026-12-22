"use client";

import Image from "next/image";
import { useCycle } from "@/components/ui/use-cycle";
import { poppins } from "../poppins";

const fields = [
  { label: "From merchant", value: "Payriff merchant" },
  { label: "Card number", value: "1234-1234-1234-1234" },
  { label: "Full name", value: "Payriff User" },
  { label: "FIN code", value: "1XX23X4" },
  { label: "Amount", value: "2500 AZN" },
];
const DONE = 6;
const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";

/** Figma prototype "New payout": the five fields fill in turn, then the card becomes the success message. */
export function NewPayout() {
  const { ref, step } = useCycle<HTMLDivElement>(9, 950);
  const done = step >= DONE;
  const ready = step >= fields.length;

  return (
    <div
      ref={ref}
      role="img"
      aria-label="New payout form filling in, followed by a success message"
      className={`${poppins.className} grid h-full w-full place-items-center`}
    >
      <div
        className="relative w-[260px] overflow-hidden rounded-[20px] bg-white"
        style={{ height: done ? 200 : 340.4, transition: `height 0.9s ${EASE}` }}
      >
        <div
          className="absolute inset-x-0 top-0 h-[340.4px]"
          style={{ opacity: done ? 0 : 1, transition: `opacity 0.4s ease-out ${done ? "0s" : "0.3s"}` }}
        >
          <p className="absolute top-[16.3px] left-[16.3px] text-[13.6px]/5 font-medium text-ink-strong">New payout</p>
          {fields.map(({ label, value }, i) => {
            const filled = step > i;
            return (
              <div
                key={label}
                className="absolute left-[16.3px] h-[38px] w-[227.4px] rounded-[8.1px] border border-line bg-surface"
                style={{ top: 52.6 + i * 46.15 }}
              >
                <span
                  className="absolute top-[12.5px] left-[9.9px] origin-top-left text-[10px]/[11px] text-muted"
                  style={{ transform: filled ? "translateY(-7px) scale(0.8)" : "none", transition: `transform 0.6s ${EASE}` }}
                >
                  {label}
                </span>
                <span
                  className="absolute top-[16.5px] left-[9.9px] text-[9.5px]/[14px] text-ink-strong"
                  style={{
                    opacity: filled ? 1 : 0,
                    transform: filled ? "none" : "translateY(4px)",
                    transition: `opacity 0.5s ease-out, transform 0.6s ${EASE}`,
                  }}
                >
                  {value}
                </span>
                {i === 0 && (
                  <svg viewBox="0 0 8 4" fill="none" className="absolute top-[16.5px] right-[11.5px] h-1 w-2">
                    <path d="M.5.4 4 3.6 7.5.4" stroke="#75828c" strokeWidth=".8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
                {i === 1 && (
                  <Image src="/solutions/payout/mastercard.webp" alt="" width={17} height={13} className="absolute top-[11.5px] right-[10px]" />
                )}
              </div>
            );
          })}
          <span className="absolute top-[291.5px] left-[16.3px] grid h-[32.6px] w-[110.3px] place-items-center rounded-[8.1px] border border-line text-[10px]/3 font-medium">
            Close
          </span>
          <span
            className="absolute top-[291.5px] left-[133.4px] grid h-[32.6px] w-[110.3px] place-items-center rounded-[8.1px] text-[10px]/3 font-medium text-surface"
            style={{ backgroundColor: ready ? "#4dbdc6" : "#a6dee2", transition: "background-color 0.6s ease-out" }}
          >
            Transfer
          </span>
        </div>
        <div
          className="absolute inset-x-0 top-0 h-[200px]"
          style={{ opacity: done ? 1 : 0, transition: `opacity 0.5s ease-out ${done ? "0.3s" : "0s"}` }}
        >
          <svg
            viewBox="0 0 40 40"
            fill="none"
            className="absolute top-[24.3px] left-[110.3px] size-[39.4px]"
            style={{ transform: done ? "none" : "scale(0.6)", transition: `transform 0.8s ${EASE} 0.3s` }}
          >
            <circle cx="20" cy="20" r="20" fill="#65c366" />
            <path d="m15 19.8 3.6 3.4 6.4-6.6" stroke="#f6f7f8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <p className="absolute inset-x-0 top-[78.5px] text-center text-[11.1px]/[15px] font-semibold">Successfully!</p>
          <p className="absolute top-[99.7px] left-[43px] w-[174px] text-center text-[10px]/3 text-muted">
            The new payout request has been successfully created.
          </p>
          <span className="absolute top-[148.4px] left-[24.3px] grid h-[29.6px] w-[102.6px] place-items-center rounded-[7.4px] border border-line text-[9.9px]/[15px] font-medium text-ink-strong">
            Close
          </span>
          <span className="absolute top-[148.4px] left-[133.1px] grid h-[29.6px] w-[102.6px] place-items-center rounded-[7.4px] bg-brand text-[9.9px]/[15px] font-medium text-surface">
            New payout
          </span>
        </div>
      </div>
    </div>
  );
}
