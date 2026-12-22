import type { Metadata } from "next";
import { AboutHero } from "@/components/about/about-hero";
import { Achievements } from "@/components/about/achievements";
import { International } from "@/components/about/international";
import { Partners } from "@/components/about/partners";
import { Services } from "@/components/about/services";
import { Statistics } from "@/components/about/statistics";
import { Faq } from "@/components/site/faq";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Nearly 300 companies and leading brands rely on Payriff’s secure ecosystem to power their daily digital transactions.",
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="flex flex-col gap-12 overflow-x-clip pb-12 lg:gap-32 lg:pb-32">
        <AboutHero />
        <Statistics />
        <Achievements />
        <Partners />
        <Services />
        <International />
        <Faq />
      </main>
      <Footer />
      <ScrollReveal />
    </>
  );
}
