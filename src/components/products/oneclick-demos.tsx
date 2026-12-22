"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { useCycle } from "@/components/ui/use-cycle";
import css from "./products.module.css";

/** The "1 click" wordmark: a teardrop with a 1 in it. */
function Click({ size, inverted = false }: { size: number; inverted?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-[.18em] font-semibold ${inverted ? "text-white" : "text-[#2983f2]"}`} style={{ fontSize: size, lineHeight: 1.2 }}>
      <span
        className={`flex size-[1.7em] items-center justify-center rounded-full rounded-bl-none text-[.6em]/none font-normal ${inverted ? "bg-white text-[#2983f2]" : "bg-[#2983f2] text-white"}`}
      >
        1
      </span>
      click
    </span>
  );
}

function SaveCard({ animated = false }: { animated?: boolean }) {
  return (
    <>
      <div className="flex h-[18px] items-center gap-[7px] text-[12.3px] text-[#4d4f54]">
        <span className="flex size-[17.5px] items-center justify-center rounded-[3.5px] border border-line">
          <svg viewBox="0 0 9 7" className={`w-[8.7px] ${animated ? css.tick : ""}`} fill="none" aria-hidden>
            <path d="m.7 3.6 2.3 2.3L8.3.7" stroke="#1f2024" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        Save card for <Click size={14.6} />
      </div>
      <p className="mt-2.5 text-[10.5px]/[14px] tracking-[.02em] whitespace-nowrap">Save your card for faster and more secure payments with 1Click.</p>
    </>
  );
}

export function BindingDemo() {
  return (
    <div role="img" aria-label="Checkout form: save the card for 1click by confirming a phone number" className="smooth-20 h-[126px] w-[380px] border border-line bg-white p-[13px]">
      <SaveCard animated />
      <div className="mt-3.5 flex h-[42px] items-center gap-[7px] rounded-[10.5px] border border-[#dfe5ea] px-[5px]">
        <span className="flex h-8 items-center gap-0.5 rounded-[7px] bg-surface px-[7px] text-[12.2px]">
          <Image src="/oneclick/flag-az.svg" alt="" width={18} height={18} />
          +994
        </span>
        <span className="flex-1">
          <span className="block text-[10.5px]/[12px] font-medium text-[#595a60]">Phone number</span>
          <span className="block text-[12.2px]/[18px] whitespace-pre">
            {[..."12 345 67 89"].map((digit, i) => (
              <span key={i} className={`inline-block ${css.digit}`} style={{ "--i": i } as CSSProperties}>
                {digit}
              </span>
            ))}
          </span>
        </span>
        <span className={`flex h-7 items-center rounded-lg bg-[#2983f2] px-[7px] text-[10.5px] text-white ${css.press}`}>Send OTP</span>
      </div>
    </div>
  );
}

/** Filled boxes on every beat; the first one is the state drawn in Figma. */
const FILLED = [3, 4, 5, 6, 6, 6, 0, 1, 2];

export function OtpDemo() {
  const { ref, step } = useCycle<HTMLDivElement>(FILLED.length, 750);
  const filled = FILLED[step];
  const ready = filled === 6;
  return (
    <div ref={ref} role="img" aria-label="Verification code sent by SMS is entered to confirm the card" className="smooth-24 flex h-[332px] w-[380px] flex-col items-center bg-white px-5 pt-7 text-center">
      <div className="w-full text-left">
        <SaveCard />
      </div>
      <span className="mt-4 flex h-9 items-center rounded-lg rounded-bl-none bg-[#2983f2] px-2.5">
        <Click size={17.6} inverted />
      </span>
      <p className="mt-4 text-[17.6px]/[21px] font-medium">Verification Code</p>
      <p className="mt-[7px] text-[10.6px]/[15px] text-[#4d4f54]">
        Enter the 6-digit code sent to <span className="ml-1 font-medium text-ink">+994551234567</span>
      </p>
      <div className="mt-2.5 flex gap-[7px]">
        {Array.from({ length: 6 }, (_, i) => (
          <span
            key={i}
            className={`flex size-[31.7px] items-center justify-center rounded-[7px] border text-sm font-medium transition-colors duration-500 ${i < filled ? "border-[#2b7bf6] bg-[#e8f4fd]/50" : "border-line bg-white"}`}
          >
            <span className={`transition duration-500 ${i < filled ? "" : "scale-50 opacity-0"}`}>2</span>
          </span>
        ))}
      </div>
      <p className="mt-2.5 text-[10.6px]/[15px]">
        Didn’t receive the code? <span className="text-[#2b7bf6]">Resend code</span>
      </p>
      <span className={`mt-4 flex h-[42px] w-[282px] items-center justify-center rounded-xl bg-[#2983f2] text-[13.3px] font-semibold text-white transition-opacity duration-700 ${ready ? "" : "opacity-25"}`}>
        Verify
      </span>
    </div>
  );
}

const cards = [
  { art: "visa", number: "****7388" },
  { art: "mastercard", number: "****8778" },
  { art: "visa", number: "****1234" },
];
/** The pointer rests on the last card in Figma, then visits the others. */
const ORDER = [2, 0, 1];

export function ChooseCardDemo() {
  const { ref, step } = useCycle<HTMLDivElement>(ORDER.length, 2200);
  const active = ORDER[step];
  return (
    <div ref={ref} role="img" aria-label="Choosing one of three saved cards and paying with 1click" className="smooth-20 relative -top-[19px] h-[249px] w-[300px] bg-white px-[18px] pt-5">
      <p className="text-[15px]/5 font-medium">Choose card</p>
      <div className="mt-2 flex flex-col gap-2">
        {cards.map(({ art, number }, i) => (
          <div
            key={number}
            className={`flex h-14 items-center gap-2 rounded-xl border px-2.5 transition-colors duration-700 ${i === active ? "border-[#2983f2]/40 bg-[#e8f4fd]/70" : "border-line/60 bg-surface"}`}
          >
            <Image src={`/oneclick/${art}.svg`} alt="" width={36} height={24} />
            <span className="flex-1 text-[15px]">{number}</span>
            <span className="mr-2 flex flex-col gap-[3px]">
              {[0, 1, 2].map((dot) => (
                <span key={dot} className="size-[3.5px] rounded-full bg-ink-strong" />
              ))}
            </span>
          </div>
        ))}
      </div>
      <div
        className="absolute top-[102px] left-[142px] transition-transform duration-1000 ease-[cubic-bezier(.45,.05,.2,1)]"
        style={{ transform: `translateY(${active * 64}px)` }}
      >
        <span className="flex h-[38px] w-[160px] items-center justify-center gap-2 rounded-full bg-[#2983f2] text-[16px] font-medium text-white">
          Pay with <Click size={17.3} inverted />
        </span>
        <Image src="/oneclick/cursor.svg" alt="" width={45} height={45} className="absolute top-[29px] left-[138px]" />
      </div>
    </div>
  );
}
