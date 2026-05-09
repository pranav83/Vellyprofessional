export type NavItem = {
  label: string;
  href: string;
  description?: string;
  children?: NavItem[];
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "Self Assessment",
        href: "/services/self-assessment",
        description: "HMRC tax returns from £150+VAT",
      },
      {
        label: "Payroll Services",
        href: "/services/payroll",
        description: "RTI payroll from £25/month+VAT",
      },
      {
        label: "Limited Company",
        href: "/services/limited-company",
        description: "Full company accounts from £75/month+VAT",
      },
      {
        label: "Bookkeeping",
        href: "/services/bookkeeping",
        description: "Monthly bookkeeping from £50/month+VAT",
      },
      {
        label: "VAT Returns",
        href: "/services/vat-returns",
        description: "MTD-compliant VAT filing",
      },
      {
        label: "Corporation Tax",
        href: "/services/corporation-tax",
        description: "CT600 preparation and filing",
      },
      {
        label: "Landlord Tax",
        href: "/services/landlord-tax",
        description: "Property income tax from £200+VAT",
      },
      {
        label: "Startup Accounting",
        href: "/services/startup-accounting",
        description: "Company formation and compliance",
      },
    ],
  },
  { label: "Packages", href: "/packages" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Vacancies", href: "/vacancies" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_LINKS = {
  services: [
    { label: "Self Assessment", href: "/services/self-assessment" },
    { label: "Payroll Services", href: "/services/payroll" },
    { label: "Limited Company Accounting", href: "/services/limited-company" },
    { label: "Bookkeeping", href: "/services/bookkeeping" },
    { label: "VAT Returns", href: "/services/vat-returns" },
    { label: "Corporation Tax", href: "/services/corporation-tax" },
    { label: "Landlord Tax", href: "/services/landlord-tax" },
    { label: "Startup Accounting", href: "/services/startup-accounting" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Our Team", href: "/about#team" },
    { label: "Packages & Pricing", href: "/packages" },
    { label: "Blog & Resources", href: "/blog" },
    { label: "Vacancies", href: "/vacancies" },
    { label: "Contact Us", href: "/contact" },
  ],
  resources: [
    { label: "Submit Self Assessment", href: "/submit-self-assessment" },
    { label: "Tax Deadlines 2025/26", href: "/blog/tax-deadlines-2025-26" },
    { label: "MTD Guide", href: "/blog/making-tax-digital-guide" },
    { label: "Payroll Calendar", href: "/blog/payroll-calendar" },
    { label: "Free Consultation", href: "/contact#consultation" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Cookie Policy", href: "/cookies" },
    { label: "Complaints Procedure", href: "/complaints" },
  ],
};
