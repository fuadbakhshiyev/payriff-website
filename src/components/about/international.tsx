import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { InView } from "@/components/ui/in-view";
import { SectionLabel, SectionTitle } from "@/components/ui/section-heading";
import styles from "./about.module.css";
import { PaymentFlow } from "./payment-flow";

const flag = (name: string) => <Image src={`/about/flag-${name}`} alt="" width={20} height={20} className="size-5 rounded-full" />;

/** Pill centres on the 628×502 map. */
const countries: { name: string; x: number; y: number; flag: ReactNode }[] = [
  { name: "Azerbaijan", x: 266, y: 52.5, flag: flag("az.svg") },
  {
    name: "Saudi Arabia",
    x: 121,
    y: 319.5,
    flag: (
      <span className="relative block size-5 overflow-hidden rounded-full bg-[#005430]">
        <span className="absolute inset-[6.25%_-21.85%_0.01%_-18.75%]">
          <Image src="/about/flag-sa.svg" alt="" fill />
        </span>
      </span>
    ),
  },
  { name: "Qatar", x: 261.9, y: 317.5, flag: flag("qa.svg") },
  { name: "UAE", x: 289.15, y: 362.5, flag: flag("ae.svg") },
  { name: "Oman", x: 356, y: 416, flag: flag("om.webp") },
  { name: "Pakistan", x: 554.5, y: 257.5, flag: flag("pk.svg") },
];

function CountryMap() {
  return (
    <InView className={styles.stage}>
      <div className={styles.canvas}>
        <Image src="/about/map-base.svg" alt="" fill unoptimized />
        <div className="enter absolute inset-0" style={{ "--dur": "1.4s" } as CSSProperties}>
          <Image src="/about/map-active.svg" alt="" fill unoptimized />
        </div>
        <ul>
          {countries.map(({ name, x, y, flag: icon }, index) => (
            <li key={name} className="absolute -translate-1/2" style={{ left: x, top: y }}>
              <span
                className="enter block"
                style={{ "--from-y": "10px", "--from-s": 0.85, "--delay": `${0.5 + index * 0.12}s` } as CSSProperties}
              >
                <span
                  className={`${styles.pill} flex items-center gap-2 rounded-md border border-line bg-white p-2 text-sm/5 whitespace-nowrap`}
                  style={{ "--phase": `${index * -1.1}s` } as CSSProperties}
                >
                  {icon}
                  {name}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </InView>
  );
}

const cards = [
  {
    title: "One integration. All payment methods.",
    text: "Choose your preferred payment method and complete the payment securely.",
    art: <PaymentFlow />,
  },
  {
    title: "Borderless business. Global reach.",
    text: "Expand internationally with localized digital payments across Azerbaijan, Pakistan, the UAE, and Saudi Arabia",
    art: <CountryMap />,
  },
];

export function International() {
  return (
    <section className="mx-auto flex w-full max-w-[1320px] flex-col gap-8 px-5 lg:gap-12">
      <div className="flex flex-col gap-3 lg:gap-8">
        <SectionLabel>International payment solutions</SectionLabel>
        <SectionTitle
          lead="Drive domestic sales and unlock"
          rest="new international revenue opportunities with Payriff, helping your business grow across borders."
        />
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {cards.map(({ title, text, art }) => (
          <article key={title} data-reveal="" className="group">
            {art}
            <h3 className="mt-4 text-base/6 font-medium lg:mt-6 lg:text-[28px]/9">{title}</h3>
            <p className="mt-1 text-sm/5 text-muted lg:mt-2 lg:text-2xl/7">{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
