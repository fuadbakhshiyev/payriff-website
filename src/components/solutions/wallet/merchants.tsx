"use client";

import { useCycle } from "@/components/ui/use-cycle";
import { Cursor } from "../cursor";
import { poppins } from "../poppins";

const EASE = "cubic-bezier(0.45, 0.05, 0.25, 1)";
const merchants = [1, 2, 3, 4];
/** Where the "Transfer money between merchants" pill rests in each Figma prototype frame. */
const pill = [
  { x: 53.3, y: 108.7 },
  { x: 152.6, y: 179.7 },
  { x: 166.6, y: 288.3 },
  { x: 170.7, y: 389.3 },
];

function Icon({ children }: { children: React.ReactNode }) {
  return <span className="grid size-9 place-items-center rounded-full bg-surface">{children}</span>;
}

/** The pointer walks down the merchants; the one it reaches grows and the others step back. */
export function Merchants() {
  const { ref, step } = useCycle<HTMLDivElement>(4, 2000);

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Money moving between four Payriff merchants"
      className={`${poppins.className} relative h-full w-full`}
    >
      {merchants.map((n, i) => {
        const active = i === step;
        const distance = Math.abs(i - step);
        return (
          <div
            key={n}
            className="absolute top-0 left-[46.3px] flex w-[350px] origin-top flex-col justify-between rounded-[14px] bg-white px-4 pt-[15.3px] pb-[15.4px]"
            style={{
              height: active ? 116 : 105,
              opacity: active ? 1 : distance === 1 ? 0.9 : 0.5,
              transform: `translateY(${i * 97 + (i > step ? 26 : 0)}px) scale(${active ? 1 : 0.857})`,
              boxShadow: active ? "0 0 14.4px #eceef0" : "0 0 0 1px #eceef0",
              transition: `transform 0.9s ${EASE}, height 0.9s ${EASE}, opacity 0.9s ease-in-out, box-shadow 0.9s ease-in-out`,
            }}
          >
            <div className="flex items-center justify-between">
              <span className="text-[19px]/[29px] font-medium text-ink-strong">Payriff Merchant {n}</span>
              <span className="text-[10px]/[15px] text-muted">ES1090036</span>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs/[18px] text-muted">Sales income</p>
                <p className="mt-[3px] text-[19px]/[29px] font-semibold text-ink-strong">
                  523,649<span className="text-sm text-muted">.00 AZN</span>
                </p>
              </div>
              <div className="flex gap-[9.6px]">
                <Icon>
                  <svg viewBox="0 0 14 10" fill="none" className="w-3.5">
                    <path d="M1 2.5h12M10.8.6 13 2.5l-2.2 1.9M13 7.8H1m2.2-1.9L1 7.8l2.2 1.7" stroke="#4dbdc6" strokeWidth=".9" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Icon>
                <Icon>
                  <svg viewBox="0 0 7 10" className="w-[6.6px]">
                    <path d="M3.5 0 7 4.6H4.1V10H2.9V4.6H0z" fill="#eb5757" />
                  </svg>
                </Icon>
              </div>
            </div>
          </div>
        );
      })}
      <div
        className="absolute top-0 left-0 h-[56px] w-[242px]"
        style={{ transform: `translate(${pill[step].x}px, ${pill[step].y}px)`, transition: `transform 1.1s ${EASE}` }}
      >
        <span className="grid h-[29.3px] place-items-center rounded-full bg-brand font-sans text-[13.3px]/4 whitespace-nowrap text-white">
          Transfer money between merchants
        </span>
        <span className="absolute top-[24px] -left-[18px]" style={{ opacity: step === 0 ? 1 : 0, transition: "opacity 0.5s ease-in-out" }}>
          <Cursor className="size-[26.5px] -scale-x-100 rotate-[-61.65deg]!" />
        </span>
        <span className="absolute top-[24px] left-[233px]" style={{ opacity: step === 0 ? 0 : 1, transition: "opacity 0.5s ease-in-out" }}>
          <Cursor className="size-[26.5px]" />
        </span>
      </div>
    </div>
  );
}
