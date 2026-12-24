"use client";

import Image from "next/image";
import type { ComponentType, CSSProperties } from "react";
import { SectionLabel, SectionTitle } from "@/components/ui/section-heading";
import { external } from "@/lib/site";
import { AccountIcon, ApplicationsIcon, BillingIcon, CheckoutIcon, DashboardIcon, PaymentMethodsIcon } from "./icons";
import { IconCard } from "./icon-card";
import styles from "./merchant-resources.module.css";
import { useDragScroll } from "./use-drag-scroll";

/** `text` and `gradient` belong to the coloured side, which is not in Figma. */
const cards: { title: string; path: string; Icon: ComponentType; text: string; gradient: [string, string] }[] = [
  { title: "Create an Account", path: "create-account", Icon: AccountIcon, text: "Sign up and get your business ready to accept payments.", gradient: ["#1a73e8", "#1150a8"] },
  { title: "Dashboard", path: "dashboard", Icon: DashboardIcon, text: "Follow your payments and activity in one place.", gradient: ["#0b8a7a", "#065a50"] },
  { title: "Payment Methods", path: "payment-methods", Icon: PaymentMethodsIcon, text: "See the ways your customers can pay.", gradient: ["#6f56d9", "#46309f"] },
  { title: "Applications", path: "applications", Icon: ApplicationsIcon, text: "Set up and manage your Payriff applications.", gradient: ["#d9662b", "#a3420f"] },
  { title: "Hosted Checkout", path: "hosted-checkout", Icon: CheckoutIcon, text: "Take payments on a ready-made checkout page.", gradient: ["#1f8a57", "#0f5c38"] },
  { title: "Billing", path: "billing-overview", Icon: BillingIcon, text: "Understand your charges and billing details.", gradient: ["#cf2f55", "#931a39"] },
];

export function MerchantResources() {
  const drag = useDragScroll<HTMLUListElement>();

  return (
    <section className="flex w-full flex-col gap-8 lg:gap-[60px]">
      <div className="mx-auto flex w-full max-w-[1320px] flex-col gap-3 px-5 lg:gap-8">
        <SectionLabel>Merchant Resources</SectionLabel>
        <SectionTitle
          lead="Browse quick answers to common questions"
          rest="about our services, or connect with our 24/7 support team for personalized assistance"
        />
      </div>
      <ul
        {...drag}
        data-reveal=""
        className="no-scrollbar relative -my-8 flex cursor-grab snap-x snap-proximity scroll-px-[max(20px,calc(50%-640px))] gap-3 overflow-x-auto overflow-y-hidden py-8 px-[max(20px,calc(50%-640px))] select-none data-dragging:cursor-grabbing data-dragging:snap-none data-dragging:[&_a]:cursor-grabbing lg:gap-6"
      >
        {cards.map(({ title, path, Icon, text, gradient }) => (
          <li key={path} className="shrink-0 snap-start">
            <IconCard className={`${styles.card} relative size-[200px] lg:h-[300px] lg:w-[302px]`}>
              <div className={styles.flip}>
                <div className={`${styles.face} ${styles.front} smooth-16 border border-line bg-surface lg:smooth-24`}>
                  <div className="absolute top-1/2 left-1/2 size-16 -translate-1/2 text-[#141318] lg:size-[90px]">
                    <Icon />
                  </div>
                  <span className="absolute right-2 bottom-2 flex items-center gap-1 rounded-full border border-line bg-white py-1.5 pr-2 pl-3 text-xs/4 whitespace-nowrap lg:right-[15px] lg:bottom-[15px] lg:text-sm/5">
                    {title}
                    <Image src="/resources/arrow.svg" alt="" width={16} height={16} />
                  </span>
                </div>
                <div
                  aria-hidden
                  className={`${styles.face} ${styles.back} smooth-16 flex flex-col justify-between p-4 text-white lg:smooth-24 lg:p-7`}
                  style={
                    {
                      "--cut": gradient[0],
                      backgroundImage: `linear-gradient(136.85deg, ${gradient[0]} 14.286%, ${gradient[1]} 85.714%)`,
                    } as CSSProperties
                  }
                >
                  <div className="flex items-start justify-between">
                    <span className="size-10 lg:size-14">
                      <Icon />
                    </span>
                    <Image src="/resources/arrow-light.svg" alt="" width={24} height={24} className="max-lg:size-5" />
                  </div>
                  <div className="flex flex-col gap-1 lg:gap-2">
                    <p className="text-base/5 font-medium lg:text-2xl/8">{title}</p>
                    <p className="text-xs/4 opacity-85 lg:text-base/6">{text}</p>
                  </div>
                </div>
              </div>
              <a href={`${external.docs}/docs/${path}`} aria-label={title} className="smooth-16 absolute inset-0 lg:smooth-24" />
            </IconCard>
          </li>
        ))}
      </ul>
    </section>
  );
}
