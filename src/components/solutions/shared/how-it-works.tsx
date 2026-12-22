import type { ReactNode } from "react";
import { SectionLabel, SectionTitle } from "@/components/ui/section-heading";
import { LearnMore } from "./buttons";

export type SolutionCard = {
  title: string;
  text: string;
  /** Fills the light panel under the text: 630×470 on desktop, 327×350 on phones. */
  art: ReactNode;
};

export function FeatureCard({ title, text, art }: SolutionCard) {
  return (
    <article data-reveal="" className="smooth-20 flex flex-col border border-line bg-white p-1 lg:smooth-24 lg:min-h-[590px]">
      <div className="flex flex-col gap-1 p-4 pb-3 lg:gap-2 lg:pb-5">
        <h3 className="text-base/6 lg:text-2xl/7">{title}</h3>
        <p className="text-sm/5 text-muted lg:text-base/6">{text}</p>
      </div>
      <div className="smooth-16 relative mt-auto h-[350px] overflow-hidden bg-surface lg:smooth-20 lg:h-[470px]">{art}</div>
    </article>
  );
}

export function HowItWorks({
  lead,
  rest,
  cards,
  learnMoreHref,
}: {
  lead: string;
  rest: string;
  cards: SolutionCard[];
  learnMoreHref?: string;
}) {
  return (
    <section className="mx-auto flex w-full max-w-[1320px] flex-col gap-8 px-5 lg:gap-12">
      <div className="flex flex-col gap-3 lg:gap-8">
        <SectionLabel>How it works</SectionLabel>
        <SectionTitle lead={lead} rest={rest} className="lg:max-w-[1017px]" />
      </div>
      <div className="grid gap-3 md:grid-cols-2 md:gap-1">
        {cards.map((card) => (
          <FeatureCard key={card.title} {...card} />
        ))}
      </div>
      <LearnMore href={learnMoreHref} />
    </section>
  );
}
