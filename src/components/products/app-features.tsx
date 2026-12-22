import Image from "next/image";
import { SectionTitle } from "@/components/ui/section-heading";
import { ProductLabel } from "./steps";

const features = [
  "Monitor your wallet balance and cash flow in real time.",
  "Create and share secure payment links on the go",
  "Transfer wallet funds directly to your bank account.",
  "Collect contactless mobile payments anywhere.",
  "Track live transactions and cash flows.",
  "Send secure transfers to other Payriff merchants.",
  "Monitor and track customer refunds from your phone",
];

export function AppFeatures() {
  return (
    <section className="mx-auto flex w-full max-w-[1320px] flex-col gap-8 px-5 lg:gap-12">
      <div className="flex flex-col gap-3 lg:gap-8">
        <ProductLabel accent="var(--color-brand-icon)">Features</ProductLabel>
        <div className="flex flex-col gap-3 lg:gap-4">
          <SectionTitle lead="Explore customized" rest="payment solutions for your business." className="lg:tracking-[-0.06em]" />
          <p data-reveal="" className="text-sm/5 text-muted lg:text-base/6 lg:tracking-[-0.04em]">
            See how our team combines creativity, technology, and strategy to build powerful digital solutions.
          </p>
        </div>
      </div>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
        {features.map((text, i) => (
          <li key={text} data-reveal="" className="smooth-20 group overflow-hidden border border-line">
            <div className="relative h-40 overflow-hidden lg:h-[202px]">
              <Image
                src={`/mobile-app/photo-${i + 1}.webp`}
                alt=""
                fill
                sizes="(min-width: 1024px) 302px, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-black/20" />
              <span className="glass absolute top-3 left-3 rounded-full lg:top-4 lg:left-4">
                <Image src={`/mobile-app/icon-${i + 1}.svg`} alt="" width={40} height={40} className="size-8 lg:size-10" />
              </span>
            </div>
            <p className="p-3 text-xs/4 font-medium lg:min-h-24 lg:p-6 lg:text-lg/6">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
