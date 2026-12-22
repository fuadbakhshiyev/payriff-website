import Image from "next/image";
import { HeroButtons } from "./buttons";

export type Screen = {
  /** Export of the whole 1191×647 product screen, ideally at 2x. */
  src: string;
  alt: string;
};

/** Product screen in a light browser window. Below lg it keeps its size and runs off the right edge, as in Figma. */
export function BrowserFrame({ path, screen }: { path: string; screen: Screen }) {
  return (
    <div
      data-reveal=""
      className="smooth-16 relative aspect-[1199/695] w-[693px] shrink-0 overflow-hidden border border-line bg-surface p-[2.3px] md:w-full lg:smooth-24 lg:p-[3px]"
    >
      <div className="flex h-[5.75%] items-center justify-center">
        <span className="rounded-[5px] border border-line bg-white px-[18px] py-[3px] text-[6px]/[8px] md:text-[8px]/[10px] lg:rounded-lg lg:px-8 lg:py-[7px] lg:text-[10px]/3">
          {path}
        </span>
      </div>
      <div className="smooth-14 relative aspect-[1191/647] overflow-hidden bg-white lg:smooth-24">
        <Image src={screen.src} alt={screen.alt} fill preload sizes="(min-width: 1280px) 1191px, (min-width: 768px) 95vw, 693px" />
      </div>
    </div>
  );
}

export function SolutionHero({
  title,
  lead,
  rest,
  path,
  screen,
  wide = false,
}: {
  title: string;
  lead: string;
  rest: string;
  path: string;
  screen: Screen;
  /** Lets the description run the full 1280px, as on QR Payments and Payout. */
  wide?: boolean;
}) {
  return (
    <section className="mx-auto flex w-full max-w-[1320px] flex-col gap-12 px-5 pt-24 lg:gap-[62px] lg:pt-[218px]">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-3 lg:gap-8">
          <h1 className="text-2xl/7 font-medium lg:text-5xl/[60px] lg:font-semibold">{title}</h1>
          <p className={`text-lg/6 lg:text-[32px]/10 ${wide ? "max-w-[1280px]" : "max-w-[972px]"}`}>
            {lead} <span className="text-muted">{rest}</span>
          </p>
        </div>
        <HeroButtons />
      </div>
      <div className="max-md:pl-[52px] xl:px-10">
        <BrowserFrame path={path} screen={screen} />
      </div>
    </section>
  );
}
