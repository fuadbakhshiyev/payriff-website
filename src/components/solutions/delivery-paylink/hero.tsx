import Image from "next/image";
import { HeroButtons } from "../shared/buttons";

/** Same hero as the other Solutions pages, but on phones the whole checkout is visible (Figma 1:77704). */
export function DeliveryHero({ title, lead, rest, alt }: { title: string; lead: string; rest: string; alt: string }) {
  return (
    <section className="mx-auto flex w-full max-w-[1320px] flex-col gap-12 px-5 pt-24 lg:gap-[62px] lg:pt-[218px]">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-3 lg:gap-8">
          <h1 className="text-2xl/7 font-medium lg:text-5xl/[60px] lg:font-semibold">{title}</h1>
          <p className="max-w-[1280px] text-lg/6 lg:text-[32px]/10">
            {lead} <span className="text-muted">{rest}</span>
          </p>
        </div>
        <HeroButtons />
      </div>
      <div className="xl:px-10">
        <div
          data-reveal=""
          className="smooth-16 relative h-[298px] overflow-hidden border border-line bg-surface p-0.5 md:aspect-[1199/695] md:h-auto md:w-full lg:smooth-24 lg:p-[3px]"
        >
          <div className="flex h-[21px] items-center justify-center md:h-[5.75%]">
            <span className="rounded-[5px] border border-line bg-white px-3.5 py-[3px] text-[8px]/[10px] lg:rounded-lg lg:px-8 lg:py-[7px] lg:text-[10px]/3">
              payriff/dashboard/deliverypaylink
            </span>
          </div>
          <div className="smooth-14 relative h-[271px] overflow-hidden bg-white md:aspect-[1191/647] md:h-auto lg:smooth-24">
            <Image
              src="/solutions/delivery-paylink/screen.webp"
              alt={alt}
              fill
              preload
              sizes="(min-width: 1280px) 1191px, (min-width: 768px) 95vw, 537px"
              className="max-md:hidden"
            />
            <Image
              src="/solutions/delivery-paylink/checkout.webp"
              alt={alt}
              width={734}
              height={602}
              preload
              sizes="331px"
              className="absolute inset-0 size-full object-contain object-top md:hidden"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
