import type { Metadata } from "next";
import { SelfAssessmentForm } from "@/components/forms/SelfAssessmentForm";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { CTA } from "@/components/sections/CTA";
import { generateMetadata as genMeta, buildServiceSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  FileCheck,
  Clock,
  Shield,
  CheckCircle,
  Phone,
} from "lucide-react";
import { COMPANY } from "@/constants/company";

export const metadata: Metadata = genMeta({
  title: "Submit Your Self Assessment Online | Velly Professional Services",
  description:
    "Submit your Self Assessment tax return request online in minutes. Our accountants handle everything from HMRC submission to tax optimisation. From £150+VAT.",
  keywords: [
    "submit self assessment",
    "online self assessment",
    "self assessment accountant UK",
    "HMRC tax return submission",
  ],
  canonical: "/submit-self-assessment",
});

const steps = [
  {
    icon: FileCheck,
    title: "Complete the form",
    desc: "Tell us about your income sources and tax year. Takes 3–5 minutes.",
  },
  {
    icon: Phone,
    title: "We contact you",
    desc: "We call or email within 1 business day to confirm details and our fixed fee.",
  },
  {
    icon: Shield,
    title: "Secure document upload",
    desc: "We send a secure link to upload your P60, invoices, and supporting documents.",
  },
  {
    icon: CheckCircle,
    title: "Filed with HMRC",
    desc: "We prepare, review with you, and file your return. Job done.",
  },
];

export default function SubmitSelfAssessmentPage() {
  const schema = buildServiceSchema({
    title: "Self Assessment Tax Return Service",
    description:
      "Professional HMRC Self Assessment tax return preparation and filing service for UK individuals, sole traders, and landlords.",
    price: "From £150 + VAT",
    url: "/submit-self-assessment",
    serviceType: "Tax Preparation",
  });

  return (
    <>
      <JsonLd data={schema} />

      {/* Hero section */}
      <section className="gradient-navy py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[{ label: "Submit Self Assessment", href: "/submit-self-assessment" }]}
            light
          />
          <div className="mt-6 max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#d91e8c] mb-3">
              Self Assessment
            </span>
            <h1 className="text-3xl md:text-5xl font-black text-white leading-tight">
              Submit Your Self
              <span className="block text-[#d91e8c]">Assessment Return</span>
            </h1>
            <p className="mt-4 text-white/75 text-lg max-w-xl">
              Complete the form below and we&apos;ll handle everything — from document collection
              to HMRC filing. Fixed fee, no surprises. Deadline: 31 January.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-white/80 text-sm">
                <Clock className="w-4 h-4 text-[#d91e8c]" aria-hidden="true" />
                1-day response guarantee
              </div>
              <div className="flex items-center gap-2 text-white/80 text-sm">
                <Shield className="w-4 h-4 text-[#d91e8c]" aria-hidden="true" />
                From £150 + VAT
              </div>
              <div className="flex items-center gap-2 text-white/80 text-sm">
                <CheckCircle className="w-4 h-4 text-[#d91e8c]" aria-hidden="true" />
                MTD ITSA ready
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-12 bg-[#f8f9fc]" aria-labelledby="how-it-works-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2
            id="how-it-works-heading"
            className="text-center text-xl font-bold text-[#2d1b6b] mb-8"
          >
            How It Works
          </h2>
          <ol className="grid grid-cols-2 md:grid-cols-4 gap-6" role="list">
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <li key={s.title} className="flex flex-col items-center text-center">
                  <div className="relative">
                    <div className="w-12 h-12 rounded-2xl bg-[#2d1b6b] flex items-center justify-center mb-3 shadow-md">
                      <Icon className="w-6 h-6 text-white" aria-hidden="true" />
                    </div>
                    <span className="absolute -top-2 -left-2 w-5 h-5 bg-[#d91e8c] text-white text-xs font-black rounded-full flex items-center justify-center" aria-hidden="true">
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="font-bold text-gray-800 text-sm mb-1">{s.title}</h3>
                  <p className="text-gray-400 text-xs leading-relaxed">{s.desc}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Form section */}
      <section className="py-16" aria-labelledby="form-heading">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6 md:p-10">
            <div className="mb-8">
              <h2
                id="form-heading"
                className="text-2xl font-black text-[#2d1b6b] mb-2"
              >
                Self Assessment Details
              </h2>
              <p className="text-gray-500 text-sm">
                All fields marked <span className="text-red-500">*</span> are required.
                We treat your data confidentially in accordance with our{" "}
                <a href="/privacy" className="text-[#2d1b6b] underline">
                  Privacy Policy
                </a>
                .
              </p>
            </div>
            <SelfAssessmentForm />
          </div>

          {/* Trust note */}
          <div className="mt-6 text-center">
            <p className="text-gray-400 text-sm">
              Prefer to speak to someone first?{" "}
              <a
                href={`tel:${COMPANY.contact.phone}`}
                className="text-[#2d1b6b] font-semibold hover:underline"
              >
                Call {COMPANY.contact.phone}
              </a>{" "}
              or{" "}
              <a
                href={COMPANY.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#2d1b6b] font-semibold hover:underline"
              >
                WhatsApp us
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <CTA variant="minimal" title="Questions About Your Tax Return?" subtitle="Call us, WhatsApp, or email — we're here to help with any query about your self assessment." />
    </>
  );
}
