import type { Metadata } from "next";
import { ContactCards } from "@/components/contact/contact-cards";
import { ContactForm } from "@/components/contact/contact-form";
import { PageHero } from "@/components/pricing/page-hero";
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
        <PageHero
          title="Write to us or drop by the office"
          text="Ready to help your business grow faster? Let’s talk about how we can help."
          art="/contact/mailbox.webp"
          artClassName="max-sm:right-[-12px] max-sm:bottom-[205px] max-sm:left-auto max-sm:h-[250px] max-sm:w-[252px] max-sm:[mask-image:linear-gradient(#000_72%,transparent)]"
        />
        <ContactCards />
        <ContactForm />
        <Faq />
      </main>
      <Footer />
      <ScrollReveal />
    </>
  );
}
