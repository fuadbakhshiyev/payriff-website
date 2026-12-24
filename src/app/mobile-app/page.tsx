import type { Metadata } from "next";
import Image from "next/image";
import { Counter, InvoiceDemo, PayoutDemo, RevenueDemo } from "@/components/products/app-demos";
import { AppFeatures } from "@/components/products/app-features";
import { GlassLink, ProductHero, WhiteLink } from "@/components/products/product-hero";
import css from "@/components/products/products.module.css";
import { Steps } from "@/components/products/steps";
import { AppBanner } from "@/components/site/app-banner";
import { Faq } from "@/components/site/faq";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { LiveWaves } from "@/components/ui/live-waves";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { auth, external } from "@/lib/site";

const text = "Manage payments, monitor transactions, and issue invoices directly from your smartphone.";

export const metadata: Metadata = { title: "Mobile app", description: text };

export default function MobileAppPage() {
  return (
    <>
      <Header />
      <main className="flex flex-col gap-12 overflow-x-clip pb-12 lg:gap-32 lg:pb-32">
        <ProductHero
          title={"Manage Your Business On\u00a0the\u00a0Go"}
          text={text}
          className="bg-night"
          textTop="lg:top-[122px]"
          actions={
            <>
              <GlassLink href={external.docs}>Documentation</GlassLink>
              <WhiteLink href={auth.signup}>Get started</WhiteLink>
            </>
          }
          background={
            <LiveWaves
              src="/mobile-app/hero-waves.svg"
              className="top-0 left-1/2 -z-10 h-[500px] w-[753px] min-w-full -translate-x-1/2 lg:h-[940px] lg:w-[1416px]"
            />
          }
        >
          <div className="absolute top-[301px] left-1/2 origin-top-left scale-[.46] lg:top-[432px] lg:scale-100">
            <div className={`absolute top-[90px] left-[53px] w-[247px] max-lg:hidden ${css.rise} ${css.late}`}>
              <Counter to={200} className="text-[40px]/[49px] font-semibold" />
              <p className="mt-1 text-sm/5">Downloaded and trusted by users worldwide.</p>
            </div>
            <div className={`absolute top-[230px] left-[-42px] w-[343px] ${css.rise} ${css.late}`}>
              <Image src="/mobile-app/phone-stats.webp" alt="Payriff app: revenue chart" width={687} height={557} sizes="343px" loading="eager" />
            </div>
            <div className={`absolute top-0 left-[-301px] w-[334px] ${css.rise}`}>
              <Image
                src="/mobile-app/phone-wallet.webp"
                alt="Payriff app: wallet balance and quick actions"
                width={668}
                height={1017}
                sizes="334px"
                loading="eager"
                className={css.float}
              />
            </div>
          </div>
        </ProductHero>
        <Steps
          accent="var(--color-brand)"
          lead="A complete financial dashboard and billing toolkit,"
          rest="packaged into a secure mobile experience."
          steps={[
            {
              title: "Real-Time Balance Monitoring",
              text: "Track your live balance and transaction history instantly from a single screen.",
              waves: "bottom",
              demo: <RevenueDemo />,
            },
            {
              title: "On-the-Go Invoicing",
              text: "Generate and share secure payment links directly from your smartphone.",
              demo: <InvoiceDemo />,
            },
            {
              title: "Instant Mobile Payouts",
              text: "Request withdrawals to your bank account or make instant wallet-to-wallet transfers.",
              waves: "top",
              demo: <PayoutDemo />,
            },
          ]}
          cta={{ label: "Learn more", href: external.docs }}
        />
        <AppFeatures />
        <Faq />
        <AppBanner />
      </main>
      <Footer />
      <ScrollReveal />
    </>
  );
}
