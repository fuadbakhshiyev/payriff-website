"use client";

import Image from "next/image";
import { useCycle } from "@/components/ui/use-cycle";

const EASE = "cubic-bezier(0.4, 0, 0.2, 1)";
/** Height of the card and top of its buttons in each stage of the Figma prototype "Payout 2". */
const stages = [
  { height: 326.1, buttons: 248.9 },
  { height: 382.5, buttons: 305.2 },
  { height: 426.6, buttons: 349.3 },
];

const show = (visible: boolean, delay = 0) => ({
  opacity: visible ? 1 : 0,
  transform: visible ? "none" : "translateY(-6px)",
  transition: `opacity 0.5s ease-out ${visible ? delay : 0}s, transform 0.6s ${EASE} ${visible ? delay : 0}s`,
});

/** The recipient confirms: choose bank, move over the two banks, then the card number appears. */
export function ConfirmPayout() {
  const { ref, step } = useCycle<HTMLDivElement>(7, 1200);
  const card = step >= 4;
  const menu = step === 2 || step === 3;
  const stage = stages[card ? 2 : step >= 1 ? 1 : 0];

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Payout confirmation: choosing a bank and entering the card number"
      className="grid h-full w-full place-items-center"
    >
      <div
        className="relative w-[300px] overflow-hidden rounded-[18.2px] border border-line bg-white"
        style={{ height: stage.height, transition: `height 0.7s ${EASE}` }}
      >
        <div className="absolute -top-px -left-px h-full w-[300px] text-[8px]/[10px]">
          <Image src="/solutions/payout/confirm-head.webp" alt="" width={296} height={184} className="absolute top-[22px] left-[2px]" />
          <span className="absolute top-[219.3px] left-[22.7px] grid size-[11.4px] place-items-center rounded-[2.3px] border border-line">
            <svg viewBox="0 0 6 4.4" fill="none" className="w-[5.7px]">
              <path d="M.4 2.2 2.2 4 5.6.4" stroke="#34363a" strokeWidth=".7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="absolute top-[220px] left-[38.6px]">I agree with provided information</span>

          <div className="absolute top-[248.9px] left-[22.7px] w-[254.5px]" style={show(step >= 1, 0.15)}>
            <span className="font-medium">Choose bank</span>
            <span className="absolute top-[14.5px] left-0 flex h-[23.6px] w-full items-center justify-between rounded-[6.8px] border border-line px-[6px]">
              Bank name
              <svg viewBox="0 0 5 3" fill="none" className="w-[5px]" style={{ rotate: menu ? "180deg" : "0deg", transition: "rotate 0.5s" }}>
                <path d="m.5.5 2 2 2-2" stroke="#34363a" strokeWidth=".7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </div>
          <div className="absolute top-[293.9px] left-[22.7px] w-[254.5px]" style={show(card, 0.2)}>
            <span className="font-medium">Card information</span>
            <span className="absolute top-[14.5px] left-0 flex h-[22.7px] w-full items-center justify-between rounded-[6.8px] border border-line pr-[4px] pl-[6px]">
              1234 5678 9012 3456
              <span className="grid h-[13.6px] w-[20.5px] place-items-center rounded-[3.4px] border border-line text-[6.5px]/none font-bold text-[#3362ab] italic">
                VISA
              </span>
            </span>
          </div>

          <div
            className="absolute top-0 left-[22.7px] w-[254.5px] font-semibold"
            style={{ transform: `translateY(${stage.buttons}px)`, transition: `transform 0.7s ${EASE}` }}
          >
            <span
              className="grid h-[25px] place-items-center rounded-[6.8px] text-white"
              style={{ backgroundColor: card ? "#4dbdc6" : "#a6dee2", transition: "background-color 0.6s ease-out" }}
            >
              Proceed
            </span>
            <span className="mt-[4.5px] grid h-[25px] place-items-center rounded-[6.8px] border border-line bg-white">Cancel</span>
          </div>

          <div
            className="absolute top-[290.4px] left-[22.7px] h-[54.7px] w-[254.5px] rounded-[6.8px] bg-white p-[4.6px] shadow-[0_4px_20px_rgb(20_19_24/0.1)]"
            style={show(menu, 0.1)}
          >
            <span
              className="absolute inset-x-[4.6px] top-[4.6px] h-[21.1px] rounded-[4.5px] bg-surface"
              style={{ transform: step >= 3 ? "translateY(24.5px)" : "none", transition: `transform 0.6s ${EASE}` }}
            />
            <span className="absolute top-[9.6px] left-[11.4px]">Bank 1</span>
            <span className="absolute top-[34.1px] left-[11.4px]">Bank 2</span>
          </div>
        </div>
      </div>
    </div>
  );
}
