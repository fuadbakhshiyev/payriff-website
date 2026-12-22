import type { Metadata } from "next";
import { InvoiceChat } from "@/components/solutions/shared/invoice-chat";
import { SolutionPage } from "@/components/solutions/shared/solution-page";
import { UploadDemo } from "@/components/solutions/shared/upload-demo";

export const metadata: Metadata = {
  title: "Create an Invoice",
  description:
    "Generate professional payment links instantly and accept secure card payments from your customers anywhere.",
};

const faq = [
  {
    question: "What details do I need to create an invoice?",
    answer:
      "You only need the customer's contact details, payment amount, currency, and any preferred security settings like link expiration.",
  },
  {
    question: "How do customers pay the invoice?",
    answer:
      "Customers open the payment link on any device and pay securely using Visa or Mastercard cards, Apple Pay, Google Pay, BirPay, or ABB Pay.",
  },
  {
    question: "Can I track the payment status?",
    answer:
      "Yes. The Invoices ledger in your Dashboard tracks payment statuses in real time, including Pending, Paid, and Expired.",
  },
  {
    question: "Can I send bulk invoices at scale?",
    answer:
      "Yes. Once activated by support, you can upload a single Excel template to automatically generate and send thousands of payment links.",
  },
  {
    question: "Is this invoicing service secure?",
    answer:
      "Yes. All transactions are processed in compliance with PCI DSS standards, and card details are securely tokenized rather than stored on your servers.",
  },
];

export default function CreateAnInvoicePage() {
  return (
    <SolutionPage
      hero={{
        title: "Create an Invoice",
        lead: "Generate professional payment links",
        rest: "instantly and accept secure card payments from your customers anywhere.",
        path: "payriff/dashboard/createaninvoice",
        screen: { src: "/solutions/create-an-invoice/screen.webp", alt: "Payriff form for a new invoice with customer details, payment settings and payment details" },
      }}
      how={{
        lead: "A seamless, secure invoicing flow designed to",
        rest: "simplify your billing and accelerate business cash flow.",
        cards: [
          {
            title: "Generate and Share",
            text: "Enter customer info, and payment amounts in your dashboard to instantly generate and share a dynamic payment link via SMS, email, or messenger.",
            art: <UploadDemo />,
          },
          {
            title: "Seamless Checkout",
            text: "The customer opens the secure hosted link and completes the transaction using their preferred card or digital wallet, updating your ledger in real time.",
            art: <InvoiceChat />,
          },
        ],
      }}
      faq={faq}
    />
  );
}
