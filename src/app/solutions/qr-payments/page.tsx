import type { Metadata } from "next";
import Image from "next/image";
import { PaymentForm } from "@/components/solutions/qr-payments/payment-form";
import { ArtStage } from "@/components/solutions/shared/art-stage";
import { SolutionPage } from "@/components/solutions/shared/solution-page";

export const metadata: Metadata = {
  title: "QR Payments",
  description:
    "From physical retail counters and home deliveries to printed flyers, let customers scan and pay in seconds using standard cards, Apple Pay, or Google Pay.",
};

const faq = [
  {
    question: "What is the difference between Static and Dynamic QR?",
    answer:
      "Dynamic QRs have a fixed price built-in, while Static QRs let customers enter their own payment amount on a secure page after scanning",
  },
  {
    question: "Is physical POS hardware required?",
    answer:
      "No. You do not need physical terminals; displaying a printed or digital QR code is fully sufficient to accept payments.",
  },
  {
    question: "How do customers pay?",
    answer:
      "They scan the QR code with their phone and pay instantly on a secure page using cards, Apple Pay, or Google Pay.",
  },
  {
    question: "How does a merchant generate a QR code?",
    answer:
      "Go to the Applications page in your Dashboard, click the three-dot menu next to your app, and select \"Create QR Code\".",
  },
  {
    question: "Which payment methods are supported for QR payments?",
    answer:
      "Customers can pay through Payriff QR codes using local or international Visa and Mastercard cards, Apple Pay, Google Pay, and supported local payment methods available through Payriff’s hosted checkout, such as BirPay and ABB Pay.",
  },
];

export default function QrPaymentsPage() {
  return (
    // This heading is set tighter in Figma.
    <div className="lg:[&_main>section:nth-of-type(2)_h2]:tracking-[-0.05em]">
      <SolutionPage
        hero={{
          wide: true,
          title: "QR Payments",
          lead: "From physical retail counters and home deliveries to printed flyers,",
          rest: "let customers scan and pay in seconds using standard cards, Apple Pay, or Google Pay.",
          path: "payriff/dashboard/qrpayments",
          screen: { src: "/solutions/qr-payments/screen.webp", alt: "Payriff dashboard with the list of QR payments" },
        }}
        how={{
          lead: "QR codes",
          rest: "make your digital payments faster, highly secure, and completely hardware-free",
          cards: [
            {
              title: "Merchant Generates the QR",
              text: "The merchant logs into the dashboard, enters the recipient’s card number, and specifies the transfer amount.",
              art: (
                <ArtStage width={360} height={328} scale={0.756}>
                  <Image src="/solutions/qr-payments/details.webp" alt="QR details window with the code and its actions" fill sizes="360px" />
                </ArtStage>
              ),
            },
            {
              title: "Instant Delivery",
              text: "Payriff instantly routes the transfer directly to the recipient's card balance in minutes",
              art: (
                <ArtStage width={350} height={398} scale={0.754}>
                  <PaymentForm />
                </ArtStage>
              ),
            },
          ],
        }}
        faq={faq}
      />
    </div>
  );
}
