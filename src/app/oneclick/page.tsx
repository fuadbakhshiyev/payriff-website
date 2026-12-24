import type { Metadata } from "next";
import Image from "next/image";
import { BindingDemo, ChooseCardDemo, OtpDemo } from "@/components/products/oneclick-demos";
import { ProductHero, type Stat } from "@/components/products/product-hero";
import { FannedCards, ProductIntro, type FanCard } from "@/components/products/product-intro";
import css from "@/components/products/products.module.css";
import { Steps } from "@/components/products/steps";
import { AppBanner } from "@/components/site/app-banner";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { LiveWaves } from "@/components/ui/live-waves";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { auth, external } from "@/lib/site";

const ACCENT = "#2983f2";
const text = "Save card details securely during the first purchase to checkout instantly next time with a single click";

export const metadata: Metadata = { title: "Oneclick", description: `${text}.` };

const stats: Stat[] = [
  { label: "Seamless 1Click Checkouts:", value: "1,000,000+" },
  { label: "Average Payment Speed:", value: "~4.2 sec" },
  { label: "Repeat Customer Volume:", value: "800,000+" },
  { label: "Number of Saved Cards:", value: "600,000+" },
];

const cards: FanCard[] = [
  {
    title: "Encrypted Card Vault",
    text: "Securely encrypt and save card details during checkout for fast, convenient future purchases.",
    icon: "/oneclick/card-search.svg",
    image: { src: "/oneclick/hand-1.webp", width: 546, height: 639 },
  },
  {
    title: "Phone Number Checkout",
    text: "Complete payments quickly and securely using your phone number instead of entering card details.",
    icon: "/oneclick/sim.svg",
    image: { src: "/oneclick/hand-2.webp", width: 473, height: 624 },
  },
  {
    title: "One-Tap SMS Security",
    text: "Authorize and complete payments in seconds with a secure SMS verification code.",
    icon: "/oneclick/chat.svg",
    image: { src: "/oneclick/hand-3.webp", width: 543, height: 644 },
  },
];

export default function OneclickPage() {
  return (
    <>
      <Header />
      <main className="flex flex-col gap-12 overflow-x-clip pb-12 lg:gap-32 lg:pb-32">
        <ProductHero
          title="Save your card, pay in one click."
          text={text}
          className="bg-linear-to-b from-[#2983f2] to-[#0168ce]"
          textTop="lg:top-[178px]"
          stats={stats}
          background={
            <LiveWaves
              src="/oneclick/hero-waves.svg"
              className="top-0 left-1/2 -z-10 h-[500px] w-[753px] min-w-full -translate-x-1/2 lg:h-[940px] lg:w-[1416px]"
            />
          }
        >
          <div className="absolute top-[265px] left-1/2 origin-top-left scale-[.543] lg:top-[341px] lg:scale-100">
            <div className={`absolute top-0 left-[-198px] w-[396px] ${css.rise}`}>
              <Image
                src="/oneclick/phone.webp"
                alt="1click checkout on a phone: $10.00 paid with a saved Visa card"
                width={792}
                height={1198}
                sizes="396px"
                loading="eager"
                className={css.float}
              />
            </div>
          </div>
        </ProductHero>
        <ProductIntro
          logo={{ src: "/oneclick/logo.svg", alt: "1click", width: 200, height: 66, className: "h-8 w-auto self-start lg:h-[66px]" }}
          lead="A secure saved-card payment method that"
          rest="makes repeat purchases faster and more convenient on the Payriff platform."
          rows={[
            ["Feature", "Saved-card payment method"],
            ["Security", "PCI DSS Level 1 tokenization with OTP verification"],
            ["Speed", "Instant 1-click checkout"],
            ["Integration", "Built-in hosted checkout with no separate setup required"],
          ]}
          docsHref={external.docs}
          className="lg:gap-16"
          docsClassName="lg:h-14"
          accent={ACCENT}
        />
        <FannedCards cards={cards} />
        <Steps
          accent={ACCENT}
          lead="Instant repeat purchases."
          rest="Customers check out in seconds by securely linking their cards to their phone numbers"
          steps={[
            {
              title: "Mobile Number Binding",
              text: "Securely link and save your card to your phone number for effortless future access",
              waves: "bottom",
              demo: <BindingDemo />,
            },
            {
              title: "Instant OTP Verification",
              text: "Authorize and complete payments in seconds with a secure OTP sent directly to your phone.",
              demo: <OtpDemo />,
            },
            {
              title: "Multi-Card Selection",
              text: "Choose your preferred card instantly at checkout without re-entering card details.",
              waves: "top",
              demo: <ChooseCardDemo />,
            },
          ]}
          cta={{ label: "Get started", href: auth.signup }}
        />
        <AppBanner />
      </main>
      <Footer />
      <ScrollReveal />
    </>
  );
}
