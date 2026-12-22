import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/contact-form";
import { ContactHero } from "@/components/contact/contact-hero";
import { AppBanner } from "@/components/site/app-banner";
import { Faq } from "@/components/site/faq";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export const metadata: Metadata = {
  title: "Contact",
  description: "Write to us or drop by the office. Let's talk about how we can help your business grow faster.",
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="flex flex-col gap-12 overflow-x-clip pb-12 lg:gap-32 lg:pb-32">
        <ContactHero />
        <ContactForm />
        <Faq />
        <AppBanner />
      </main>
      <Footer />
      <ScrollReveal />
    </>
  );
}
