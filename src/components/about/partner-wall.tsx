"use client";

import Image from "next/image";
import { useState, type CSSProperties, type ReactNode } from "react";
import { Layer } from "@/components/ui/asset";
import styles from "./about.module.css";

const logo = (name: string, width: number, height: number) => (
  <Image src={`/about/partners/${name}`} alt="" width={width} height={height} style={{ width, height }} />
);

type Partner = {
  name: string;
  tagline: string;
  industry: string;
  about: string;
  gradient: [string, string];
  dark?: boolean;
  logo: ReactNode;
};

const partners: Partner[] = [
  {
    name: "Apple Pay",
    tagline: "Enabling effortless digital transactions",
    industry: "Fintech & Digital Payments",
    about: "Apple’s wallet for contactless payments in stores, in apps and on the web.",
    gradient: ["#000", "#2a2a2a"],
    logo: logo("apple-pay.svg", 97.43, 40),
  },
  {
    name: "Google Pay",
    tagline: "Making payments simpler and faster",
    industry: "Fintech & Digital Payments",
    about: "Google’s wallet for fast, secure payments on Android devices and online.",
    gradient: ["#1a73e8", "#1150a8"],
    logo: (
      <span className="relative block h-10 w-[102px]">
        <Image src="/about/partners/gpay-g.svg" alt="" width={32.69} height={33.39} className="absolute top-0 left-0 h-[33.39px] w-[32.69px]" />
        <Image src="/about/partners/gpay-pay.svg" alt="" width={58.11} height={37.88} className="absolute top-[2.12px] left-[43.83px] h-[37.88px] w-[58.11px]" />
      </span>
    ),
  },
  {
    name: "Huawei",
    // Figma leaves this line empty; written to match the others
    tagline: "Enabling seamless mobile payments",
    industry: "Technology & Electronics",
    about: "Global technology company building devices, networks and cloud services.",
    gradient: ["#cf0a2c", "#9e0720"],
    logo: logo("huawei.svg", 55.07, 56),
  },
  {
    name: "CityCard",
    tagline: "Supporting smarter urban payments",
    industry: "Transportation & Mobility",
    about: "Card-based payments for public transport and city services.",
    gradient: ["#0263cc", "#013f8a"],
    logo: logo("citycard.svg", 162.5, 40),
  },
  {
    name: "MPay",
    tagline: "Powering everyday digital payments",
    industry: "Fintech & Digital Payments",
    about: "Mobile wallet for everyday payments, transfers and bills in Azerbaijan.",
    gradient: ["#4193cf", "#1f5f94"],
    logo: logo("mpay.svg", 101.19, 40),
  },
  {
    name: "PASHA Insurance",
    tagline: "Simplifying insurance payments",
    industry: "Insurance",
    about: "One of Azerbaijan’s leading insurance companies, part of PASHA Holding.",
    gradient: ["#007b5f", "#005443"],
    logo: (
      <span className="relative block h-[72px] w-[168px]">
        <Layer src="/about/partners/pasha-mark.svg" className="inset-[22.22%_62.36%_22.22%_13.87%]" />
        <Layer src="/about/partners/pasha-text.svg" className="inset-[30.13%_27.47%_53.49%_40.96%]" />
        <Layer src="/about/partners/pasha-insurance.svg" className="inset-[53.76%_13.87%_30.07%_40.96%]" />
      </span>
    ),
  },
  {
    name: "PMD Hotel",
    tagline: "Enhancing hospitality payment experiences",
    industry: "Hospitality & Tourism",
    about: "Hotel welcoming business and leisure guests.",
    gradient: ["#0073cf", "#0a4f8f"],
    logo: logo("pmd.svg", 39.98, 56),
  },
  {
    name: "Absheron Hotel Group",
    tagline: "Supporting seamless hotel payments",
    industry: "Hospitality & Tourism",
    about: "A portfolio of hotels and resorts in Azerbaijan.",
    gradient: ["#ee7a45", "#f5a06b"],
    dark: true,
    logo: logo("ahg.webp", 79.1, 56),
  },
  {
    name: "Ferrum Capital",
    tagline: "Enabling smarter financial operations",
    industry: "Investment & Financial Services",
    about: "Investment company offering brokerage and asset management.",
    gradient: ["#1c3d84", "#132b60"],
    logo: logo("ferrum.svg", 134, 40),
  },
  {
    name: "Payonix",
    tagline: "Expanding digital payment capabilities",
    industry: "Fintech & Digital Payments",
    about: "Payment technology company building digital payment solutions.",
    gradient: ["#b44fb6", "#6e2c9e"],
    logo: logo("payonix.svg", 60.54, 56),
  },
];

const everything = "All Industries";
const industries = [everything, ...new Set(partners.map(({ industry }) => industry))];

/** When each cell turns over within the shared 15.2s cycle, in seconds (Figma timeline, first at 1.6s). */
const turns = [0, 7, 4, 6, 1, 5, 9, 2, 8, 3];

export function PartnerWall() {
  const [industry, setIndustry] = useState(everything);

  return (
    <>
      <div className="mb-4 flex justify-end lg:hidden">
        <label className="relative">
          <span className="sr-only">Industry</span>
          <select
            value={industry}
            onChange={(event) => setIndustry(event.target.value)}
            className="h-8 cursor-pointer appearance-none rounded-lg border border-line bg-white pr-8 pl-3 text-xs/4"
          >
            {industries.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
          <svg aria-hidden viewBox="0 0 16 16" fill="none" className="pointer-events-none absolute top-2 right-2.5 size-4">
            <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </label>
      </div>

      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5 lg:gap-0 lg:overflow-hidden lg:rounded-[20px] lg:border lg:border-line">
        {partners.map((partner, index) => (
          <li
            key={partner.name}
            className={`enter relative h-[178px] [perspective:900px] lg:h-60 lg:overflow-clip lg:border-line lg:[&:not(:nth-child(5n))]:border-r lg:[&:nth-child(-n+5)]:border-b ${
              industry === everything || industry === partner.industry ? "" : "max-lg:hidden"
            }`}
            style={{ "--from-y": "16px", "--dur": "0.55s", "--delay": `${index * 0.05}s` } as CSSProperties}
          >
            <div className={styles.flip} style={{ "--turn": `${turns[index] + 1.6}s` } as CSSProperties}>
              <div className={`${styles.face} smooth-16 flex flex-col overflow-hidden border border-line bg-white lg:rounded-none lg:border-0 lg:px-6 lg:pt-6 lg:pb-7 lg:[corner-shape:round]`}>
                <span className="flex min-h-0 grow items-center justify-center bg-surface lg:bg-white">
                  <span className="max-lg:[zoom:0.6]">{partner.logo}</span>
                </span>
                <span className="flex min-h-14 items-center px-3 text-xs/4 lg:min-h-0 lg:items-start lg:justify-center lg:px-0 lg:text-center lg:text-sm/5 lg:font-medium lg:text-muted">
                  {partner.tagline}
                </span>
              </div>
              <div
                className={`${styles.face} ${styles.back} smooth-16 flex flex-col justify-between p-3 lg:rounded-none lg:p-6 lg:[corner-shape:round] ${partner.dark ? "text-[#16181b]" : "text-white"}`}
                style={{
                  backgroundImage: `linear-gradient(136.85deg, ${partner.gradient[0]} 14.286%, ${partner.gradient[1]} 85.714%)`,
                }}
              >
                <p className="text-[11px]/4 font-medium opacity-70 lg:text-xs/4">{partner.industry}</p>
                <div className="flex flex-col gap-1 lg:gap-2">
                  <h3 className="text-base/5 font-medium lg:text-xl/[26px]">{partner.name}</h3>
                  <p className="text-xs/4 opacity-85 lg:text-sm/5">{partner.about}</p>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
