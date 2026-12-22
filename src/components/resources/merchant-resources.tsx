"use client";

import Image from "next/image";
import { InView } from "@/components/ui/in-view";
import { SectionLabel, SectionTitle } from "@/components/ui/section-heading";
import { external } from "@/lib/site";
import { AccountIcon, ApplicationsIcon, BillingIcon, CheckoutIcon, DashboardIcon, PaymentMethodsIcon } from "./icons";
import { useDragScroll } from "./use-drag-scroll";

const cards = [
  { title: "Create an Account", path: "create-account", Icon: AccountIcon },
  { title: "Dashboard", path: "dashboard", Icon: DashboardIcon },
  { title: "Payment Methods", path: "payment-methods", Icon: PaymentMethodsIcon },
  { title: "Applications", path: "applications", Icon: ApplicationsIcon },
  { title: "Hosted Checkout", path: "hosted-checkout", Icon: CheckoutIcon },
  { title: "Billing", path: "billing-overview", Icon: BillingIcon },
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
        className="no-scrollbar relative flex cursor-grab snap-x snap-proximity scroll-px-[max(20px,calc(50%-640px))] gap-3 overflow-x-auto px-[max(20px,calc(50%-640px))] select-none data-dragging:cursor-grabbing data-dragging:snap-none data-dragging:[&_a]:cursor-grabbing lg:gap-6"
      >
        {cards.map(({ title, path, Icon }) => (
          <li key={path} className="shrink-0 snap-start">
            <InView className="smooth-16 group relative size-[200px] border border-line bg-surface lg:smooth-24 lg:h-[300px] lg:w-[302px]">
              <div className="absolute top-1/2 left-1/2 size-16 -translate-1/2 lg:size-[90px]">
                <Icon />
              </div>
              <a
                href={`${external.docs}/docs/${path}`}
                className="absolute right-2 bottom-2 flex items-center gap-1 rounded-full border border-line bg-white py-1.5 pr-2 pl-3 text-xs/4 whitespace-nowrap after:absolute after:-inset-72 lg:right-[15px] lg:bottom-[15px] lg:text-sm/5"
              >
                {title}
                <Image
                  src="/resources/arrow.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </InView>
          </li>
        ))}
      </ul>
    </section>
  );
}
