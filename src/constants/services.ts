export type Service = {
  id: string;
  title: string;
  shortTitle: string;
  slug: string;
  tagline: string;
  description: string;
  longDescription: string;
  icon: string;
  price: string;
  priceNote?: string;
  features: string[];
  highlights: string[];
  seoKeywords: string[];
  schema: {
    serviceType: string;
    areaServed: string;
  };
};

export const SERVICES: Service[] = [
  {
    id: "self-assessment",
    title: "Self Assessment Tax Returns",
    shortTitle: "Self Assessment",
    slug: "self-assessment",
    tagline: "Stress-Free HMRC Tax Returns Filed On Time, Every Time",
    description:
      "We handle your entire Self Assessment tax return — from gathering documents to HMRC submission. Fixed fee, no surprises.",
    longDescription:
      "Whether you're a sole trader, freelancer, landlord, or employee with additional income, our expert accountants handle your complete Self Assessment tax return. We ensure maximum tax efficiency, meet every HMRC deadline, and keep you compliant with Making Tax Digital requirements.",
    icon: "FileText",
    price: "From £150 + VAT",
    priceNote: "Price depends on complexity. Landlords from £200+VAT.",
    features: [
      "Complete HMRC Self Assessment preparation",
      "Tax computation and optimisation",
      "Employment income & expenses",
      "Rental income (property landlords)",
      "Capital gains tax calculations",
      "Foreign income declarations",
      "Pension income and contributions",
      "Gift Aid and charitable donations",
      "Making Tax Digital (MTD ITSA) compliance from April 2026",
      "HMRC correspondence management",
      "Deadline reminders and proactive filing",
      "HMRC investigation support",
    ],
    highlights: [
      "HMRC deadline: 31 January",
      "Penalties avoided with proactive filing",
      "MTD ITSA ready for 2026",
      "Tax review on every return",
    ],
    seoKeywords: [
      "self assessment tax return UK",
      "HMRC self assessment Harrow",
      "self assessment accountant London",
      "sole trader tax return",
      "freelancer tax return UK",
    ],
    schema: {
      serviceType: "Tax Preparation",
      areaServed: "United Kingdom",
    },
  },
  {
    id: "payroll",
    title: "Payroll Services & RTI Filing",
    shortTitle: "Payroll",
    slug: "payroll",
    tagline: "Accurate, HMRC-Compliant Payroll for UK Businesses",
    description:
      "End-to-end payroll management including RTI submissions, payslips, P60s, P11Ds, auto-enrolment, and HMRC compliance.",
    longDescription:
      "Our fully managed payroll service takes the complexity out of paying your employees. From monthly RTI submissions to auto-enrolment pension management, we handle every aspect of UK payroll so you can focus on running your business. We serve businesses from 1 to 100+ employees.",
    icon: "Users",
    price: "From £25 + VAT/month",
    priceNote: "Per payroll run. Discounts for larger payrolls.",
    features: [
      "Monthly, weekly, or fortnightly payroll runs",
      "RTI (Real Time Information) submissions to HMRC",
      "Payslip generation (digital & print-ready)",
      "P60 end-of-year certificates",
      "P11D benefits-in-kind reporting",
      "P45 leavers processing",
      "Auto-enrolment pension management",
      "Statutory payments (SMP, SSP, SPP)",
      "PAYE settlement agreements",
      "CIS (Construction Industry Scheme) payroll",
      "Director salary and dividend planning",
      "Year-end payroll reconciliation",
      "HMRC PAYE compliance checks",
      "Dedicated payroll manager",
    ],
    highlights: [
      "RTI filed every pay period",
      "Auto-enrolment compliant",
      "CIS payroll available",
      "Same-day emergency payroll",
    ],
    seoKeywords: [
      "payroll services UK",
      "payroll bureau Harrow",
      "RTI payroll filing",
      "auto enrolment payroll UK",
      "small business payroll London",
      "managed payroll service UK",
    ],
    schema: {
      serviceType: "Payroll Service",
      areaServed: "United Kingdom",
    },
  },
  {
    id: "limited-company",
    title: "Limited Company Accounting",
    shortTitle: "Limited Company",
    slug: "limited-company",
    tagline: "Complete Accounts Management for UK Limited Companies",
    description:
      "Full-service accounting for limited companies including annual accounts, Corporation Tax, Companies House filing, and dividend planning.",
    longDescription:
      "We provide a comprehensive accounting service for UK limited companies. Our fixed monthly fee covers everything from bookkeeping and management accounts to year-end accounts, Corporation Tax returns, and Companies House filings.",
    icon: "Building2",
    price: "From £75/month + VAT",
    priceNote: "All-inclusive monthly package. No hidden extras.",
    features: [
      "Annual statutory accounts preparation",
      "Corporation Tax return (CT600)",
      "Companies House confirmation statement",
      "Quarterly management accounts",
      "Director salary and dividend optimisation",
      "Bookkeeping and bank reconciliation",
      "VAT return preparation",
      "HMRC correspondence",
      "Company secretarial services",
      "Registered office address (optional)",
      "Payroll for directors and employees",
      "Year-end tax planning",
    ],
    highlights: [
      "One fixed monthly fee",
      "Dedicated named accountant",
      "All filings included",
      "Dividend optimisation",
    ],
    seoKeywords: [
      "limited company accountant UK",
      "company accounts Harrow",
      "corporation tax return UK",
      "small business accountant London",
    ],
    schema: {
      serviceType: "Accounting",
      areaServed: "United Kingdom",
    },
  },
  {
    id: "bookkeeping",
    title: "Bookkeeping & Accounts Management",
    shortTitle: "Bookkeeping",
    slug: "bookkeeping",
    tagline: "Real-Time Bookkeeping That Keeps Your Business Informed",
    description:
      "Professional bookkeeping services using cloud accounting software. Keep your records accurate and MTD-compliant.",
    longDescription:
      "Our bookkeeping service uses leading cloud accounting software to keep your financial records accurate, up-to-date, and ready for reporting. From bank reconciliation to management reports, we give you the visibility to make confident business decisions.",
    icon: "BookOpen",
    price: "From £50/month + VAT",
    priceNote: "Based on transaction volume.",
    features: [
      "Monthly bank reconciliation",
      "Sales and purchase ledger management",
      "Expense categorisation",
      "Management accounts",
      "Cloud accounting (Xero/QuickBooks/Sage)",
      "MTD-compliant digital records",
      "Supplier and customer reconciliation",
      "Cash flow reports",
      "VAT tracking",
    ],
    highlights: ["Cloud-based access 24/7", "MTD compliant", "Monthly reports", "Xero/QuickBooks integration"],
    seoKeywords: ["bookkeeping services UK", "cloud bookkeeping London", "Xero bookkeeper Harrow", "MTD bookkeeping"],
    schema: {
      serviceType: "Bookkeeping",
      areaServed: "United Kingdom",
    },
  },
  {
    id: "vat-returns",
    title: "VAT Returns & Compliance",
    shortTitle: "VAT Returns",
    slug: "vat-returns",
    tagline: "MTD-Compliant VAT Returns Filed Accurately and On Time",
    description:
      "VAT registration, return preparation, Making Tax Digital compliance, and HMRC submissions handled by experts.",
    longDescription:
      "Whether you're registering for VAT for the first time or need ongoing quarterly return filing, we ensure complete compliance with HMRC's Making Tax Digital requirements. We handle VAT registration, preparation, submission, and all correspondence.",
    icon: "Receipt",
    price: "From £75 per return + VAT",
    features: [
      "VAT registration with HMRC",
      "Quarterly VAT return preparation",
      "Making Tax Digital (MTD) compliant filing",
      "VAT scheme advice (Standard, Flat Rate, Cash)",
      "EC sales list (for international trade)",
      "VAT inspection support",
      "Deregistration when required",
      "Reverse charge VAT",
    ],
    highlights: ["MTD VAT compliant", "All VAT schemes", "Penalty avoidance", "HMRC direct filing"],
    seoKeywords: ["VAT returns UK", "Making Tax Digital VAT", "VAT accountant Harrow", "MTD VAT filing"],
    schema: {
      serviceType: "Tax Service",
      areaServed: "United Kingdom",
    },
  },
  {
    id: "corporation-tax",
    title: "Corporation Tax Returns (CT600)",
    shortTitle: "Corporation Tax",
    slug: "corporation-tax",
    tagline: "Expert CT600 Preparation and Filing for UK Companies",
    description:
      "Accurate Corporation Tax computation, CT600 filing, and tax planning to minimise your company's tax liability.",
    longDescription:
      "We prepare and file Corporation Tax returns (CT600) for UK limited companies, ensuring accurate tax computations, eligible relief claims, and timely HMRC submission. We also advise on R&D tax credits, capital allowances, and tax-efficient profit extraction.",
    icon: "TrendingUp",
    price: "Included in company packages",
    priceNote: "Or from £200+VAT standalone.",
    features: [
      "CT600 Corporation Tax return",
      "Tax computation preparation",
      "Capital allowances claims",
      "R&D tax credit assessment",
      "Loss relief planning",
      "iXBRL accounts tagging",
      "HMRC investigation support",
      "Tax payment planning",
    ],
    highlights: [
      "R&D credits assessed",
      "Capital allowances maximised",
      "Filed on time, every time",
      "Tax planning included",
    ],
    seoKeywords: [
      "corporation tax return UK",
      "CT600 filing",
      "company tax accountant London",
      "R&D tax credits UK",
    ],
    schema: {
      serviceType: "Tax Service",
      areaServed: "United Kingdom",
    },
  },
  {
    id: "landlord-tax",
    title: "Landlord & Property Tax Services",
    shortTitle: "Landlord Tax",
    slug: "landlord-tax",
    tagline: "Property Tax Experts for UK Landlords and Property Investors",
    description:
      "Specialist tax advice and self-assessment filing for landlords with buy-to-let, HMO, commercial, and overseas property.",
    longDescription:
      "Our specialist landlord tax service covers rental income tax returns, capital gains tax on property sales, Section 24 mortgage interest relief, and property incorporation advice. We ensure landlords pay the minimum legal tax and remain fully HMRC-compliant.",
    icon: "Home",
    price: "From £200 + VAT",
    priceNote: "For up to 3 properties. Additional properties from £50+VAT each.",
    features: [
      "Rental income self assessment filing",
      "Section 24 mortgage interest calculations",
      "Capital Gains Tax on property sales",
      "SDLT (Stamp Duty Land Tax) advice",
      "Multiple property portfolios",
      "HMO and furnished lettings",
      "Property business incorporation advice",
      "Non-UK resident landlord returns",
      "Overseas property income",
      "Allowable expense optimisation",
    ],
    highlights: [
      "Section 24 specialists",
      "CGT property planning",
      "Portfolio landlord expertise",
      "MTD ITSA ready",
    ],
    seoKeywords: [
      "landlord tax return UK",
      "buy to let tax accountant",
      "property tax Harrow",
      "rental income tax return",
      "capital gains tax property UK",
    ],
    schema: {
      serviceType: "Tax Service",
      areaServed: "United Kingdom",
    },
  },
  {
    id: "startup-accounting",
    title: "Startup & Business Formation",
    shortTitle: "Startup Accounting",
    slug: "startup-accounting",
    tagline: "Launch Your Business Right With Expert Accounting From Day One",
    description:
      "Company formation, tax registration, business planning support, and ongoing accounting for new UK businesses.",
    longDescription:
      "Starting a business is exciting — managing the paperwork shouldn't slow you down. We handle everything from Companies House registration to HMRC setup, helping you choose the right business structure, register for taxes, and set up accounting systems from the start.",
    icon: "Rocket",
    price: "From £299 + VAT",
    priceNote: "One-time setup fee. Monthly accounting from £75+VAT.",
    features: [
      "Company formation (Ltd, LLP, Sole Trader)",
      "Companies House registration",
      "HMRC registration (PAYE, VAT, Corporation Tax)",
      "Business bank account guidance",
      "Accounting software setup",
      "Initial bookkeeping setup",
      "Business structure advice",
      "Tax planning from day one",
      "Ongoing monthly accounting",
    ],
    highlights: ["Same-day company formation", "All HMRC registrations", "Software setup included", "Free initial consultation"],
    seoKeywords: [
      "startup accountant UK",
      "company formation accountant London",
      "new business accounting UK",
      "limited company setup UK",
    ],
    schema: {
      serviceType: "Business Service",
      areaServed: "United Kingdom",
    },
  },
];

export const getServiceBySlug = (slug: string): Service | undefined =>
  SERVICES.find((s) => s.slug === slug);
