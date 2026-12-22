"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Layer } from "@/components/ui/asset";
import { external } from "@/lib/site";

const plans = [
  {
    key: "standard",
    tab: "Standard pricing",
    title: "Standard.",
    text: "A straightforward pricing plan with a 0 AZN joining fee and clear rates for local card transactions.",
    items: ["Joining Fee - 0 AZN", "Kapital Bank card transactions - 3.5%", "On transactions with other local bank cards - 3.8%"],
  },
  {
    key: "installment",
    tab: "Installment cards",
    title: "Installment cards.",
    text: "Flexible installment options with rates based on the selected payment period.",
    items: ["2 installments - 4%", "3 installments - 5%", "6 installments - 9%", "9 installments - 12%", "12 installments - 15%", "18 installments - 20%"],
  },
  {
    key: "customized",
    tab: "Customized",
    title: "Customized.",
    text: "Customized pricing with integration support, Card Save, and payment page design.",
    items: ["Card Save Integration Support", "Support the integration process", "Payment page design", "Create a custom package for your business"],
  },
];

export function Plans() {
  const cards = useRef<(HTMLElement | null)[]>([]);
  // While a tab scrolls the page to its plan, passing the other plans must not move the highlight.
  const lockedUntil = useRef(0);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      if (performance.now() < lockedUntil.current) return;
      const middle = window.innerHeight / 2;
      let nearest = 0;
      let best = Infinity;
      cards.current.forEach((card, i) => {
        if (!card) return;
        const { top, height } = card.getBoundingClientRect();
        const distance = Math.abs(top + height / 2 - middle);
        if (distance < best) [nearest, best] = [i, distance];
      });
      setActive(nearest);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const show = (index: number) => {
    setActive(index);
    lockedUntil.current = performance.now() + 1000;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    cards.current[index]?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
  };

  return (
    <section aria-label="Plans" className="mx-auto flex w-full max-w-[1102px] flex-col gap-5 px-5 lg:gap-10">
      <div data-reveal="" className="flex justify-center text-xs/4 whitespace-nowrap text-ink lg:text-sm/4">
        {plans.map(({ key, tab }, i) => (
          <button
            key={key}
            type="button"
            aria-current={active === i || undefined}
            onClick={() => show(i)}
            className={`relative cursor-pointer rounded-full px-2.5 py-2 transition-colors duration-300 after:absolute after:-inset-y-2 after:inset-x-0 sm:px-3 lg:px-5 lg:py-3 lg:after:hidden ${active === i ? "bg-surface font-medium" : "hover:text-ink-strong"}`}
          >
            {/* The bold twin reserves the width, so switching never shifts the row. */}
            <span aria-hidden className="invisible block h-0 overflow-hidden font-medium">
              {tab}
            </span>
            {tab}
          </button>
        ))}
      </div>
      <div className="flex flex-col gap-3 lg:gap-10">
        {plans.map(({ key, title, text, items }, i) => (
          <article
            key={key}
            id={`plan-${key}`}
            ref={(node) => {
              cards.current[i] = node;
            }}
            data-reveal=""
            className="smooth-28 flex flex-col bg-surface p-1 lg:smooth-32 lg:flex-row lg:gap-6"
          >
            <div className="smooth-24 relative isolate flex h-[200px] shrink-0 flex-col justify-between overflow-hidden bg-night p-4 text-white lg:smooth-32 lg:h-[308px] lg:w-[49.3%] lg:p-10">
              <span data-dark-section="" className="absolute inset-0 -z-10 lg:hidden" />
              <Layer src="/home/docs/sun.webp" sizes="493px" className="top-0 right-0 -z-10 size-[493px] -scale-x-100" />
              <div className="flex flex-col gap-2">
                <Image src={`/pricing/${key}.svg`} alt="" width={40} height={40} className="size-8 lg:size-10" />
                <h2 className="text-2xl/8 font-semibold lg:text-[40px]/[52px]">{title}</h2>
              </div>
              <p className="text-sm/5 lg:text-lg/6">{text}</p>
            </div>
            <div className="flex grow flex-col justify-between gap-3 p-3 pt-5 lg:relative lg:p-0 lg:pt-6">
              <ul className={`flex flex-col ${items.length > 3 ? "gap-2" : "gap-3"} lg:gap-3`}>
                {items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm/5 lg:gap-2.5 lg:text-base/6">
                    <span aria-hidden className="relative size-4 shrink-0 rounded-full bg-night lg:size-[18px]">
                      <span className="absolute top-1/2 left-1/2 h-2 w-0.5 -translate-1/2 bg-white" />
                      <span className="absolute top-1/2 left-1/2 h-0.5 w-2 -translate-1/2 bg-white" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href={external.signup}
                className="flex h-8 w-[90px] items-center justify-center self-end rounded-full bg-brand text-xs/4 text-surface transition-colors hover:bg-[#43adb6] lg:absolute lg:right-6 lg:bottom-6 lg:h-12 lg:w-[120px] lg:text-sm/5 lg:font-medium"
              >
                Get started
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
