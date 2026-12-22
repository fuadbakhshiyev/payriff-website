import type { ComponentProps, ReactNode } from "react";
import { AppBanner } from "@/components/site/app-banner";
import { Faq } from "@/components/site/faq";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { LiveWaves } from "@/components/ui/live-waves";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { SolutionHero } from "./hero";
import { HowItWorks } from "./how-it-works";

export function SolutionPage({
  hero,
  how,
  faq,
  children,
}: {
  hero: ComponentProps<typeof SolutionHero>;
  how: ComponentProps<typeof HowItWorks>;
  faq: ComponentProps<typeof Faq>["items"];
  /** Extra sections between "How it works" and the FAQ. */
  children?: ReactNode;
}) {
  return (
    <>
      <Header />
      <main className="relative isolate flex flex-col gap-12 overflow-x-clip pb-12 lg:gap-32 lg:pb-32">
        <div className="absolute inset-x-0 top-0 -z-10 hidden h-[1714px] overflow-hidden lg:block">
          <LiveWaves src="/solutions/shared/waves.svg" className="inset-x-0 top-[268px] h-[1447px]" />
        </div>
        <SolutionHero {...hero} />
        <HowItWorks {...how} />
        {children}
        <Faq items={faq} />
        <AppBanner />
      </main>
      <Footer />
      <ScrollReveal />
    </>
  );
}
