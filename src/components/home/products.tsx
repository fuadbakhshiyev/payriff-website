import Link from "next/link";
import type { ReactNode } from "react";
import { LiveWaves } from "@/components/ui/live-waves";
import { SectionLabel, SectionTitle } from "@/components/ui/section-heading";
import { CityCardDemo, OneclickDemo } from "./product-demos";

const dir = "/home/products";

function ProductCard({ title, text, href, children }: { title: string; text: string; href: string; children: ReactNode }) {
  return (
    <article data-reveal="" className="smooth-24 flex flex-col border border-line p-1">
      <div className="flex items-center justify-between gap-4 p-3 lg:px-6 lg:py-[18px]">
        <div className="flex flex-col gap-1.5">
          <h3 className="text-lg/6 font-medium lg:text-2xl/7">
            <Link href={href} prefetch={false} className="hover:text-brand-deep">
              {title}
            </Link>
          </h3>
          <p className="text-sm/5 text-muted lg:text-base/6">{text}</p>
        </div>
        <span aria-hidden className="flex shrink-0 gap-0.5 lg:gap-[3px]">
          {[0, 1, 2].map((dot) => (
            <span key={dot} className="size-1.5 rounded-full bg-dot lg:size-2" />
          ))}
        </span>
      </div>
      <div className="smooth-18 relative isolate h-[530px] overflow-hidden bg-surface lg:h-[600px]">
        <div className="absolute top-0 left-1/2 h-[600px] w-[630px] -translate-x-1/2">{children}</div>
      </div>
    </article>
  );
}

export function Products() {
  return (
    <section className="mx-auto flex w-full max-w-[1320px] flex-col gap-8 px-5 lg:gap-16">
      <div className="flex flex-col gap-3 lg:gap-8">
        <SectionLabel>Products</SectionLabel>
        <SectionTitle
          lead="Explore customized payment solutions designed"
          rest="around your business needs, goals, and unique requirements."
        />
      </div>
      <div className="grid gap-5 lg:grid-cols-2 lg:gap-1">
        <ProductCard
          title="CityCard"
          href="/citycard"
          text="A unified cashless payment solution for national public transportation."
        >
          <div className="absolute top-[87.7px] left-[-132.4px] -z-10 h-[541px] w-[811.5px]">
            <LiveWaves bleed={48} src={`${dir}/citycard-waves.svg`} className="top-[-33.4px] left-[-175.2px] h-[675px] w-[1042.8px]" />
          </div>
          <div className="absolute top-[40px] left-1/2 h-[484.8px] w-[228px] -translate-x-1/2 smooth-32 overflow-hidden border-4 border-[#e6e6e6] bg-white max-lg:origin-top max-lg:scale-[.94] lg:top-[57.6px]">
            <CityCardDemo />
          </div>
        </ProductCard>

        <ProductCard
          title="Oneclick"
          href="/oneclick"
          text="Fast, seamless payments without entering card details every time."
        >
          <div className="absolute top-[-25.9px] left-0 -z-10 h-[541px] w-[811.5px]">
            <LiveWaves bleed={48} src={`${dir}/oneclick-waves.svg`} className="top-[-99.9px] left-[-175.3px] h-[675px] w-[1042.8px] -scale-y-100" />
          </div>
          <OneclickDemo />
        </ProductCard>
      </div>
    </section>
  );
}
