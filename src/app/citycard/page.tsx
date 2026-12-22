import type { Metadata } from "next";
import Image from "next/image";
import { CityCardCta, cityCardLinks } from "@/components/products/citycard-cta";
import { BuyTicketDemo, PaymentDemo, ScanDemo } from "@/components/products/citycard-demos";
import { GlassLink, ProductHero, WhiteLink, type Stat } from "@/components/products/product-hero";
import { FannedCards, ProductIntro, type FanCard } from "@/components/products/product-intro";
import css from "@/components/products/products.module.css";
import { Steps } from "@/components/products/steps";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { external } from "@/lib/site";

const ACCENT = "#0067cd";

export const metadata: Metadata = {
  title: "CityCard",
  description:
    "The CityCard mobile app is your all-in-one tool for managing public transport. Buy tickets, check your balance, view ride history, and top up instantly.",
};

const stats: Stat[] = [
  { label: "Total Public Transit Rides:", value: "10,000,000+" },
  { label: "Active Commuters & Cardholders:", value: "3,000,000+" },
  { label: "Digital QR Passes Generated:", value: "5,000,000+" },
  { label: "Daily Commuters On the Move:", value: "200,000+" },
  { label: "Direct NFC In-App Top-Up:", value: "10,000,000+" },
];

const cards: FanCard[] = [
  {
    title: "Register in seconds",
    text: "Create your account instantly to start purchasing tickets, and managing your daily transit.",
    icon: "/citycard/login.svg",
    image: { src: "/citycard/hand-1.webp", width: 547, height: 639 },
  },
  {
    title: "Real-Time Balance Control",
    text: "Board public transit instantly with QR tickets or digital wallets.",
    icon: "/citycard/wallet.svg",
    image: { src: "/citycard/hand-2.webp", width: 464, height: 623 },
  },
  {
    title: "Transit control on one screen.",
    text: "Check your balance, top up online, view active QR tickets, and review your payment history.",
    icon: "/citycard/bus.svg",
    image: { src: "/citycard/hand-3.webp", width: 542, height: 644 },
  },
];

export default function CityCardPage() {
  return (
    <>
      <Header />
      <main className="flex flex-col gap-12 overflow-x-clip pb-12 lg:gap-32 lg:pb-32">
        <ProductHero
          title={"Everything you need, in\u00a0one\u00a0app"}
          text="Your ride, your wallet, your control."
          className="bg-linear-to-b from-[#0067cd] to-[#4392f3]"
          textTop="lg:top-[138px]"
          stats={stats}
          actions={
            <>
              <GlassLink href="#citycard-app">Download mobile app</GlassLink>
              <WhiteLink href={cityCardLinks.site}>Visit site</WhiteLink>
            </>
          }
          background={
            <div
              aria-hidden
              className="absolute top-[-30px] left-1/2 -z-10 aspect-[1536/1060] w-[817px] -translate-x-1/2 lg:top-[-60px] lg:w-[max(1536px,calc(100%+120px))]"
            >
              <Image src="/citycard/pattern.svg" alt="" fill className={css.sway} />
            </div>
          }
        >
          <div className="absolute top-[241px] left-1/2 origin-top-left scale-[.45] lg:top-[356px] lg:scale-100">
            <div className={`absolute top-[108px] left-[-57px] w-[442px] ${css.slideOut}`}>
              <Image
                src="/citycard/card.webp"
                alt="CityCard transport card"
                width={883}
                height={952}
                sizes="442px"
                loading="eager"
                className={`${css.float} ${css.floatSlow}`}
              />
            </div>
            <div className={`absolute top-0 left-[-392px] w-[687px] ${css.rise}`}>
              <Image
                src="/citycard/phone.webp"
                alt="CityCard app showing the balance and tickets"
                width={1374}
                height={1168}
                sizes="687px"
                loading="eager"
                className={css.float}
              />
            </div>
          </div>
        </ProductHero>
        <ProductIntro
          logo={{ src: "/citycard/logo.svg", alt: "CityCard", width: 200, height: 49, className: "h-8 w-auto self-start lg:h-[49px]" }}
          lead="The CityCard mobile app is your all-in-one tool for managing public transport."
          rest="Buy tickets, check your balance, view ride history, and top up instantly."
          rows={[
            ["Feature", "Contactless public transit payments"],
            ["Payment Methods", "Apple Pay, Google Pay, QR tickets, and NFC cards"],
            ["Management", "Instant top-ups, travel history, and ticket refunds"],
            ["Infrastructure", "AFC validators and a centralized transport ERP ecosystem"],
          ]}
          docsHref={external.docs}
          className="lg:gap-9"
          docsClassName="lg:h-12"
          accent={ACCENT}
        />
        <FannedCards cards={cards} />
        <Steps
          accent={ACCENT}
          lead="With the app, users can check their balance and"
          rest="top up anytime for seamless, uninterrupted public transport payments."
          steps={[
            {
              title: "Buy the ticket",
              text: 'Tap the "Buy Ticket" button in the app to prepare for your ride.',
              waves: "bottom",
              demo: <BuyTicketDemo />,
            },
            {
              title: "Make the payment",
              text: "Complete your transaction instantly using your preferred digital payment method.",
              demo: <PaymentDemo />,
            },
            {
              title: "Scan and go",
              text: "Activate your ticket through the app and easily scan the QR code at the validator.",
              waves: "top",
              demo: <ScanDemo />,
            },
          ]}
          cta={{ label: "Learn more", href: cityCardLinks.docs }}
        />
        <CityCardCta />
      </main>
      <Footer />
      <ScrollReveal />
    </>
  );
}
