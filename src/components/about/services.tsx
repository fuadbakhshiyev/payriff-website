"use client";

import Image from "next/image";
import { useId, useState, type CSSProperties } from "react";
import { SectionLabel, SectionTitle } from "@/components/ui/section-heading";
import { external } from "@/lib/site";
import styles from "./about.module.css";

const services = [
  {
    title: "Your Dashboard for Real-Time Revenue",
    screens: ["table", "office", "dashboard"],
    text: "Instantly monitor the financial health of your business from a single command center. Track your total revenue, view visual growth trends, and identify peak sales hours without needing to cross-reference multiple tools.",
  },
  {
    title: "Monitor Every Transaction in Real Time",
    screens: ["table-orders", "transactions", "dashboard"],
    text: "Gain real-time visibility into every digital payment as it occurs. Track and filter transactions across all processing channels, view payment statuses, inspect transaction details, and export audit logs for easy accounting and reconciliation.",
  },
  {
    title: "Issue Frictionless Refunds for Customer Returns",
    screens: ["table", "refunds", "dashboard"],
    text: "Simplify customer returns with full or partial refunds directly from the merchant dashboard with a single click. Securely return funds to the customer’s card in compliance with PCI DSS standards while automatically updating your financial ledger.",
  },
  {
    title: "Send a Link and Get Paid with Online Invoicing",
    screens: ["table", "invoicing", "dashboard"],
    text: "Collect payments instantly without web development or API integrations. Generate secure payment links from the dashboard and share them via SMS, email, WhatsApp, or social messaging. Customers can complete checkout in seconds using cards or digital wallets.",
  },
  {
    title: "Automate Recurring Payments and Grow Your Revenue",
    screens: ["table", "recurring", "dashboard"],
    text: "Streamline subscription and membership billing with automatic daily, weekly, or monthly card charges. Secure tokenization helps reduce billing churn, eliminate manual invoicing, and create more predictable recurring revenue.",
  },
];

/** Three overlapping screens, drawn at their Figma size of 180×92. Nothing clips
    them: the tilted corners and the shadows reach past that box. */
function Fan({ screens }: { screens: string[] }) {
  return (
    <span aria-hidden className={`${styles.fan} relative block w-[180px] max-lg:[zoom:0.456] lg:absolute lg:top-5 lg:left-[254px]`}>
      {screens.map((name, index) => {
        const left = index * 43.85;
        return (
          <span
            key={name}
            className={`${styles.fanCard} absolute top-0 size-[92px] overflow-hidden rounded-2xl border border-line bg-white shadow-[-6px_0_14px_-3px_rgb(0_0_0/0.18)]`}
            style={{ left, rotate: `${index === 1 ? -2 : 2}deg`, "--gather": `${-left}px` } as CSSProperties}
          >
            <Image src={`/about/services/${name}.webp`} alt="" width={184} height={184} className="size-full max-w-none" />
          </span>
        );
      })}
    </span>
  );
}

/** One row is open at a time. Rows open and close over the same time and curve,
    so the list below them glides instead of jumping. */
export function Services() {
  const [open, setOpen] = useState(0);
  const id = useId();

  return (
    <section className="mx-auto flex w-full max-w-[1320px] flex-col gap-8 px-5 lg:gap-16">
      <div className="flex flex-col gap-3 lg:gap-8">
        <SectionLabel>Services</SectionLabel>
        <SectionTitle
          lead="Empower your business with fast, secure, and complete payment solutions to"
          rest="optimize local conversion and international growth."
        />
      </div>
      <div className="[overflow-anchor:none]">
        {services.map(({ title, text, screens }, index) => {
          const isOpen = open === index;
          return (
            <div key={title} data-reveal="" data-open={isOpen} className={`group relative ${styles.service}`}>
              <div className="relative grid grid-cols-[1fr_32px] items-start gap-x-3 gap-y-2 pt-4 pb-4 lg:grid-cols-[254px_1fr_46px] lg:gap-0 lg:pt-5 lg:pb-5">
                <span className="col-span-2 text-xs/4 text-muted opacity-60 transition-[color,opacity] duration-500 group-data-[open=true]:text-ink group-data-[open=true]:opacity-100 lg:col-span-1 lg:text-base/6">
                  (00{index + 1})
                </span>
                <div className="col-start-1 row-start-2 lg:contents">
                  <Fan screens={screens} />
                  <h3 className="text-base/6 lg:col-start-2 lg:self-center lg:text-2xl/7">
                    <button
                      type="button"
                      id={`${id}-title-${index}`}
                      aria-expanded={isOpen}
                      aria-controls={`${id}-text-${index}`}
                      onClick={() => setOpen(isOpen ? -1 : index)}
                      className="block w-full cursor-pointer text-left outline-none after:absolute after:inset-0 after:z-1 focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-brand"
                    >
                      <span className={`${styles.serviceTitle} block`}>{title}</span>
                    </button>
                  </h3>
                </div>
                <span aria-hidden className="relative col-start-2 row-start-2 block size-8 rounded-full bg-surface transition-colors group-hover:bg-line lg:col-start-3 lg:row-start-1 lg:size-[46px]">
                  <span className="absolute top-1/2 left-1/2 h-0.5 w-[11px] -translate-1/2 rounded-full bg-night lg:w-4" />
                  <span className="absolute top-1/2 left-1/2 h-[11px] w-0.5 -translate-1/2 rounded-full bg-night transition-transform duration-500 group-data-[open=true]:scale-y-0 lg:h-4" />
                </span>
              </div>
              <div id={`${id}-text-${index}`} role="region" aria-labelledby={`${id}-title-${index}`} inert={!isOpen} className={styles.serviceText}>
                <div className="min-h-0 overflow-hidden">
                  <div className="pr-11 pb-4 lg:-mt-1 lg:min-h-[76px] lg:pr-[86px] lg:pb-8 lg:pl-[478px]">
                    <p className="max-w-[740px] text-xs/4 text-[#4d4f54]/60 lg:text-base/6">{text}</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="lg:-mt-4 lg:pl-[257px]">
        <a
          data-reveal=""
          href={external.docs}
          className="inline-flex h-8 items-center rounded-full bg-brand px-3 text-xs/4 text-white transition-colors hover:bg-[#43adb6] lg:h-[58px] lg:px-[30px] lg:text-lg/[21.6px] lg:font-semibold lg:tracking-[-0.04em]"
        >
          Learn more
        </a>
      </div>
    </section>
  );
}
