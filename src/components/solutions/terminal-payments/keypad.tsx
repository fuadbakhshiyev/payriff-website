"use client";

import type { CSSProperties } from "react";
import { Layer } from "@/components/ui/asset";
import { useCycle } from "@/components/ui/use-cycle";
import css from "./terminal.module.css";

const dir = "/solutions/terminal-payments";

/** Keys in the order of the Figma timeline; insets are from the 434px frame. */
const keys = [
  { inset: "54.79% 40.16% 27.6% 40.15%", at: 0.75 },
  { inset: "54.78% 17.82% 27.59% 61.67%", at: 0.9 },
  { inset: "54.79% 61.62% 27.62% 17.82%", at: 1.2 },
  { inset: "38.02% 41.1% 47.42% 41.12%", at: 1.05 },
  { inset: "38% 60.54% 47.41% 20.97%", at: 1.35 },
  { inset: "38.02% 20.92% 47.43% 60.59%", at: 1.65 },
  { inset: "23.92% 59.63% 63.82% 23.57%", at: 1.5 },
  { inset: "23.93% 23.5% 63.83% 59.62%", at: 1.8 },
  { inset: "23.93% 41.86% 63.79% 41.96%", at: 1.95 },
];
const at = (value: number, rest?: CSSProperties) => ({ ...rest, "--at": value }) as CSSProperties;

/** 434×434: the terminal assembles key by key and ends with the check mark. */
export function Keypad() {
  const { ref, step } = useCycle<HTMLDivElement>(7, 1000);

  return (
    <div ref={ref} data-on={step !== 6} role="img" aria-label="Kiosk keypad with a completed payment" className="relative h-full w-full">
      <Layer src={`${dir}/base.svg`} className={`${css.part} ${css.body} top-[310.4px] left-[32.2px] h-[283.7px] w-[369.6px]`} style={at(0.3)} />
      <Layer src={`${dir}/top.svg`} className={`${css.part} ${css.body} top-[75.2px] left-[32.2px] h-[283.7px] w-[369.6px]`} style={at(0.48)} />
      <Layer src={`${dir}/panel.svg`} className={`${css.part} ${css.body} top-[91.5px] left-[61.9px] h-[235.1px] w-[310.2px]`} style={at(0.66)} />
      {keys.map(({ inset, at: delay }, i) => (
        <Layer key={inset} src={`${dir}/key-${i + 1}.svg`} className={`${css.part} ${css.key}`} style={at(delay, { inset })} />
      ))}
      <Layer src={`${dir}/veil.svg`} className={`${css.part} top-[103.9px] left-[74.8px] h-[210.3px] w-[283.8px]`} style={at(2.6)} />
      <Layer src={`${dir}/check.svg`} className={`${css.part} ${css.check} top-[143.3px] left-[151.2px] size-[131.5px]`} style={at(3)} />
    </div>
  );
}
