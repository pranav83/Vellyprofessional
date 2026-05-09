import type { Metadata } from "next";
import Link from "next/link";
import {
  CheckCircle,
  Users,
  Clock,
  Shield,
  FileText,
  CalendarCheck,
  TrendingUp,
  AlertTriangle,
  Star,
} from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { FAQ } from "@/components/sections/FAQ";
import { CTA } from "@/components/sections/CTA";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildServiceSchema, buildFAQSchema } from "@/lib/seo";
import { COMPANY } from "@/constants/company";
import { getServiceBySlug } from "@/constants/services";

export const metadata: Metadata = {
  title: "Payroll Services UK | RTI Filing, Auto-Enrolment & CIS | Velly Pro",
  description:
    "Fully managed payroll services for UK businesses. RTI submissions, payslips, P60, P11D, auto-enrolment pension management, CIS payroll. From £25/month+VAT. Based in Harrow, serving the UK.",
  keywords: [
    "payroll services UK",
    "payroll bureau UK",
    "RTI payroll filing",
    "auto enrolment payroll",
    "CIS payroll",
    "small business payroll UK",
    "managed payroll service",
    "payroll Harrow",
    "payroll London",
    "PAYE payroll UK",
    "P60 payroll UK",
    "P11D payroll service",
  ],
  alternates: { canonical: "https://vellypro.co.uk/services/payroll" },
  openGraph: {
    title: "Payroll Services UK | Velly Professional Services",
    description:
      "Fully managed payroll services — RTI, auto-enrolment, P60, CIS. From £25/month. Fixed fee, dedicated payroll manager.",
  },
};

const service = getServiceBySlug("payroll")!;

const payrollPackages = [
  {
    employees: "1–5 employees",
    price: "£25/month",
    note: "+ VAT",
    included: ["Monthly payroll run", "RTI submission", "Digital payslips", "P60 year end"],
  },
  {
    employees: "6–10 employees",
    price: "£45/month",
    note: "+ VAT",
    included: [
      "Monthly payroll run",
      "RTI submission",
      "Digital payslips",
      "P60 year end",
      "Auto-enrolment management",
    ],
    highlight: true,
  },
  {
    employees: "11–25 employees",
    price: "£75/month",
    note: "+ VAT",
    included: [
      "Monthly payroll run",
      "RTI submission",
      "Digital payslips",
      "P60 & P11D",
      "Auto-enrolment management",
      "PAYE settlement",
      "Dedicated payroll manager",
    ],
  },
];

const penalties = [
  { offence: "Late RTI submission", penalty: "£100–£400/month", severity: "medium" },
  { offence: "Incorrect PAYE payment", penalty: "Up to 100% of unpaid tax", severity: "high" },
  { offence: "Auto-enrolment non-compliance", penalty: "£400–£10,000/day", severity: "high" },
  { offence: "Late P11D submission", penalty: "£300 per employee", severity: "medium" },
  { offence: "Failure to file P60", penalty: "HMRC investigation risk", severity: "medium" },
];

const faqItems = [
  {
    question: "What is RTI payroll and why is it mandatory?",
    answer:
      "Real Time Information (RTI) requires UK employers to report payroll data to HMRC on or before every pay date. Introduced in 2013, it replaced the annual P35 return and applies to all employers regardless of size. Failure to submit RTI on time results in automatic monthly penalties from HMRC.",
  },
  {
    question: "How much does payroll cost for a small business?",
    answer:
      "Our payroll service starts at £25+VAT per month for 1–5 employees, covering the full monthly payroll run, RTI submission to HMRC, digital payslips, and P60 year-end certificates. Larger payrolls benefit from our discounted banded pricing. All fees are fixed and agreed in advance.",
  },
  {
    question: "Do you handle auto-enrolment pension management?",
    answer:
      "Yes. We manage the entire auto-enrolment process — from scheme setup and employee communications to ongoing contribution calculations and reporting to The Pensions Regulator. We work with NEST, Smart Pension, The People's Pension, and other approved providers.",
  },
  {
    question: "Can you handle CIS (Construction Industry Scheme) payroll?",
    answer:
      "Yes. We process CIS payroll for construction businesses, including contractor and subcontractor deduction calculations, monthly CIS returns to HMRC, and CIS statements for subcontractors. CIS payroll is available as an add-on to our standard payroll service.",
  },
  {
    question: "Can you take over payroll from our existing provider?",
    answer:
      "Yes, switching is straightforward. We collect all relevant information from your current payroll provider and take over from the next pay period. We handle the entire migration process and notify HMRC of the agent change on your behalf.",
  },
];

export default function PayrollPage() {
  const serviceSchema = buildServiceSchema({
    title: "Payroll Services UK",
    description: service.description,
    price: service.price,
    url: "/services/payroll",
    serviceType: "Payroll Service",
  });

  const faqSchema = buildFAQSchema(faqItems);

  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />

      {/* Hero */}
      <section className="gradient-navy py-16 md:py-24" aria-labelledby="payroll-hero-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: "Services", href: "/services" },
              { label: "Payroll Services", href: "/services/payroll" },
            ]}
            light
          />
          <div className="mt-6 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="gold" className="mb-4">
                Payroll Services UK
              </Badge>
              <h1
                id="payroll-hero-heading"
                className="text-4xl md:text-5xl font-black text-white leading-tight"
              >
                Fully Managed
                <span className="block text-[#d91e8c]">Payroll Services</span>
                for UK Businesses
              </h1>
              <p className="mt-5 text-white/75 text-lg leading-relaxed max-w-lg">
                Accurate HMRC-compliant payroll with RTI submissions, auto-enrolment, P60s, P11Ds,
                and dedicated payroll management. From £25/month+VAT. No contracts.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {["RTI Compliant", "Auto-Enrolment", "CIS Payroll", "Same-Day Emergency Payroll"].map(
                  (badge) => (
                    <span
                      key={badge}
                      className="text-xs text-white/80 bg-white/10 border border-white/20 px-3 py-1.5 rounded-full"
                    >
                      {badge}
                    </span>
                  )
                )}
              </div>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Button href="/contact" size="lg" variant="gold">
                  Get Payroll Quote
                </Button>
                <Button href="/contact#consultation" size="lg" variant="outline">
                  Free Consultation
                </Button>
              </div>
              <p className="mt-4 text-white/40 text-sm">
                Serving businesses across the UK · Based in Harrow, London
              </p>
            </div>

            {/* Key stats */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: "£0", label: "Setup fee", icon: Shield },
                { value: "RTI", label: "Filed every pay period", icon: FileText },
                { value: "1 Day", label: "Response guarantee", icon: Clock },
                { value: "100+", label: "Payrolls managed", icon: Users },
              ].map(({ value, label, icon: Icon }) => (
                <div
                  key={label}
                  className="glass-card rounded-2xl p-5 text-center"
                >
                  <Icon className="w-6 h-6 text-[#d91e8c] mx-auto mb-2" aria-hidden="true" />
                  <p className="text-2xl font-black text-white">{value}</p>
                  <p className="text-white/60 text-xs mt-1">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What's included */}
      <section className="section-padding bg-white" aria-labelledby="payroll-included-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#d91e8c]">
              Complete Service
            </span>
            <h2
              id="payroll-included-heading"
              className="text-3xl md:text-4xl font-black text-[#2d1b6b] mt-2"
            >
              Everything Included in Your Payroll Service
            </h2>
            <p className="text-gray-500 mt-4">
              No add-on charges, no surprise extras. Your fixed monthly fee covers the complete
              managed payroll service.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {service.features.map((feature) => (
              <div
                key={feature}
                className="flex items-start gap-3 p-4 rounded-2xl border border-gray-100 hover:border-[#2d1b6b]/20 hover:shadow-sm transition-all"
              >
                <CheckCircle
                  className="w-5 h-5 text-[#2d1b6b] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <span className="text-gray-700 text-sm font-medium">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="section-padding bg-[#f8f9fc]" aria-labelledby="payroll-pricing-heading">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#d91e8c]">
              Transparent Pricing
            </span>
            <h2
              id="payroll-pricing-heading"
              className="text-3xl font-black text-[#2d1b6b] mt-2"
            >
              Payroll Pricing for UK Businesses
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {payrollPackages.map((pkg) => (
              <div
                key={pkg.employees}
                className={`rounded-3xl p-6 flex flex-col ${
                  pkg.highlight
                    ? "bg-[#2d1b6b] text-white shadow-xl"
                    : "bg-white border border-gray-200"
                }`}
              >
                {pkg.highlight && (
                  <span className="text-xs font-bold bg-[#d91e8c] text-white px-3 py-1 rounded-full self-start mb-3">
                    Most Popular
                  </span>
                )}
                <h3
                  className={`font-bold text-lg mb-1 ${
                    pkg.highlight ? "text-white" : "text-[#2d1b6b]"
                  }`}
                >
                  {pkg.employees}
                </h3>
                <div className="my-3">
                  <span
                    className={`text-3xl font-black ${pkg.highlight ? "text-white" : "text-[#2d1b6b]"}`}
                  >
                    {pkg.price}
                  </span>
                  <span
                    className={`text-sm ml-1 ${pkg.highlight ? "text-white/70" : "text-gray-400"}`}
                  >
                    {pkg.note}
                  </span>
                </div>
                <ul className="space-y-2 flex-1">
                  {pkg.included.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CheckCircle
                        className={`w-4 h-4 shrink-0 ${
                          pkg.highlight ? "text-[#d91e8c]" : "text-[#2d1b6b]"
                        }`}
                        aria-hidden="true"
                      />
                      <span
                        className={`text-sm ${pkg.highlight ? "text-white/90" : "text-gray-600"}`}
                      >
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
                <Button
                  href="/contact"
                  variant={pkg.highlight ? "gold" : "secondary"}
                  size="md"
                  fullWidth
                  className="mt-6"
                >
                  Get Started
                </Button>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-400 text-sm mt-6">
            25+ employees?{" "}
            <Link href="/contact" className="text-[#2d1b6b] font-semibold hover:underline">
              Contact us for a custom quote
            </Link>
            . CIS payroll available as an add-on.
          </p>
        </div>
      </section>

      {/* Why RTI matters / penalty section */}
      <section className="section-padding bg-white" aria-labelledby="payroll-compliance-heading">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#d91e8c]">
                HMRC Compliance
              </span>
              <h2
                id="payroll-compliance-heading"
                className="text-3xl font-black text-[#2d1b6b] mt-2 mb-5"
              >
                The Cost of Getting Payroll Wrong
              </h2>
              <p className="text-gray-500 mb-6">
                HMRC payroll penalties are automatic and can accumulate rapidly. Our managed
                service ensures you are always compliant — RTI filed on time, auto-enrolment
                managed correctly, and all year-end returns submitted accurately.
              </p>
              <Button href="/contact" variant="primary" size="lg">
                Protect Your Business Today
              </Button>
            </div>
            <div>
              <table className="w-full text-sm" aria-label="HMRC payroll penalty table">
                <thead>
                  <tr className="text-left">
                    <th className="text-gray-600 font-semibold pb-3 pr-4">Offence</th>
                    <th className="text-gray-600 font-semibold pb-3">Penalty</th>
                  </tr>
                </thead>
                <tbody className="space-y-2">
                  {penalties.map((p) => (
                    <tr key={p.offence} className="border-t border-gray-100">
                      <td className="py-3 pr-4">
                        <div className="flex items-center gap-2">
                          <AlertTriangle
                            className={`w-4 h-4 shrink-0 ${
                              p.severity === "high" ? "text-red-500" : "text-orange-400"
                            }`}
                            aria-hidden="true"
                          />
                          <span className="text-gray-700 font-medium">{p.offence}</span>
                        </div>
                      </td>
                      <td className="py-3">
                        <span
                          className={`font-bold ${
                            p.severity === "high" ? "text-red-600" : "text-orange-500"
                          }`}
                        >
                          {p.penalty}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial spotlight */}
      <section className="py-12 bg-[#f8f9fc]" aria-label="Client testimonial">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="flex justify-center mb-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="w-5 h-5 text-[#d91e8c] fill-[#d91e8c]" aria-hidden="true" />
            ))}
          </div>
          <blockquote>
            <p className="text-gray-700 text-lg italic leading-relaxed">
              &ldquo;The payroll service is excellent. My staff are paid accurately every month,
              RTI is filed on time, and auto-enrolment is completely handled. Took so much stress
              off my plate. Worth every penny.&rdquo;
            </p>
            <footer className="mt-4">
              <cite className="not-italic font-semibold text-gray-800">Priya Sharma</cite>
              <span className="text-gray-400 text-sm"> · Restaurant Owner, Wembley</span>
            </footer>
          </blockquote>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black text-[#2d1b6b]">
              Payroll FAQs
            </h2>
          </div>
          <div className="space-y-3">
            {faqItems.map((item, i) => (
              <details
                key={i}
                className="group rounded-2xl border border-gray-200 hover:border-[#2d1b6b]/20 transition-colors"
              >
                <summary className="p-5 font-semibold text-gray-800 text-sm cursor-pointer list-none flex items-center justify-between gap-4">
                  {item.question}
                  <span className="text-[#2d1b6b] group-open:rotate-180 transition-transform text-lg leading-none" aria-hidden="true">
                    ›
                  </span>
                </summary>
                <p className="px-5 pb-5 text-gray-500 text-sm leading-relaxed">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title="Get a Free Payroll Quote Today"
        subtitle="Tell us your employee count and we'll give you a fixed monthly price within 24 hours. No obligation."
      />
    </>
  );
}
