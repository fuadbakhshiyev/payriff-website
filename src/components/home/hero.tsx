import Image from "next/image";
import type { ReactNode } from "react";
import { auth, external } from "@/lib/site";
import { HeroVideo } from "./hero-video";

const logo = (name: string, alt: string, width: number, height: number) => (
  <Image src={`/home/hero/${name}`} alt={alt} width={width} height={height} style={{ width, height }} />
);

const partners: { key: string; node: ReactNode }[] = [
  { key: "mpay", node: logo("mpay.svg", "mPay", 80, 32) },
  { key: "apple-pay", node: logo("apple-pay.svg", "Apple Pay", 68.2, 28) },
  {
    key: "google-pay",
    node: (
      <span role="img" aria-label="Google Pay" className="relative block h-7 w-[71.37px]">
        <Image src="/home/hero/gpay-g.svg" alt="" width={22.887} height={23.373} className="absolute top-0 left-0 h-[23.373px] w-[22.887px]" />
        <Image src="/home/hero/gpay-pay.svg" alt="" width={40.676} height={26.513} className="absolute top-[1.49px] left-[30.69px] h-[26.513px] w-[40.676px]" />
      </span>
    ),
  },
  { key: "huawei", node: logo("huawei.svg", "Huawei", 39.164, 40) },
  { key: "citycard", node: logo("citycard.svg", "CityCard", 113.749, 28) },
  { key: "pasha", node: logo("pasha.svg", "PASHA Insurance", 96.853, 32) },
  {
    key: "pmd",
    node: (
      <span role="img" aria-label="PMD" className="relative block h-10 w-[26.316px]">
        <span className="absolute inset-x-0 top-0 h-[26.447px]">
          <Image src="/home/hero/pmd-mark.svg" alt="" fill />
        </span>
        <span className="absolute inset-[72.98%_2%_0_1.97%]">
          <Image src="/home/hero/pmd-text.svg" alt="" fill />
        </span>
      </span>
    ),
  },
  {
    key: "ahg",
    node: (
      <span className="relative block h-8 w-[78.608px] overflow-hidden">
        <Image src="/home/hero/ahg.webp" alt="AHG" width={157} height={112} className="absolute top-[-36.96%] left-0 h-[173.92%] w-full max-w-none" />
      </span>
    ),
  },
  { key: "ferrum", node: logo("ferrum.svg", "Ferrum Capital", 107.2, 32) },
  { key: "payonix", node: logo("payonix.svg", "Payonix", 43.243, 40) },
];

export function Hero() {
  return (
    <div className="p-1 pb-0 lg:p-3 lg:pb-0">
      <section data-dark-section="" className="smooth-28 relative isolate h-[500px] overflow-hidden bg-night text-white lg:smooth-48 lg:h-[916px]">
        <HeroVideo />
        <div className="absolute inset-0 -z-10 bg-black/20" />

        <div className="absolute inset-x-5 top-[206px] flex flex-col gap-6 lg:top-[calc(50%+54px)] lg:right-auto lg:left-20 lg:-translate-y-1/2 lg:gap-8">
          <div className="flex flex-col gap-3">
            <h1 className="text-2xl/7 font-medium lg:text-[40px]/[52px]">Digital Payment Solutions.</h1>
            <p className="text-base/6 lg:max-w-[795px] lg:text-2xl/8">
              Easily integrate online payments with 3D Secure and PCI DSS compliance. Track everything in
              real-time from your dashboard.
            </p>
          </div>
          <div className="flex gap-3 text-xs/4 font-medium lg:text-sm/5">
            <a href={external.docs} className="glass flex h-10 items-center rounded-full px-4 transition-colors hover:bg-white/15 lg:h-12 lg:px-6">
              Documentation
            </a>
            <a href={auth.signup} className="flex h-10 w-[120px] items-center justify-center rounded-full bg-white text-ink transition-colors hover:bg-line lg:h-12">
              Get started
            </a>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 overflow-hidden lg:bottom-[13px]">
          <div className="marquee flex w-max max-lg:[zoom:0.6]">
            {[false, true].map((clone) => (
              <ul key={String(clone)} aria-hidden={clone || undefined} className="flex shrink-0 gap-1 pr-1">
                {partners.map(({ key, node }) => (
                  <li key={key} className="flex h-[88px] w-[168px] shrink-0 items-center justify-center">
                    {node}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
