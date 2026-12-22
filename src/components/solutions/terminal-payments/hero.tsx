import Image from "next/image";
import { HeroButtons } from "../shared/buttons";

const dir = "/solutions/terminal-payments";

/** Figma 1:40703 and 1:78650: no browser window, two kiosks standing at the bottom right. */
export function TerminalHero({ title, lead, rest }: { title: string; lead: string; rest: string }) {
  return (
    <section className="mx-auto w-full max-w-[1320px] px-5 pt-24 lg:pt-[218px]">
      <div className="relative flex flex-col gap-12 lg:h-[500px] xl:h-[542px]">
        <div className="relative z-10 flex flex-col gap-8">
          <div className="flex flex-col gap-3 lg:gap-8">
            <h1 className="text-2xl/7 font-medium lg:text-5xl/[60px] lg:font-semibold">{title}</h1>
            <p className="max-w-[1280px] text-lg/6 lg:text-[32px]/10">
              {lead} <span className="text-muted">{rest}</span>
            </p>
          </div>
          <HeroButtons />
        </div>
        <div
          data-reveal=""
          className="relative aspect-[656/388] w-full max-w-[520px] md:self-end lg:absolute lg:right-0 lg:bottom-0 lg:w-[440px] lg:max-w-none xl:w-[656px]"
        >
          <div className="reveal-step absolute bottom-0 left-0 w-[55.8%]">
            <Image
              src={`${dir}/emanat.webp`}
              alt="Blue eManat payment kiosk"
              width={1098}
              height={1091}
              preload
              sizes="(min-width: 1280px) 366px, 290px"
            />
          </div>
          <div className="reveal-step absolute right-0 bottom-0 w-[63.6%] [--step:2]">
            <Image
              src={`${dir}/million.webp`}
              alt="Red MilliÖn payment kiosk"
              width={1251}
              height={1164}
              preload
              sizes="(min-width: 1280px) 417px, 331px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
