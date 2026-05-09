export type PricingTier = {
  id: string;
  name: string;
  tagline: string;
  price: string;
  billingNote: string;
  highlight: boolean;
  badge?: string;
  features: string[];
  notIncluded?: string[];
  ctaLabel: string;
  ctaHref: string;
  targetAudience: string;
};

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "sole-trader",
    name: "Sole Trader",
    tagline: "Perfect for freelancers and self-employed",
    price: "£75",
    billingNote: "per month + VAT",
    highlight: false,
    features: [
      "Annual self assessment tax return",
      "Bookkeeping (up to 50 transactions/month)",
      "Bank reconciliation",
      "Expense advice and optimisation",
      "HMRC correspondence",
      "Deadline reminders",
      "Dedicated accountant",
      "Email & phone support",
      "Free initial consultation",
    ],
    notIncluded: ["VAT returns", "Payroll", "Corporation tax"],
    ctaLabel: "Get Started",
    ctaHref: "/contact",
    targetAudience: "Sole traders, freelancers, self-employed",
  },
  {
    id: "limited-company",
    name: "Limited Company",
    tagline: "Complete solution for UK limited companies",
    price: "£125",
    billingNote: "per month + VAT",
    highlight: true,
    badge: "Most Popular",
    features: [
      "Annual statutory accounts",
      "Corporation Tax return (CT600)",
      "Companies House confirmation statement",
      "Self assessment for one director",
      "Monthly bookkeeping (up to 100 transactions)",
      "VAT return (quarterly)",
      "Payroll for up to 2 employees",
      "Director salary & dividend optimisation",
      "HMRC correspondence",
      "Dedicated named accountant",
      "Phone, email & WhatsApp support",
      "Free initial consultation",
    ],
    ctaLabel: "Get Started",
    ctaHref: "/contact",
    targetAudience: "Owner-managed limited companies",
  },
  {
    id: "growth",
    name: "Growth",
    tagline: "For growing businesses with complex needs",
    price: "£225",
    billingNote: "per month + VAT",
    highlight: false,
    badge: "Best Value",
    features: [
      "Everything in Limited Company, plus:",
      "Monthly management accounts",
      "Cash flow forecasting",
      "Payroll for up to 10 employees",
      "Auto-enrolment pension management",
      "R&D tax credit assessment",
      "Capital allowances review",
      "Quarterly strategy calls",
      "P11D benefits reporting",
      "CIS returns (if applicable)",
      "Priority support (4-hour response)",
      "Annual tax planning session",
    ],
    ctaLabel: "Get Started",
    ctaHref: "/contact",
    targetAudience: "Growing companies, agencies, consultancies",
  },
];

export const STANDALONE_PRICES = [
  { service: "Self Assessment (Basic)", price: "£150 + VAT", note: "Employed income only" },
  { service: "Self Assessment (Standard)", price: "£200 + VAT", note: "Multiple income sources" },
  { service: "Self Assessment (Landlord)", price: "£200–£350 + VAT", note: "Based on property count" },
  { service: "VAT Return", price: "£75 + VAT", note: "Per return" },
  { service: "Payroll (per pay period)", price: "From £25 + VAT", note: "1–5 employees" },
  { service: "Company Formation", price: "£299 + VAT", note: "All-inclusive setup" },
  { service: "Corporation Tax (CT600)", price: "£200 + VAT", note: "Standalone only" },
  { service: "Bookkeeping", price: "From £50/month + VAT", note: "Transaction volume dependent" },
];
