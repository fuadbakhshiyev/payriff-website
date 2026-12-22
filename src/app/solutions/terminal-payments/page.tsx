import type { Metadata } from "next";
import { InvoiceChat } from "@/components/solutions/terminal-payments/chat";
import { TerminalHero } from "@/components/solutions/terminal-payments/hero";
import { Keypad } from "@/components/solutions/terminal-payments/keypad";
import { ArtStage } from "@/components/solutions/shared/art-stage";
import { HowItWorks } from "@/components/solutions/shared/how-it-works";
import { AppBanner } from "@/components/site/app-banner";
import { Faq } from "@/components/site/faq";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { LiveWaves } from "@/components/ui/live-waves";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export const metadata: Metadata = {
  title: "Terminal Payments",
  description:
    "A feature that allows customers to pay business invoices with cash or cards at physical self-service kiosks using a simple invoice code.",
};

const faq = [
  {
    question: "What is the Terminal Payments feature and how does it work?",
    answer:
      "Payriff’s Terminal Payments feature allows merchants to accept payments through physical self-service kiosks, such as eManat and MilliÖn, alongside standard POS channels. Once a merchant creates an invoice in the Dashboard, a unique invoice code is generated and shared with the customer. The customer can then visit any supported terminal, enter the code, and complete the payment.",
  },
  {
    question: "Do I need separate contracts with eManat and MilliÖN?",
    answer:
      "No. You do not need to sign separate contracts with each terminal provider. By signing a single merchant agreement with Payriff, your business automatically gains access to payment acceptance across both eManat and MilliÖN terminal networks.",
  },
  {
    question: "Does the customer need a bank card or mobile app to pay at a terminal?",
    answer:
      "Customers do not need a bank card, mobile application, or active internet connection to complete a terminal payment. They simply visit any supported eManat, MilliÖN, or Payriff kiosk, enter the invoice code provided by the merchant, and complete the payment.",
  },
  {
    question: "Can terminal payments be integrated directly with my platform via API?",
    answer:
      "Yes. Payriff provides an API integration flow that connects your internal system directly to terminal networks. By integrating the API, Payriff manages the underlying integration with eManat and MilliÖN on your behalf, allowing end users to make payments at kiosks using their Customer ID without the need for manual invoice code distribution.",
  },
  {
    question: "What hardware POS options are available for in-person terminal payments?",
    answer:
      "Payriff supports flexible in-person POS options, including certified Android SmartPOS terminals, Android mPOS setups using standard smartphones with card readers, and Tap to Pay on iPhone. These solutions enable merchants to accept contactless payments with cards, Apple Pay, and Google Pay without purchasing traditional fixed POS terminals.",
  },
];

export default function TerminalPaymentsPage() {
  return (
    <>
      <Header />
      <main className="relative isolate flex flex-col gap-12 overflow-x-clip pb-12 lg:gap-32 lg:pb-32">
        <div className="absolute inset-x-0 top-0 -z-10 hidden h-[1714px] overflow-hidden lg:block">
          <LiveWaves src="/solutions/shared/waves.svg" className="inset-x-0 top-[268px] h-[1447px]" />
        </div>
        <TerminalHero
          title="Terminal Payments"
          lead="A feature that allows customers to pay business invoices with cash or cards"
          rest="at physical self-service kiosks using a simple invoice code."
        />
        <div className="contents lg:[&_h2]:tracking-[-0.06em]">
          <HowItWorks
            lead="Generate unique invoice codes and collect cash payments at"
            rest="physical kiosks such as eManat or MilliÖn."
            cards={[
              {
                title: "Code Generation",
                text: "The merchant generates a unique payment code from the Dashboard and instantly shares it with the customer.",
                art: (
                  <ArtStage width={630} height={474} scale={0.519}>
                  <InvoiceChat />
                </ArtStage>
                ),
              },
              {
                title: "Kiosk Checkout",
                text: "The customer enters the code at any eManat or MilliÖn self-service kiosk to complete the payment.",
                art: (
                  <ArtStage width={434} height={434} scale={0.691} className="mt-[25px] lg:mt-[38px]">
                  <Keypad />
                </ArtStage>
                ),
              },
            ]}
          />
        </div>
        <Faq items={faq} />
        <AppBanner />
      </main>
      <Footer />
      <ScrollReveal />
    </>
  );
}
