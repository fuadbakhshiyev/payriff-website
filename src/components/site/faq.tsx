import Image from "next/image";
import { SectionLabel, SectionTitle } from "@/components/ui/section-heading";
import { faq } from "@/lib/site";

export function Faq({ items = faq }: { items?: typeof faq }) {
  return (
    <section className="mx-auto flex w-full max-w-[1320px] flex-col gap-8 px-5 lg:gap-[46px]">
      <div className="flex flex-col gap-3 lg:gap-8">
        <SectionLabel>Frequently asked questions</SectionLabel>
        <SectionTitle
          lead="Find quick answers to common questions or"
          rest="connect with 24/7 support for personalized assistance."
        />
      </div>
      <div className="flex w-full flex-col gap-3 lg:max-w-[737px] lg:self-end">
        {items.map(({ question, answer }) => (
          <details key={question} data-reveal="" className="faq smooth-20 group overflow-hidden bg-surface lg:smooth-32">
            <summary className="rounded-[inherit] -outline-offset-2 flex cursor-pointer list-none items-start justify-between gap-6 p-4 lg:p-6 [&::-webkit-details-marker]:hidden">
              <h3 className="text-base/6 lg:text-2xl/7 lg:tracking-[-0.02em]">{question}</h3>
              <Image
                src="/shared/arrow-up.svg"
                alt=""
                width={24}
                height={24}
                className="shrink-0 rotate-180 transition-transform duration-300 group-open:rotate-0"
              />
            </summary>
            <p className="-mt-1 px-4 pb-4 text-sm/5 text-muted lg:mt-0 lg:px-6 lg:pb-6 lg:text-lg/6">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
