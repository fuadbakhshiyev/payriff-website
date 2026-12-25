"use client";

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Logo } from "@/components/site/logo";
import { Layer } from "@/components/ui/asset";
import { useCycle } from "@/components/ui/use-cycle";
import styles from "./auth.module.css";

/** Sample payments for the illustration. */
const payments = [
  { method: "Apple Pay", logo: "apple", amount: "48.00" },
  { method: "Visa", logo: "visa", amount: "126.50" },
  { method: "Oneclick", logo: "oneclick", amount: "19.90" },
  { method: "Mastercard", logo: "mastercard", amount: "250.00" },
  { method: "Google Pay", logo: "google", amount: "72.40" },
];

/** Dark side of the Log in and Sign up screens: payments keep arriving on top of the stack. */
export function AuthPanel() {
  const { ref, step } = useCycle<HTMLDivElement>(payments.length, 2600);

  return (
    <aside className="smooth-48 relative isolate hidden overflow-hidden bg-night text-white lg:sticky lg:top-3 lg:flex lg:h-[calc(100dvh-24px)] lg:min-h-[600px] lg:flex-col lg:justify-between lg:p-14">
      <Layer src="/home/docs/sun.webp" sizes="800px" className="-top-10 -right-10 -z-10 size-[800px] -scale-x-100" />

      <Link href="/" aria-label="Payriff, home page" className="self-start rounded-md">
        <Logo />
      </Link>

      <div ref={ref} aria-hidden className="relative m-auto h-64 w-full max-w-[460px]">
        {payments.map(({ method, logo, amount }, index) => {
          // 0 is the newest payment; the last place is where the next one waits, unseen, above the stack
          const place = (step - index + payments.length) % payments.length;
          return (
            <div
              key={method}
              data-place={place}
              className={`${styles.payment} smooth-24 absolute inset-x-0 top-0 flex items-center gap-4 p-4`}
              style={{ "--place": place } as CSSProperties}
            >
              <span className="smooth-12 flex size-12 shrink-0 items-center justify-center bg-white">
                <Image src={`/about/pay/${logo}.svg`} alt="" width={28} height={28} className="size-7 object-contain" />
              </span>
              <span className="flex min-w-0 grow flex-col">
                <span className="text-base/6 font-medium">Payment received</span>
                <span className="text-sm/5 text-night-muted">{method}</span>
              </span>
              <span className="text-lg/6 font-medium tabular-nums">+{amount} ₼</span>
            </div>
          );
        })}
      </div>

      <div className="flex max-w-[480px] flex-col gap-4">
        <p className="text-[40px]/[48px] font-medium">Digital Payment Solutions.</p>
        <p className="text-lg/7 text-night-muted">
          Easily integrate online payments with 3D Secure and PCI DSS compliance. Track everything in real-time from your dashboard.
        </p>
      </div>
    </aside>
  );
}
