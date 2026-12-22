import type { Metadata } from "next";
import { InvoiceChat } from "@/components/solutions/shared/invoice-chat";
import { SolutionPage } from "@/components/solutions/shared/solution-page";
import { UploadDemo } from "@/components/solutions/shared/upload-demo";

export const metadata: Metadata = {
  title: "Bulk Invoice",
  description:
    "Generate and send thousands of payment links to your customers with just one click and a single file upload.",
};

const faq = [
  {
    question: "What is the Bulk Invoice feature and how does it work?",
    answer:
      "The Bulk Invoice feature allows merchants to generate and distribute thousands of individual payment links at once by uploading a single completed Excel template. Once the file is uploaded through the Merchant Dashboard, Payriff automatically generates and sends unique payment links and invoice codes to all listed recipients.",
  },
  {
    question: "How do I enable the Bulk Invoice feature on my account?",
    answer:
      "Bulk Invoice is a specialized Dashboard feature that requires manual activation. Merchants can contact Payriff Support to request activation, after which the feature becomes available in the Billing section of the Merchant Dashboard.",
  },
  {
    question: "What is the key difference between Bulk Invoice and Bulk Payout?",
    answer:
      "Bulk Invoice sends payment links to customers to collect incoming revenue, while Bulk Payout transfers funds directly from your merchant wallet to recipients’ card balances without requiring any payment action from the recipients.",
  },
  {
    question: "Is coding or technical integration required to use Bulk Invoice?",
    answer:
      "No. API integration or programming knowledge is not required. The entire process is managed through the Dashboard and an Excel spreadsheet, allowing non-technical team members to handle mass billing operations easily.",
  },
  {
    question: "How can I track the payment status of invoices generated in bulk?",
    answer:
      "Merchants can monitor every payment link in real time through the Billing and Invoices section of the Dashboard. The system tracks each invoice throughout its lifecycle, showing it as Pending while active, Paid once the customer completes the payment, or Expired when the payment deadline passes.",
  },
];

export default function BulkInvoicePage() {
  return (
    <SolutionPage
      hero={{
        title: "Bulk Invoice",
        lead: "Generate and send thousands of payment links",
        rest: "to your customers with just one click and a single file upload.",
        path: "payriff/dashboard/bulkinvoice",
        screen: { src: "/solutions/bulk-invoice/screen.webp", alt: "Payriff bulk invoice page with a list of uploaded invoice files" },
      }}
      how={{
        lead: "Upload your billing list and instantly dispatch",
        rest: "unique payment links to thousands of customers",
        cards: [
          {
            title: "Template Upload",
            text: "The merchant downloads the Excel template, enters customer details, invoice amounts, and due dates, and uploads the file to the Payriff Dashboard.",
            art: <UploadDemo />,
          },
          {
            title: "Automatic Dispatch",
            text: "Payriff instantly generates unique payment links for each recipient in the file and automatically dispatch them via SMS, email, or messenger.",
            art: <InvoiceChat />,
          },
        ],
      }}
      faq={faq}
    />
  );
}
