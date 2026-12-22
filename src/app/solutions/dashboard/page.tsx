import type { Metadata } from "next";
import { ReportChart } from "@/components/solutions/dashboard/report-chart";
import { SolutionPage } from "@/components/solutions/shared/solution-page";
import { StatStack } from "@/components/solutions/shared/stat-stack";

export const metadata: Metadata = {
  title: "Dashboard",
  description:
    "Your central command center for financial health, transforming raw payment data into instant, actionable visibility.",
};

const stats = [
  { label: "Total refunded", value: "315", change: "-0.56%", up: false },
  { label: "Total revenue", value: "5,375.00 AZN", change: "+11.01%", up: true },
  { label: "Total Paid", value: "295", change: "+11.01%", up: true },
  { label: "Total declined", value: "20", change: "-0.56%", up: false },
];

const faq = [
  {
    question: "What is the main purpose of the Dashboard home screen?",
    answer:
      "It serves as your business’s central command center, providing real-time, aggregated visibility into your overall financial health through transaction data.",
  },
  {
    question: "What sales metrics can I track here?",
    answer:
      "You can instantly monitor Total Revenue (gross transaction volume), Total Paid (number of successful transactions), and Average Sale Amount.",
  },
  {
    question: "How does it track refunds and failed payments?",
    answer:
      "It highlights Total Refunded (returned funds) and Total Declined (failed payment attempts) to help you monitor transaction issues.",
  },
  {
    question: "Can I track sales trends over time?",
    answer:
      "Yes. The Revenue Chart visualizes your payment activity across daily, weekly, monthly, or yearly periods, helping you identify revenue growth trends over time.",
  },
  {
    question: "How do I view payment success rates?",
    answer:
      "The Payment Status Breakdown shows the distribution of paid, refunded, declined, and expired transactions at a glance.",
  },
];

export default function DashboardPage() {
  return (
    <SolutionPage
      hero={{
        title: "Dashboard",
        lead: "Your central command center for",
        rest: "financial health, transforming raw payment data into instant, actionable visibility.",
        path: "payriff/dashboard/dashboard",
        screen: { src: "/solutions/dashboard/screen.webp", alt: "Payriff dashboard with revenue, payment status and sales charts" },
      }}
      how={{
        lead: "Empower your business with a unified financial command center",
        rest: "that transforms transaction data into actionable insights on a live screen.",
        cards: [
          {
            title: "Real-Time Collection",
            text: "Instantly brings all incoming and outgoing payment data together on a single screen as transactions occur.",
            art: <ReportChart />,
          },
          {
            title: "Instant Analytics",
            text: "Transforms raw transaction data into key metrics such as revenue, paid transactions, refunds, and declines, with clean, real-time charts.",
            art: <StatStack stats={stats} />,
          },
        ],
      }}
      faq={faq}
    />
  );
}
