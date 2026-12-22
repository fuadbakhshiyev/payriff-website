import type { Metadata } from "next";
import Image from "next/image";
import { Merchants } from "@/components/solutions/wallet/merchants";
import { ArtStage } from "@/components/solutions/shared/art-stage";
import { SolutionPage } from "@/components/solutions/shared/solution-page";

export const metadata: Metadata = {
  title: "Wallet",
  description:
    "A digital account designed to consolidate your revenue and simplify platform payouts.",
};

const faq = [
  {
    question: "What is the Payriff Wallet?",
    answer:
      "It is your internal platform account that holds collected payment funds before they are transferred to your bank account.",
  },
  {
    question: "How do funds reach my Wallet?",
    answer:
      "As soon as a customer successfully completes a payment, the funds are immediately credited to your Wallet.",
  },
  {
    question: "Can I transfer money to another merchant?",
    answer:
      "Yes. You can make instant, OTP-secured transfers to another active Payriff wallet using their Merchant ID.",
  },
  {
    question: "How do I withdraw funds to my bank?",
    answer:
      "You can manually request a transfer of your available balance to your registered bank account directly from the Dashboard.",
  },
  {
    question: "Can I track separate balances for multiple projects?",
    answer:
      "Yes. If you operate multiple applications, the dashboard allows you to monitor separate wallet balances for each project.",
  },
];

export default function WalletPage() {
  return (
    <SolutionPage
      hero={{
        title: "Wallet",
        lead: "A digital account designed to consolidate",
        rest: "your revenue and simplify platform payouts.",
        path: "payriff/dashboard/wallet",
        screen: { src: "/solutions/wallet/screen.webp", alt: "Payriff wallet page with merchant balances and the transaction history" },
      }}
      how={{
        lead: "Monitor your live balance, manage collected funds, and",
        rest: "make instant platform-internal transfers.",
        cards: [
          {
            title: "Real-Time Balance Monitoring",
            text: "Instantly view your available balance, pending funds, and complete transaction history as payments are received.",
            art: (
              <ArtStage width={550} height={370} scale={0.542}>
                <Image src="/solutions/wallet/table.webp" alt="Wallet transaction history" fill sizes="550px" />
              </ArtStage>
            ),
          },
          {
            title: "Payouts & Wallet Transfers",
            text: "Securely transfer funds to another Payriff merchant Wallet using their Merchant ID, or request a bank payout directly from your available balance.",
            art: (
              <ArtStage width={442.5} height={407} scale={0.737}>
                <Merchants />
              </ArtStage>
            ),
          },
        ],
      }}
      faq={faq}
    />
  );
}
