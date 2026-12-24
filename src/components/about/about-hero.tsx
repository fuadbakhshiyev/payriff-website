import Image from "next/image";
import { auth, external } from "@/lib/site";
import styles from "./about.module.css";

export function AboutHero() {
  return (
    <div className="p-1 pb-0 lg:p-3 lg:pb-0">
      <section
        data-dark-section=""
        className="smooth-28 relative isolate h-[500px] overflow-hidden bg-night text-white lg:smooth-48 lg:h-[916px]"
      >
        <Image
          src="/about/sun.webp"
          alt=""
          width={1500}
          height={1500}
          preload
          className="absolute -top-[100px] right-[-117px] -z-10 size-[600px] max-w-none rotate-180 lg:top-auto lg:right-0 lg:bottom-0 lg:size-[1500px]"
        />
        <Image
          src="/about/bank.webp"
          alt=""
          width={1018}
          height={1024}
          preload
          sizes="(min-width: 1024px) 617px, 409px"
          className={`${styles.bank} absolute bottom-[-28px] left-[183px] -z-10 h-[424px] w-[409px] max-w-none sm:right-10 sm:left-auto lg:right-[49px] lg:bottom-0 lg:h-[639px] lg:w-[617px]`}
        />
        <div className="absolute inset-x-5 bottom-8 flex flex-col gap-8 lg:top-[calc(50%+174px)] lg:right-auto lg:bottom-auto lg:left-20 lg:-translate-y-1/2">
          <div className="flex flex-col gap-3 sm:max-lg:max-w-[360px]">
            <h1 className="text-2xl/7 font-medium lg:text-[40px]/[52px]">Digital Payment Solutions.</h1>
            <p className="text-base/6 lg:max-w-[560px] lg:text-2xl/8 xl:max-w-[795px]">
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
      </section>
    </div>
  );
}
