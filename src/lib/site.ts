export type SiteLink = { label: string; href: string; description?: string };

/** The new screens check their fields but aren't connected to accounts; `current…` are the working ones. */
export const auth = {
  login: "/login",
  signup: "/signup",
  currentLogin: "https://dashboard.payriff.com/auth",
  currentSignup: "https://dashboard.payriff.com/auth?formType=signup",
};

export const external = {
  docs: "https://docs.payriff.com",
  apiDocs: "https://docs.payriff.com/authorization",
  appStore: "https://apps.apple.com/gb/app/payriff/id1643650171",
  googlePlay: "https://play.google.com/store/apps/details?id=com.payriff",
  productHunt: "https://www.producthunt.com/products/payriff",
  instagram: "https://www.instagram.com/payriff/",
  linkedin: "https://www.linkedin.com/company/payrifff",
  facebook: "https://www.facebook.com/PayRifff/",
};

export const solutions: Required<SiteLink>[] = [
  { label: "Dashboard", href: "/solutions/dashboard", description: "Live sales analytics, simplified." },
  { label: "Invoices", href: "/solutions/invoices", description: "Track billing in real time." },
  { label: "Create an invoice", href: "/solutions/create-an-invoice", description: "Share instant payment links." },
  { label: "Bulk invoice", href: "/solutions/bulk-invoice", description: "Send thousands of payment links." },
  { label: "Payout to card", href: "/solutions/payout", description: "Send funds directly to cards in minutes." },
  { label: "Transactions", href: "/solutions/transactions", description: "Audit sales and refund instantly." },
  { label: "QR Payments", href: "/solutions/qr-payments", description: "Scan and pay instantly." },
  { label: "Wallet", href: "/solutions/wallet", description: "Secure balance, easy withdrawals." },
  { label: "Delivery PayLink", href: "/solutions/delivery-paylink", description: "Pin coordinates, pay easily." },
  { label: "Terminal Payments", href: "/solutions/terminal-payments", description: "Accept cash at physical kiosks." },
];

export const products: Required<SiteLink>[] = [
  { label: "Oneclick", href: "/oneclick", description: "Save once. Check out instantly." },
  { label: "CityCard", href: "/citycard", description: "Tap and ride with ease." },
];

export const mobileApp: SiteLink = { label: "Mobile app", href: "/mobile-app" };

export const pages: SiteLink[] = [
  { label: "About us", href: "/about" },
  { label: "Resources", href: "/resources" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

export const footerColumns: { title: string; links: SiteLink[] }[] = [
  { title: "Solutions", links: solutions },
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Pricing", href: "/pricing" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy" },
    ],
  },
  { title: "Developed by Payriff", links: [mobileApp, ...products] },
  {
    title: "Documentation",
    links: [
      { label: "Resources", href: "/resources" },
      { label: "Payriff docs", href: external.docs },
      { label: "API Reference", href: external.apiDocs },
    ],
  },
];

export const faq = [
  {
    question: "What is Payriff?",
    answer:
      "PayRiff is a technology company that builds economic infrastructure over the internet. Regardless of revenue, all businesses, from new startups to large companies in the market, can use our online service to accept payments and manage finances. Our goal is to ensure the promotion of online payments in the country with innovative solutions",
  },
  {
    question: "What is Merchant Account?",
    answer:
      "If you’re a new business owner, you may be wondering what a merchant account is. A user account allows you to manage your business, process payments, and track transactions securely in one place.",
  },
  {
    question: "What currencies are supported for payments?",
    answer:
      "You can process domestic transactions in AZN and international transactions in USD and EUR.",
  },
  {
    question: "How can I accept payments?",
    answer:
      "A bank account and a valid Tax ID are required to create a Merchant Account. Once created, your Merchant Account allows you to accept payments, send invoices, and manage other transactions.",
  },
  {
    question: "Can payments be made with foreign cards?",
    answer:
      "Our system supports payments with all types of Visa and Mastercard cards.",
  },
];
