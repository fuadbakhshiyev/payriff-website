import type { Metadata } from "next";
import { PolicyContent } from "@/components/privacy/policy-content";
import { PrivacyHero } from "@/components/privacy/privacy-hero";
import { Faq } from "@/components/site/faq";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How PayRiff may collect, retain, process, share and transfer your Personal Data when you visit our Site or use our Services.",
};

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="flex flex-col gap-12 overflow-x-clip pb-12 lg:gap-20 lg:pb-20">
        <PrivacyHero />
        <PolicyContent />
        <Faq />
      </main>
      <Footer />
      <ScrollReveal />
    </>
  );
}
