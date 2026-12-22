import type { Metadata } from "next";
import { ConfirmPayout } from "@/components/solutions/payout/confirm-payout";
import { NewPayout } from "@/components/solutions/payout/new-payout";
import { ArtStage } from "@/components/solutions/shared/art-stage";
import { SolutionPage } from "@/components/solutions/shared/solution-page";

export const metadata: Metadata = {
  title: "Payout to Card",
  description:
    "Bypass traditional banking delays and send payouts directly from your wallet to the recipient’s card balance, with funds available within minutes.",
};

const faq = [
  {
    question: "What is Payriff's Payout to Card feature and how does it work?",
    answer:
      "Payout to Card allows merchants to transfer funds directly from their internal Payriff Wallet to any bank card. Merchants can initiate a transfer through the Payriff Dashboard or API by entering the recipient’s card number, payout amount, and reference description. The funds are processed through card networks and credited directly to the recipient’s card balance.",
  },
  {
    question: "Does the recipient need a Payriff account to receive a card payout?",
    answer:
      "No. The recipient does not need a Payriff account or active wallet. Funds can be transferred directly to any valid Visa or Mastercard bank card.",
  },
  {
    question: "How fast are funds transferred to the recipient’s card?",
    answer:
      "Card payouts are processed instantly, and funds typically reach the recipient’s card balance within a few minutes, depending on the recipient’s issuing bank.",
  },
  {
    question: "Can merchants send payouts to multiple cards simultaneously?",
    answer:
      "Yes. Payriff supports Bulk Payout, allowing merchants to transfer funds to thousands of cards through a single file upload. Merchants can download an Excel template, enter recipient card numbers and payout amounts, and upload the completed file to process the payouts in bulk. Bulk Payout must be enabled upon request by contacting Payriff Support.",
  },
  {
    question: "What are the primary business use cases for Payout to Card?",
    answer:
      "Payout to Card is ideal for businesses that need to send funds directly to recipients’ cards, including customer refunds, salary and wage payments, commissions and partner payouts, marketplace settlements, and prize or reward payouts.",
  },
];

export default function PayoutPage() {
  return (
    // This heading is set tighter in Figma.
    <div className="lg:[&_main>section:nth-of-type(2)_h2]:tracking-[-0.05em]">
      <SolutionPage
        hero={{
          wide: true,
          title: "Payout to Card",
          lead: "Bypass traditional banking delays and send payouts directly from",
          rest: "your wallet to the recipient’s card balance, with funds available within minutes.",
          path: "payriff/dashboard/payouts",
          screen: { src: "/solutions/payout/screen.webp", alt: "Payriff dashboard with the list of payouts" },
        }}
        how={{
          lead: "Discover how our payout system lets you transfer",
          rest: "funds from your business wallet to any Visa or Mastercard in two simple steps",
          cards: [
            {
              title: "Initiate the Transfer",
              text: "The merchant logs into the Dashboard, enters the recipient’s card number, and specifies the amount to transfer from the available wallet balance.",
              art: (
                <ArtStage width={260} height={340} scale={0.88} mid={0.95}>
                  <NewPayout />
                </ArtStage>
              ),
            },
            {
              title: "Instant Delivery",
              text: "They complete the transaction instantly using Apple Pay, Google Pay, or standard cards, and the merchant receives an instant confirmation",
              art: (
                <ArtStage width={300} height={427} scale={0.78} mid={0.95}>
                  <ConfirmPayout />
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
