import type { Metadata } from "next";
import { PageHero } from "@/components/pricing/page-hero";
import { Plans } from "@/components/pricing/plans";
import { Faq } from "@/components/site/faq";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

const description =
  "Choose a pricing plan that fits your business and get everything you need to accept and manage online payments.";

export const metadata: Metadata = { title: "Pricing", description };

export default function PricingPage() {
  return (
    <>
      <Header />
      <main className="flex flex-col gap-12 overflow-x-clip pb-12 lg:gap-32 lg:pb-32">
        <PageHero title="Pricing Built for Every Business" text={description} art="/pricing/safe.webp" />
        <Plans />
        <Faq />
      </main>
      <Footer />
      <ScrollReveal />
    </>
  );
}
