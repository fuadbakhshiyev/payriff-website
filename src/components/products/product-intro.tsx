import Image from "next/image";
import type { CSSProperties } from "react";
import { InView } from "@/components/ui/in-view";
import { SectionTitle } from "@/components/ui/section-heading";
import css from "./products.module.css";

export function ProductIntro({
  logo,
  lead,
  rest,
  rows,
  docsHref,
  accent,
  className = "",
  docsClassName = "",
}: {
  logo: { src: string; alt: string; width: number; height: number; className: string };
  lead: string;
  rest: string;
  rows: [string, string][];
  docsHref: string;
  accent: string;
  /** Gap between the logo and the title on desktop. */
  className?: string;
  docsClassName?: string;
}) {
  return (
    <section className="mx-auto flex w-full max-w-[1320px] flex-col gap-8 px-5 lg:gap-[62px]">
      <div className={`flex flex-col gap-8 ${className}`}>
        <Image src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} data-reveal="" className={logo.className} />
        <SectionTitle lead={lead} rest={rest} />
      </div>
      <dl className="border-t border-line">
        {rows.map(([term, value]) => (
          <div
            key={term}
            data-reveal=""
            className="flex items-center justify-between gap-6 border-b border-line py-5 text-sm/5 last:border-0 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:text-base/6 lg:[&:not(:last-child)]:pb-[19px]"
          >
            <dt className="shrink-0 text-muted max-lg:max-w-[96px] lg:col-start-2">{term}</dt>
            <dd className="text-right lg:font-medium">{value}</dd>
          </div>
        ))}
      </dl>
      <a
        data-reveal=""
        href={docsHref}
        style={{ background: accent }}
        className={`flex h-10 items-center self-end rounded-full px-4 text-xs/4 text-white hover:brightness-90 lg:px-6 lg:text-base/6 ${docsClassName}`}
      >
        Explore Documentation
      </a>
    </section>
  );
}

export type FanCard = { title: string; text: string; icon: string; image: { src: string; width: number; height: number } };

/** Hands keep the angle they have in Figma while the cards tilt around them. */
const tilt = [
  { card: "-rotate-2 z-0", image: "left-[70px] lg:-bottom-2 lg:-left-2 lg:rotate-2" },
  { card: "rotate-2 lg:rotate-0 z-10", image: "left-[72px] lg:left-[104px]" },
  { card: "-rotate-2 lg:rotate-2 z-20", image: "right-0 lg:-right-2 lg:-bottom-2 lg:-rotate-2" },
];

export function FannedCards({ cards }: { cards: FanCard[] }) {
  return (
    <section className="mx-auto w-full max-w-[480px] px-5 lg:max-w-[1320px]">
      <InView className={`flex flex-col lg:flex-row ${css.fan}`}>
        {cards.map(({ title, text, icon, image }, i) => (
          <article
            key={title}
            className={`relative h-[355px] overflow-hidden rounded-3xl border-2 border-line bg-white p-5 lg:h-[505px] lg:min-w-0 lg:flex-1 lg:p-[22px] ${tilt[i].card}`}
          >
            <span className="flex size-10 items-center justify-center rounded-lg border border-line bg-white lg:size-[50px] lg:rounded-xl">
              <Image src={icon} alt="" width={28} height={28} className="size-[22px] lg:size-7" />
            </span>
            <h3 className="mt-3 text-base/6 lg:mt-4 lg:text-2xl/8 lg:tracking-[-0.05em]">{title}</h3>
            <p className="mt-0.5 text-sm/5 text-muted lg:-mr-4 lg:mt-0 lg:text-base/6">{text}</p>
            <Image
              src={image.src}
              alt=""
              width={image.width}
              height={image.height}
              sizes="(min-width: 1024px) 273px, 172px"
              style={{ "--w": `${image.width / 2}px` } as CSSProperties}
              className={`absolute bottom-0 h-auto w-[calc(var(--w)*.63)] max-w-none lg:w-[calc(var(--w)*.85)] xl:w-(--w) ${tilt[i].image}`}
            />
          </article>
        ))}
      </InView>
    </section>
  );
}
