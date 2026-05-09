export type FAQItem = {
  id: string;
  question: string;
  answer: string;
  category: "general" | "self-assessment" | "payroll" | "limited-company" | "pricing";
};

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: "f1",
    question: "Do I need to complete a Self Assessment tax return?",
    answer:
      "You need to complete a Self Assessment if you're self-employed, a sole trader, a company director, a landlord with rental income, or if you earned over £100,000 in PAYE employment. HMRC may also require it if you have untaxed income, foreign income, or capital gains. We can review your situation in a free consultation.",
    category: "self-assessment",
  },
  {
    id: "f2",
    question: "What is the Self Assessment tax deadline?",
    answer:
      "The online Self Assessment deadline is 31 January each year (for the tax year ending the previous 5 April). Paper returns must be filed by 31 October. We recommend filing at least 6 weeks early to avoid last-minute stress and penalties. We contact you proactively to gather documents well before the deadline.",
    category: "self-assessment",
  },
  {
    id: "f3",
    question: "What is Making Tax Digital (MTD) and how does it affect me?",
    answer:
      "Making Tax Digital (MTD) is HMRC's programme to digitise the UK tax system. From April 2026, MTD for Income Tax Self Assessment (MTD ITSA) becomes mandatory for self-employed and landlords with income over £50,000. This means keeping digital records and submitting quarterly updates to HMRC. We are fully MTD-compliant and will handle this transition for all our clients.",
    category: "self-assessment",
  },
  {
    id: "f4",
    question: "How much does payroll cost for small businesses?",
    answer:
      "Our payroll service starts at £25+VAT per month for 1–5 employees, covering monthly payroll runs, RTI submissions to HMRC, digital payslips, and P60s. Larger payrolls are priced competitively — contact us for a tailored quote. There are no hidden fees and the price is fixed monthly.",
    category: "payroll",
  },
  {
    id: "f5",
    question: "What is RTI and do I need it?",
    answer:
      "Real Time Information (RTI) is HMRC's system requiring employers to report payroll information on or before each pay date. If you pay any employees or directors (including yourself), you legally must submit RTI to HMRC. Failure to do so results in automatic penalties. We handle all RTI submissions as part of our payroll service.",
    category: "payroll",
  },
  {
    id: "f6",
    question: "Do I need an accountant for my limited company?",
    answer:
      "While not legally required, having an accountant is strongly recommended. Limited companies must file annual accounts with Companies House, a CT600 Corporation Tax return with HMRC, and a confirmation statement. Errors or late filing result in penalties. An accountant also helps you pay yourself tax-efficiently through salary and dividends.",
    category: "limited-company",
  },
  {
    id: "f7",
    question: "What is the difference between a sole trader and limited company?",
    answer:
      "A sole trader is the simplest structure — you and the business are the same legal entity, with no Companies House registration needed. A limited company is a separate legal entity offering limited liability protection. Limited companies are often more tax-efficient at higher profit levels due to lower Corporation Tax rates and dividend extraction. We can advise on the best structure for your situation.",
    category: "limited-company",
  },
  {
    id: "f8",
    question: "Are your fees fixed with no hidden costs?",
    answer:
      "Yes, absolutely. All our prices are fixed and agreed in advance. We will never send you a surprise invoice. If your needs change (e.g., more properties or employees), we'll discuss revised pricing with you before any work begins. Transparency is a core part of how we operate.",
    category: "pricing",
  },
  {
    id: "f9",
    question: "How quickly will you respond to my queries?",
    answer:
      "We guarantee a response within 1 business day for all client queries. In practice, most queries are answered the same day. We're available via phone, email, and WhatsApp — and for urgent matters, we offer out-of-hours support.",
    category: "general",
  },
  {
    id: "f10",
    question: "Can I switch to you from my current accountant?",
    answer:
      "Yes, switching to Velly Pro is straightforward. We handle the entire process — we'll contact your previous accountant on your behalf to obtain your records, notify HMRC of the agent change, and onboard you onto our systems. Most clients are fully set up within 5 working days.",
    category: "general",
  },
];
