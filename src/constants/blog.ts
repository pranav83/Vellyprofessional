export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  tags: string[];
  author: string;
  featured: boolean;
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "mtd-itsa-guide-2026",
    title: "Making Tax Digital for Income Tax: Complete Guide for 2026",
    excerpt:
      "MTD ITSA becomes mandatory from April 2026 for self-employed and landlords earning over £50,000. Here's everything you need to know about digital records and quarterly submissions.",
    date: "2026-02-15",
    readTime: "8 min read",
    category: "Tax",
    tags: ["MTD", "Self Assessment", "HMRC", "Digital Tax"],
    author: "Keyur Shah",
    featured: true,
  },
  {
    slug: "tax-deadlines-2025-26",
    title: "HMRC Tax Deadlines 2025/26: Dates You Cannot Miss",
    excerpt:
      "A complete calendar of all HMRC tax deadlines for the 2025/26 tax year — self assessment, payroll, VAT, corporation tax, and Companies House filing dates.",
    date: "2026-01-10",
    readTime: "5 min read",
    category: "Deadlines",
    tags: ["Tax Deadlines", "HMRC", "Payroll", "VAT"],
    author: "Keyur Shah",
    featured: true,
  },
  {
    slug: "section-24-landlord-guide",
    title: "Section 24 Mortgage Interest Relief: What Landlords Must Know",
    excerpt:
      "Section 24 restricts mortgage interest tax relief for private landlords. Understand how it affects your tax bill and the strategies available to mitigate the impact.",
    date: "2025-11-05",
    readTime: "7 min read",
    category: "Property Tax",
    tags: ["Landlord", "Section 24", "Buy to Let", "Tax Planning"],
    author: "Keyur Shah",
    featured: true,
  },
  {
    slug: "director-salary-dividends-2026",
    title: "Optimal Director Salary and Dividends 2025/26",
    excerpt:
      "How much should you pay yourself as a company director? The most tax-efficient salary and dividend combination for 2025/26, fully explained.",
    date: "2025-10-15",
    readTime: "6 min read",
    category: "Tax Planning",
    tags: ["Limited Company", "Director Salary", "Dividends", "Tax Efficiency"],
    author: "Keyur Shah",
    featured: false,
  },
  {
    slug: "payroll-year-end-guide",
    title: "UK Payroll Year End 2025/26: P60, P11D and Employer Deadlines",
    excerpt:
      "Everything employers need to do at payroll year end — P60 distribution, P11D submission, final RTI submission, and HMRC reconciliation.",
    date: "2025-03-20",
    readTime: "6 min read",
    category: "Payroll",
    tags: ["Payroll", "P60", "P11D", "Year End"],
    author: "Keyur Shah",
    featured: false,
  },
  {
    slug: "sole-trader-vs-limited-company",
    title: "Sole Trader vs Limited Company: Which Is Right for You?",
    excerpt:
      "A practical comparison of sole trader and limited company structures — tax, liability, admin burden, and the earning threshold where incorporation makes sense.",
    date: "2025-09-01",
    readTime: "9 min read",
    category: "Business Advice",
    tags: ["Sole Trader", "Limited Company", "Business Structure", "Tax"],
    author: "Keyur Shah",
    featured: false,
  },
];

export const BLOG_CATEGORIES = [
  "All",
  "Tax",
  "Payroll",
  "Property Tax",
  "Tax Planning",
  "Business Advice",
  "Deadlines",
  "MTD",
];
