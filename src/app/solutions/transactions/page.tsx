import type { Metadata } from "next";
import { RefundDialog } from "@/components/solutions/transactions/refund-dialog";
import { SolutionPage } from "@/components/solutions/shared/solution-page";
import { TransactionDetails } from "@/components/solutions/transactions/transaction-details";

export const metadata: Metadata = {
  title: "Transactions",
  description:
    "Audit, track, and manage every payment attempt with granular, real-time visibility across your entire transaction history.",
};

const faq = [
  {
    question: "What is the Transactions page used for?",
    answer:
      "It serves as a complete, real-time ledger of all payment events processed through your account, allowing you to audit individual payment attempts, manage refunds, and track transaction outcomes.",
  },
  {
    question: "What details are recorded for each transaction?",
    answer:
      "Each record includes a unique Transaction ID, amount, currency, final status, payment method (such as card or wallet), timestamp, and order or invoice reference.",
  },
  {
    question: "Can I issue refunds directly from the Transactions page?",
    answer:
      "Yes. You can initiate full or partial refunds for successful charges directly from the transactions list without leaving the page.",
  },
  {
    question: "How can I export my transaction data for offline accounting?",
    answer:
      "You can filter your transactions by date, status, or payment method, then download the filtered transaction history as an Excel or CSV financial report.",
  },
  {
    question: "Can I download official payment receipts?",
    answer:
      "Yes. You can easily download Payriff-generated payment or refund receipts for any specific transaction event directly from the dashboard.",
  },
];

export default function TransactionsPage() {
  return (
    <SolutionPage
      hero={{
        title: "Transactions",
        lead: "Audit, track, and manage every payment attempt",
        rest: "with granular, real-time visibility across your entire transaction history.",
        path: "payriff/dashboard/transactions",
        screen: { src: "/solutions/transactions/screen.webp", alt: "Payriff transactions page with totals and a filterable list of payments" },
      }}
      how={{
        lead: "A comprehensive ledger designed to",
        rest: "simplify transaction auditing, payment tracking, and financial reconciliation.",
        cards: [
          {
            title: "Live Event Logging",
            text: "Automatically collects all manually or API-generated payment links into a single, searchable list.",
            art: <TransactionDetails />,
          },
          {
            title: "Instant Actions & Reporting",
            text: "Search and filter your complete history to issue full or partial refunds and export reports to Excel for offline bookkeeping.",
            art: <RefundDialog />,
          },
        ],
      }}
      faq={faq}
    />
  );
}
