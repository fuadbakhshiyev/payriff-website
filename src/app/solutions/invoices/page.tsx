import type { Metadata } from "next";
import { SolutionPage } from "@/components/solutions/shared/solution-page";
import { StatStack } from "@/components/solutions/shared/stat-stack";
import { StatusTable } from "@/components/solutions/invoices/status-table";

export const metadata: Metadata = {
  title: "Invoices",
  description:
    "Track, manage, and reconcile every customer payment link from a single, searchable ledger.",
};

const stats = [
  { label: "Annually", value: "$1,786", change: "-0.56%", up: false },
  { label: "All Invoices", value: "3241", change: "+11.01%", up: true },
  { label: "Weekly", value: "$480", change: "+11.01%", up: true },
  { label: "Monthly", value: "$3,664", change: "-0.56%", up: false },
];

const faq = [
  {
    question: "What is the primary purpose of the Invoices page?",
    answer:
      "It provides a centralized, searchable list of all payment links generated across your account.",
  },
  {
    question: "What do the different invoice statuses mean?",
    answer:
      "Pending means active and unpaid, Paid means the payment was successful, and Expired means the payment link has timed out.",
  },
  {
    question: "Can I generate invoices manually from this section?",
    answer:
      "Yes. You can use the Create an Invoice option to manually enter customer details, payment settings, and financial amounts, then instantly generate a payable checkout link.",
  },
  {
    question: "How do API-generated payment links appear here?",
    answer:
      "Any order or invoice created through Payriff’s REST API endpoints is automatically synchronized with this page, allowing non-technical team members to track them without checking backend logs.",
  },
  {
    question: "Can I filter and export my invoicing history?",
    answer:
      "Yes. You can search and filter invoices by transaction status, then export your complete invoicing history to help your accounting team reconcile revenue offline.",
  },
];

export default function InvoicesPage() {
  return (
    <SolutionPage
      hero={{
        title: "Invoices",
        lead: "Track, manage, and reconcile every customer payment link",
        rest: "from a single, searchable ledger.",
        path: "payriff/dashboard/invoices",
        screen: { src: "/solutions/invoices/screen.webp", alt: "Payriff invoices page with totals and a searchable list of payment links" },
      }}
      how={{
        lead: "Monitor the complete lifecycle of your invoices from",
        rest: "creation to successful payment verification.",
        cards: [
          {
            title: "Centralized Tracking",
            text: "Brings all payment links into one real-time view for easy monitoring and management.",
            art: <StatStack stats={stats} badge="bottom" />,
          },
          {
            title: "Real-Time Lifecycle Management",
            text: "Instantly monitors status transitions (Pending, Paid, Expired) as customers interact with their links.",
            art: <StatusTable />,
          },
        ],
      }}
      faq={faq}
    />
  );
}
