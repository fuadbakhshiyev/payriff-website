import type { Metadata } from "next";
import { PageHero } from "@/components/pricing/page-hero";
import { DeveloperDocs } from "@/components/resources/developer-docs";
import { MerchantResources } from "@/components/resources/merchant-resources";
import { Faq } from "@/components/site/faq";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

const description = "Explore Payriff documentation, developer resources, APIs, and integration guides in one place.";

export const metadata: Metadata = { title: "Resources", description };

export default function ResourcesPage() {
  return (
    <>
      <Header />
      <main className="flex flex-col gap-12 overflow-x-clip pb-12 lg:gap-32 lg:pb-32">
        <PageHero title="Your Complete Guide to Payriff" text={description} art="/resources/folders.webp" />
        <MerchantResources />
        <DeveloperDocs />
        <Faq />
      </main>
      <Footer />
      <ScrollReveal />
    </>
  );
}
