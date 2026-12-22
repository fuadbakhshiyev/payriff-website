import Image from "next/image";
import { SectionLabel, SectionTitle } from "@/components/ui/section-heading";
import { external } from "@/lib/site";
import styles from "./about.module.css";

const services = [
  {
    title: "Your Dashboard for Real-Time Revenue",
    text: "Instantly monitor the financial health of your business from a single command center. Track your total revenue, view visual growth trends, and identify peak sales hours without needing to cross-reference multiple tools.",
  },
  {
    title: "Monitor Every Transaction in Real Time",
    text: "Gain real-time visibility into every digital payment as it occurs. Track and filter transactions across all processing channels, view payment statuses, inspect transaction details, and export audit logs for easy accounting and reconciliation.",
  },
  {
    title: "Issue Frictionless Refunds for Customer Returns",
    text: "Simplify customer returns with full or partial refunds directly from the merchant dashboard with a single click. Securely return funds to the customer’s card in compliance with PCI DSS standards while automatically updating your financial ledger.",
  },
  {
    title: "Send a Link and Get Paid with Online Invoicing",
    text: "Collect payments instantly without web development or API integrations. Generate secure payment links from the dashboard and share them via SMS, email, WhatsApp, or social messaging. Customers can complete checkout in seconds using cards or digital wallets.",
  },
  {
    title: "Automate Recurring Payments and Grow Your Revenue",
    text: "Streamline subscription and membership billing with automatic daily, weekly, or monthly card charges. Secure tokenization helps reduce billing churn, eliminate manual invoicing, and create more predictable recurring revenue.",
  },
];

/** Three overlapping screens, drawn at their Figma size of 180×92. */
function Fan() {
  return (
    <span aria-hidden className={`${styles.fan} relative block w-[180px] overflow-hidden max-lg:[zoom:0.456] lg:absolute lg:top-5 lg:left-[254px]`}>
      {[
        { src: "/about/service-table.webp", left: 0, image: "top-0 left-[-8%] h-full w-[144%]" },
        { src: "/about/service-dark.webp", left: 43.8, image: "top-[1%] left-[8%] h-full w-[144%]" },
        { src: "/about/service-dash.webp", left: 87.7, image: "top-0 left-[-21%] h-[111.25%] w-[156.4%]" },
      ].map(({ src, left, image }, index) => (
        <span
          key={src}
          className="absolute top-0 size-[92px] overflow-hidden rounded-2xl border border-line bg-white shadow-[-6px_0_14px_-3px_rgb(0_0_0/0.18)]"
          style={{ left, rotate: `${index === 1 ? -2 : 2}deg` }}
        >
          <Image src={src} alt="" width={720} height={512} className={`absolute max-w-none ${image}`} />
        </span>
      ))}
    </span>
  );
}

export function Services() {
  return (
    <section className="mx-auto flex w-full max-w-[1320px] flex-col gap-8 px-5 lg:gap-16">
      <div className="flex flex-col gap-3 lg:gap-8">
        <SectionLabel>Services</SectionLabel>
        <SectionTitle
          lead="Empower your business with fast, secure, and complete payment solutions to"
          rest="optimize local conversion and international growth."
        />
      </div>
      <div>
        {services.map(({ title, text }, index) => (
          <details key={title} name="services" open={index === 0} data-reveal="" className={`faq group relative ${styles.service}`}>
            <summary className="grid cursor-pointer list-none grid-cols-[1fr_32px] items-start gap-x-3 gap-y-2 pt-4 pb-4 -outline-offset-2 lg:grid-cols-[254px_1fr_46px] lg:gap-0 lg:pt-5 lg:pb-5 [&::-webkit-details-marker]:hidden">
              <span className="col-span-2 text-xs/4 text-muted opacity-60 transition-opacity duration-300 group-open:text-ink group-open:opacity-100 lg:col-span-1 lg:text-base/6">
                (00{index + 1})
              </span>
              <div className="col-start-1 row-start-2 lg:contents">
                <Fan />
                <h3 className={`${styles.serviceTitle} lg:col-start-2 text-base/6 lg:self-center lg:text-2xl/7`}>{title}</h3>
              </div>
              <span aria-hidden className="relative col-start-2 row-start-2 block size-8 rounded-full bg-surface transition-colors group-hover:bg-line lg:col-start-3 lg:row-start-1 lg:size-[46px]">
                <span className="absolute top-1/2 left-1/2 h-0.5 w-[11px] -translate-1/2 rounded-full bg-night lg:w-4" />
                <span className="absolute top-1/2 left-1/2 h-[11px] w-0.5 -translate-1/2 rounded-full bg-night transition-transform duration-300 group-open:scale-y-0 lg:h-4" />
              </span>
            </summary>
            <div className="relative pr-11 pb-4 lg:min-h-[76px] lg:pr-[86px] lg:pb-8 lg:pl-[478px]">
              <p className="max-w-[740px] text-xs/4 text-[#4d4f54]/60 lg:-mt-1 lg:text-base/6">{text}</p>
            </div>
          </details>
        ))}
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
