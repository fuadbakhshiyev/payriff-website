import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { InView } from "@/components/ui/in-view";
import { SectionLabel, SectionTitle } from "@/components/ui/section-heading";
import styles from "./about.module.css";

const pay = (name: string) => `/about/pay/${name}.svg`;

/** Payment methods, by column: tile above and below the shared line. `box` is the mark inside its 32px slot. */
const methods: { name: string; src: string; box: string; column: number; row: 0 | 1 }[] = [
  { name: "Google Pay", src: "google", box: "8.33% 8.33% 6.12% 8.33%", column: 0, row: 0 },
  { name: "Visa", src: "visa", box: "0", column: 1, row: 0 },
  { name: "American Express", src: "amex", box: "0", column: 2, row: 0 },
  { name: "Tabby", src: "tabby", box: "30% 0 28.75% 0", column: 3, row: 0 },
  { name: "", src: "diamond", box: "0", column: 4, row: 0 },
  { name: "Oneclick", src: "oneclick", box: "8% 8.66% 6.98% 8%", column: 5, row: 0 },
  { name: "Apple Pay", src: "apple", box: "0", column: 0, row: 1 },
  { name: "Mastercard", src: "mastercard", box: "20% 0 18.28% 0", column: 1, row: 1 },
  { name: "Tamara", src: "tamara", box: "40% 0", column: 2, row: 1 },
  { name: "stc pay", src: "stc", box: "36% 0 34% 0", column: 3, row: 1 },
  { name: "Payonix", src: "payonix", box: "0 0 1.48% 0", column: 4, row: 1 },
];

/** From the second step down, along the shared line and into one tile. */
const branch = (column: number, row: 0 | 1) => {
  const x = 144 + column * 69;
  const start = "M62 152.4V250.4A24 24 0 0 0 86 274.4";
  return row === 0
    ? `${start}H${x - 20}A20 20 0 0 0 ${x} 254.4`
    : `${start}H${x - 13}A13 13 0 0 1 ${x} 287.4V288`;
};

const Chip = ({ children }: { children: ReactNode }) => (
  <span className="rounded bg-white p-2">{children}</span>
);

function PaymentFlow() {
  return (
    <div className={styles.stage}>
      <div className={styles.canvas}>
        <div className={styles.dots} />
        <svg aria-hidden viewBox="0 0 628 502" fill="none" className="absolute inset-0 size-full">
          <g stroke="#b3b8bf">
            <path d="M62 152.4V421.4" />
            {methods.map(({ src, column, row }) => {
              const x = 144 + column * 69;
              return (
                <g key={src}>
                  <path d={branch(column, row)} />
                  <path d={row === 0 ? `m${x - 3} 257.4 3-3 3 3` : `m${x - 3} 285 3 3 3-3`} strokeLinecap="round" strokeLinejoin="round" />
                </g>
              );
            })}
          </g>
          <path d="M62 84.4V118.4" stroke="#4dbdc6" />
          <g stroke="#4dbdc6" strokeWidth="1.5" strokeLinecap="round">
            {methods.map(({ src, column, row }) => (
              <path key={src} pathLength={100} d={branch(column, row)} className={styles.pulse} />
            ))}
          </g>
        </svg>

        {[
          { src: "link", top: 53.39, left: 48, tone: "bg-brand" },
          { src: "wallet", top: 121.39, left: 48, tone: "bg-[#d0d5dd]" },
          { src: "graph", top: 424.39, left: 49, tone: "bg-[#d0d5dd]" },
        ].map(({ src, top, left, tone }) => (
          <span key={src} className={`absolute rounded p-1.5 ${tone}`} style={{ top, left }}>
            <Image src={pay(src)} alt="" width={16} height={16} />
          </span>
        ))}

        <p className="absolute top-[49.39px] left-[84px]">
          <Chip>Merchant creates and shares a payment link.</Chip>
        </p>
        <p className="absolute top-[119.39px] left-[85px] flex items-center gap-2">
          Customer selects <Chip>a payment method</Chip> and proceeds to checkout.
        </p>
        <p className="absolute top-[422.39px] left-[90px] flex items-center gap-2">
          <Chip>Customer completes the payment</Chip> securely.
        </p>

        <ul>
          {methods.map(({ name, src, box, column, row }) => (
            <li
              key={src}
              className={`${styles.tile} absolute rounded-lg border border-line bg-white p-3`}
              style={{ left: 116 + column * 69, top: row === 0 ? 195.5 : 291.5 }}
            >
              <span className="relative block size-8 overflow-hidden">
                <span className="absolute block" style={{ inset: box }}>
                  <Image src={pay(src)} alt={name} fill />
                </span>
              </span>
            </li>
          ))}
        </ul>

        <div aria-hidden className={`${styles.pointer} absolute top-[318.39px] left-[401px]`}>
          <span className="absolute top-0 left-0 flex size-[44.9px] items-center justify-center">
            <Image src={pay("cursor")} alt="" width={32} height={32} className="rotate-[52.03deg]" />
          </span>
          <span className="absolute top-[19px] left-[45px] rounded-full bg-brand px-3.5 py-[5px] text-base/6 font-medium whitespace-nowrap text-white">
            Payment Options
          </span>
        </div>
      </div>
    </div>
  );
}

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
