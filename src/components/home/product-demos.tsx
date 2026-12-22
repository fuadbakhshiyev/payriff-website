"use client";

import Image from "next/image";
import { useCycle } from "@/components/ui/use-cycle";

const dir = "/home/products";

/** Figma prototype: 1.2s hold, then a 0.8s "ease in and out back" change. */
const INTERVAL = 2000;
const MORPH = "cubic-bezier(0.7, -0.4, 0.4, 1.4)";
const SLIDE = "cubic-bezier(0.32, 0.72, 0, 1)";

/** Each new layer dissolves in above the previous one, so the white behind never flashes. */
function dissolve(index: number, step: number, previous: number) {
  const active = index === step;
  return {
    opacity: active || index === previous ? 1 : 0,
    zIndex: active ? 2 : index === previous ? 1 : 0,
    transition: active ? "opacity 0.8s ease-in-out" : "none",
  };
}

/** Bottom sheets on the 375×812 screen; `top` is measured from the tallest one. */
const sheets = [
  { src: "sheet-buy", height: 657, top: 0 },
  { src: "sheet-fare", height: 412, top: 245 },
  { src: "sheet-source", height: 442, top: 215 },
  { src: "sheet-choose", height: 657, top: 0 },
];
const TICKETS = 5;

export function CityCardDemo() {
  const { ref, step, previous } = useCycle<HTMLDivElement>(6, INTERVAL);
  const open = step >= 1 && step <= 4;
  const top = open ? sheets[step - 1].top : 700;
  const entering = step === 1;

  return (
    <div
      ref={ref}
      role="img"
      aria-label="CityCard app: balance, buying a ticket and the QR ticket"
      className="absolute top-0 left-0 h-[812px] w-[375px] origin-top-left scale-[.5872]"
    >
      <Image src={`${dir}/citycard-home.webp`} alt="" fill sizes="375px" />
      <div
        className="absolute inset-0 bg-[#111]/76 backdrop-blur-[4px]"
        style={{ opacity: open ? 1 : 0, transition: `opacity 0.8s ease-in-out ${step === TICKETS ? "0.6s" : "0s"}` }}
      />
      <div className="absolute top-10 left-2 h-[732px] w-[359px] overflow-hidden rounded-b-3xl">
        <div
          className="absolute inset-x-0 top-[75px] h-[757px] overflow-hidden rounded-t-3xl bg-white will-change-transform"
          style={{
            transform: `translateY(${top}px)`,
            transition: `transform 0.8s ${entering || !open ? SLIDE : MORPH} ${step === TICKETS ? "0.6s" : "0s"}`,
          }}
        >
          {sheets.map(({ src, height }, i) => (
            <div
              key={src}
              className="absolute inset-0 bg-white"
              style={{ ...dissolve(i + 1, open ? step : 4, open ? previous : 3), ...(entering && { transition: "none" }) }}
            >
              <Image src={`${dir}/${src}.webp`} alt="" width={359} height={height} sizes="359px" className="max-w-none" />
            </div>
          ))}
        </div>
      </div>
      <div
        className="absolute inset-0"
        style={{
          opacity: step === TICKETS ? 1 : 0,
          transform: step === TICKETS || previous === TICKETS ? "none" : "translateX(24px)",
          transition: step === TICKETS || previous === TICKETS ? `opacity 0.8s ease-in-out, transform 0.8s ${SLIDE}` : "none",
        }}
      >
        <Image src={`${dir}/citycard-tickets.webp`} alt="" fill sizes="375px" />
      </div>
    </div>
  );
}

/** Rendered size of each Oneclick panel, from the 800×900 screens at 75.56%. */
const panels = [
  { width: 374.8, height: 412.6 },
  { width: 374.8, height: 536.5 },
  { width: 374.8, height: 423.1 },
  { width: 374.8, height: 519.1 },
  { width: 319.6, height: 231.2 },
];

export function OneclickDemo() {
  const { ref, step, previous } = useCycle<HTMLDivElement>(panels.length, INTERVAL);
  const { width, height } = panels[step];
  const done = step === panels.length - 1;

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Oneclick checkout: sign in, verification code, choosing a card and successful payment"
      className="absolute inset-0 flex items-center justify-center max-lg:-top-[70px] max-lg:scale-[.735]"
    >
      <div
        className="smooth-22 relative shrink-0 overflow-hidden bg-white"
        style={{ width, height, transition: `width 0.8s ${MORPH}, height 0.8s ${MORPH}` }}
      >
        {panels.map((panel, i) => (
          <div key={i} className="absolute inset-0 bg-white" style={dissolve(i, step, previous)}>
            <Image
              src={`${dir}/oneclick-${i + 1}.webp`}
              alt=""
              width={panel.width}
              height={panel.height}
              sizes="375px"
              className="absolute top-0 left-1/2 max-w-none -translate-x-1/2"
              style={{ width: panel.width, height: panel.height }}
            />
          </div>
        ))}
      </div>
      <Image
        src={`${dir}/oneclick-powered.webp`}
        alt=""
        width={159}
        height={19}
        className="absolute top-[489px] left-1/2 -translate-x-1/2 mix-blend-multiply transition-opacity duration-700"
        style={{ opacity: done ? 1 : 0 }}
      />
    </div>
  );
}
