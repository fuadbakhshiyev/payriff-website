import Image from "next/image";
import type { ReactNode } from "react";
import { Layer } from "@/components/ui/asset";
import { auth, external } from "@/lib/site";
import s from "./page-hero.module.css";

/** Dark opening block shared by Pricing, Resources and Contact: text on the left, 3D artwork on the right. */
export function PageHero({ title, text, art, artClassName = "" }: { title: string; text: ReactNode; art: string; artClassName?: string }) {
  return (
    <div className="p-1 pb-0 lg:p-3 lg:pb-0">
      <section data-dark-section="" className="smooth-28 relative isolate h-[500px] overflow-hidden bg-night text-white lg:smooth-48 lg:h-[916px]">
        <Layer
          src="/home/docs/sun.webp"
          sizes="(width >= 1024px) 1500px, 920px"
          className={`right-0 bottom-0 -z-10 size-[920px] rotate-180 lg:size-[1500px] ${s.light}`}
        />
        <div className={`absolute bottom-0 left-[165px] -z-10 h-[391px] w-[395px] sm:right-0 sm:left-auto lg:right-[-20px] lg:h-[560px] lg:w-[565px] xl:right-auto xl:left-[calc(50%+40px)] xl:h-[639px] xl:w-[645px] ${s.art} ${artClassName}`}>
          <Image src={art} alt="" fill preload sizes="(width >= 1280px) 645px, (width >= 1024px) 565px, 395px" className="object-cover object-bottom" />
        </div>
        <div className="absolute inset-x-5 bottom-8 flex flex-col gap-8 lg:top-[calc(50%+174px)] lg:right-auto lg:bottom-auto lg:left-[68px] lg:-translate-y-1/2">
          <div className="flex flex-col gap-3 sm:max-w-[360px] lg:max-w-[440px] xl:max-w-[730px]">
            <h1 className="text-2xl/7 font-medium lg:text-[40px]/[52px]">{title}</h1>
            <p className="text-base/6 lg:text-2xl/8">{text}</p>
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
