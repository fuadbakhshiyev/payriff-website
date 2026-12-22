import { Docs } from "@/components/home/docs";
import { Functionality } from "@/components/home/functionality";
import { Hero } from "@/components/home/hero";
import { Products } from "@/components/home/products";
import { Solutions } from "@/components/home/solutions";
import { AppBanner } from "@/components/site/app-banner";
import { Faq } from "@/components/site/faq";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="flex flex-col gap-12 overflow-x-clip pb-12 lg:gap-32 lg:pb-32">
        <Hero />
        <Functionality />
        <Products />
        <Solutions />
        <Docs />
        <Faq />
        <AppBanner />
      </main>
      <Footer />
      <ScrollReveal />
    </>
  );
}
