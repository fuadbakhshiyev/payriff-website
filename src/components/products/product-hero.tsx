import type { ReactNode } from "react";
import css from "./products.module.css";

export type Stat = { label: string; value?: string };

/** The row of figures running along the bottom of the hero. */
function StatsBar({ stats }: { stats: Stat[] }) {
  return (
    <div className="absolute inset-x-0 bottom-0 flex h-[42px] items-center overflow-hidden bg-[#066cd2]/30 backdrop-blur-2xl lg:h-[70px]">
      <div className={`marquee flex w-max ${css.stats}`}>
        {[0, 1, 2, 3].map((copy) => (
          <ul key={copy} aria-hidden={copy > 0 || undefined} className="flex shrink-0">
            {stats.map(({ label, value }) => (
              <li
                key={label}
                className="flex h-6 shrink-0 items-center gap-1 border-r border-[#f2fafb] px-3 text-xs/4 whitespace-nowrap lg:h-[30px] lg:text-sm/5"
              >
                {label}
                {value && <span className="rounded-md bg-white px-1 py-0.5 text-night lg:rounded-lg lg:px-2 lg:py-[3px]">{value}</span>}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export function ProductHero({
  title,
  text,
  className,
  textTop,
  background,
  actions,
  stats,
  children,
}: {
  title: string;
  text: string;
  className: string;
  /** Desktop offset of the title from the top of the hero. */
  textTop: string;
  background: ReactNode;
  actions?: ReactNode;
  stats?: Stat[];
  children: ReactNode;
}) {
  return (
    <div className="p-1 pb-0 lg:p-3 lg:pb-0">
      <section data-dark-section="" className={`smooth-28 relative isolate h-[500px] overflow-hidden text-white lg:smooth-48 lg:h-[940px] ${className}`}>
        {background}
        <div className={`absolute inset-x-4 top-[84px] z-10 flex flex-col items-center gap-3 text-center lg:inset-x-10 ${textTop}`}>
          <h1 className="max-w-[340px] text-2xl/7 font-medium md:max-w-none lg:text-5xl/[60px]">{title}</h1>
          <p className={`max-w-[340px] text-base/6 md:max-w-[560px] lg:text-2xl/8 ${actions ? "lg:max-w-[795px]" : "lg:max-w-none"}`}>{text}</p>
          {actions && <div className="mt-1 flex gap-2 text-xs/4 font-medium lg:mt-5 lg:gap-3 lg:text-sm/5">{actions}</div>}
        </div>
        {children}
        {stats && <StatsBar stats={stats} />}
      </section>
    </div>
  );
}

export function GlassLink({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} className="glass flex h-8 items-center rounded-full px-3 transition-colors hover:bg-white/15 lg:h-12 lg:px-6">
      {children}
    </a>
  );
}

export function WhiteLink({ href, children }: { href: string; children: string }) {
  return (
    <a
      href={href}
      className="flex h-8 items-center justify-center rounded-full bg-white px-3 text-ink transition-colors hover:bg-line lg:h-12 lg:w-[120px]"
    >
      {children}
    </a>
  );
}
