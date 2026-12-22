import type { ReactNode } from "react";
import { LiveWaves } from "@/components/ui/live-waves";
import { SectionTitle } from "@/components/ui/section-heading";

/** SectionLabel in the colour of the product. */
export function ProductLabel({ accent, children }: { accent: string; children: string }) {
  return (
    <p data-reveal="" className="flex items-center gap-2 text-xs/4 font-medium lg:gap-[9px] lg:text-base/6">
      <span aria-hidden style={{ background: accent }} className="relative size-4 shrink-0 rounded-full lg:size-[18px]">
        <span className="absolute top-1/2 left-1/2 h-2 w-0.5 -translate-1/2 bg-white" />
        <span className="absolute top-1/2 left-1/2 h-0.5 w-2 -translate-1/2 bg-white" />
      </span>
      {children}
    </p>
  );
}

export type Step = { title: string; text: string; waves?: "top" | "bottom"; demo: ReactNode };

function StepCard({ title, text, waves, demo, flipped }: Step & { flipped: boolean }) {
  return (
    <article
      data-reveal=""
      className={`smooth-24 flex flex-col border border-line p-[3px] md:max-lg:flex-row lg:h-[590px] ${flipped ? "lg:flex-col-reverse" : ""}`}
    >
      <div className={`p-4 md:max-lg:flex-1 md:max-lg:p-6 ${flipped ? "lg:pb-5" : "lg:pt-3"}`}>
        <h3 className="text-base/6 lg:text-2xl/8">{title}</h3>
        <p className="mt-0.5 text-sm/5 text-muted lg:mt-0 lg:text-base/6">{text}</p>
      </div>
      <div className="smooth-20 relative isolate h-[350px] overflow-hidden bg-surface md:max-lg:w-[416px] md:max-lg:shrink-0 lg:h-auto lg:min-h-0 lg:flex-1">
        {waves && (
          <LiveWaves
            src={`/oneclick/waves-${waves}.svg`}
            className={`inset-x-0 -z-10 ${waves === "top" ? "top-0 aspect-[416/470]" : "bottom-0 aspect-[416/474]"}`}
          />
        )}
        <div className="absolute top-1/2 left-1/2 -translate-1/2 scale-[.787] min-[1360px]:scale-100">{demo}</div>
      </div>
    </article>
  );
}

export function Steps({
  accent,
  lead,
  rest,
  steps,
  cta,
}: {
  accent: string;
  lead: string;
  rest: string;
  steps: Step[];
  cta: { label: string; href: string };
}) {
  return (
    <section className="mx-auto flex w-full max-w-[1320px] flex-col gap-8 px-5 lg:gap-12">
      <div className="flex flex-col gap-3 lg:gap-8">
        <ProductLabel accent={accent}>How it works</ProductLabel>
        <SectionTitle lead={lead} rest={rest} className="lg:max-w-[990px]! lg:tracking-[-0.06em]" />
      </div>
      <div className="grid gap-3 lg:grid-cols-3 lg:gap-1">
        {steps.map((step, i) => (
          <StepCard key={step.title} {...step} flipped={i === 1} />
        ))}
      </div>
      <a
        data-reveal=""
        href={cta.href}
        style={{ background: accent }}
        className="group flex h-9 items-center gap-2 self-center rounded-full pr-1 pl-4 text-xs/4 text-white lg:h-[52px] lg:gap-2.5 lg:pl-5 lg:text-base/5 lg:font-medium lg:tracking-[-0.02em]"
      >
        {cta.label}
        <span className="flex size-7 items-center justify-center rounded-full bg-white lg:size-11">
          <svg
            viewBox="0 0 25 25"
            aria-hidden
            style={{ color: accent }}
            className="size-4 transition-transform duration-300 group-hover:-rotate-45 group-focus-visible:-rotate-45 lg:size-[25px]"
          >
            <path d="M6.25 12.3h12.4M12.6 6.2l6.2 6.1-6.2 6.1" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </span>
      </a>
    </section>
  );
}
