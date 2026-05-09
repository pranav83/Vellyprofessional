import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileCheck, AlertCircle } from "lucide-react";
import { ServicePageTemplate } from "@/components/sections/ServicePageTemplate";
import { generateMetadata as genMeta } from "@/lib/seo";
import { getServiceBySlug } from "@/constants/services";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = genMeta({
  title: "Self Assessment Tax Returns UK | From £150+VAT | Velly Pro",
  description:
    "Expert HMRC Self Assessment tax return service for sole traders, freelancers, landlords and employees with extra income. From £150+VAT. MTD ITSA ready. Deadline: 31 January.",
  keywords: [
    "self assessment tax return UK",
    "HMRC self assessment",
    "self assessment accountant",
    "sole trader tax return",
    "freelancer tax return",
    "landlord self assessment",
    "MTD ITSA 2026",
    "self assessment Harrow",
  ],
  canonical: "/services/self-assessment",
});

const service = getServiceBySlug("self-assessment")!;

const whoNeeds = [
  { group: "Sole Traders & Freelancers", desc: "Any self-employed income over £1,000" },
  { group: "Company Directors", desc: "Even if PAYE, directors must file" },
  { group: "Landlords", desc: "Any rental income, regardless of amount" },
  { group: "High Earners", desc: "Income over £100,000 in employment" },
  { group: "Multiple Income Sources", desc: "Savings, dividends, foreign income" },
  { group: "Capital Gains", desc: "Sale of property, shares, or assets" },
];

export default function SelfAssessmentPage() {
  return (
    <ServicePageTemplate service={service}>
      {/* MTD ITSA notice */}
      <section className="py-10 bg-pink-50 border-y border-amber-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex gap-5 items-start">
          <AlertCircle className="w-6 h-6 text-amber-600 shrink-0 mt-1" aria-hidden="true" />
          <div>
            <h2 className="font-bold text-amber-800 text-base mb-1">
              Making Tax Digital (MTD ITSA) — Mandatory from April 2026
            </h2>
            <p className="text-amber-700 text-sm leading-relaxed">
              From April 2026, sole traders and landlords with income over £50,000 must keep
              digital records and submit quarterly updates to HMRC. We are fully MTD ITSA ready
              and will handle this transition for all our clients at no extra cost.{" "}
              <Link href="/blog/mtd-itsa-guide-2026" className="font-semibold underline">
                Read our MTD guide â†’
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* Who needs self assessment */}
      <section className="section-padding bg-[#f8f9fc]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-black text-[#2d1b6b] mb-3 text-center">
            Do You Need to File a Self Assessment?
          </h2>
          <p className="text-center text-gray-500 mb-10 max-w-xl mx-auto">
            HMRC requires a Self Assessment return from anyone in the following situations:
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {whoNeeds.map(({ group, desc }) => (
              <div
                key={group}
                className="bg-white rounded-2xl p-5 border border-gray-100 hover:border-[#2d1b6b]/20 hover:shadow-sm transition-all"
              >
                <h3 className="font-bold text-[#2d1b6b] text-sm mb-1">{group}</h3>
                <p className="text-gray-500 text-sm">{desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <p className="text-gray-500 text-sm mb-4">
              Not sure if you need to file? We offer a free assessment.
            </p>
            <Button href="/contact" variant="primary" size="lg">
              Check My Situation — Free
            </Button>
          </div>
        </div>
      </section>

      {/* Submit CTA */}
      <section className="py-12 bg-white">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <FileCheck className="w-12 h-12 text-[#2d1b6b] mx-auto mb-4" aria-hidden="true" />
          <h2 className="text-2xl font-black text-[#2d1b6b] mb-3">
            Ready to Submit Your Self Assessment?
          </h2>
          <p className="text-gray-500 mb-6">
            Complete our online form in 3–5 minutes and we&apos;ll handle everything from there.
          </p>
          <Button href="/submit-self-assessment" variant="gold" size="xl" className="group">
            Submit Self Assessment Online
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </Button>
        </div>
      </section>
    </ServicePageTemplate>
  );
}
