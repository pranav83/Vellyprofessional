import type { Metadata } from "next";
import { Briefcase, MapPin, Clock, ChevronRight } from "lucide-react";
import { COMPANY } from "@/constants/company";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { generateMetadata as genMeta } from "@/lib/seo";

export const metadata: Metadata = genMeta({
  title: "Vacancies | Join the Team at Velly Professional Services",
  description:
    "Career opportunities at Velly Professional Services. Join a growing UK accountancy firm. View current vacancies and apply online.",
  canonical: "/vacancies",
});

const openRoles = [
  {
    title: "Junior Accountant",
    type: "Full-time",
    location: "Harrow, London (Hybrid)",
    salary: "£24,000–£30,000 per annum",
    description:
      "Support our senior team with bookkeeping, VAT returns, and client correspondence. AAT qualified or part-qualified preferred.",
    requirements: ["AAT Level 3/4 or equivalent", "Xero/QuickBooks experience", "Strong communication skills", "UK work authorisation"],
  },
];

const benefits = [
  "Competitive salary + performance bonus",
  "Flexible/hybrid working",
  "Study support for professional qualifications (ACCA/ACA)",
  "28 days holiday + bank holidays",
  "Modern cloud-based tools and software",
  "Direct mentorship from senior ACCA accountant",
  "Growing firm with career progression",
];

export default function VacanciesPage() {
  return (
    <>
      <section className="gradient-navy py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Vacancies", href: "/vacancies" }]} light />
          <div className="mt-6 max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-black text-white leading-tight">
              Join Our
              <span className="block text-[#d91e8c]">Growing Team</span>
            </h1>
            <p className="mt-4 text-white/75 text-lg">
              We&apos;re a growing accountancy firm looking for motivated people who share our
              commitment to client excellence. View our current openings below.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {openRoles.length > 0 ? (
            <>
              <h2 className="text-2xl font-black text-[#2d1b6b] mb-6">
                Current Openings ({openRoles.length})
              </h2>
              <ul className="space-y-5" role="list">
                {openRoles.map((role) => (
                  <li key={role.title}>
                    <article className="bg-white rounded-3xl border border-gray-200 shadow-sm p-7">
                      <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                        <div>
                          <h3 className="text-xl font-black text-[#2d1b6b]">{role.title}</h3>
                          <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-gray-500">
                            <span className="flex items-center gap-1">
                              <Briefcase className="w-4 h-4" aria-hidden="true" />
                              {role.type}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" aria-hidden="true" />
                              {role.location}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-4 h-4" aria-hidden="true" />
                              {role.salary}
                            </span>
                          </div>
                        </div>
                        <Button href={`mailto:${COMPANY.contact.email}?subject=Application: ${role.title}`} size="md" variant="primary">
                          Apply Now
                        </Button>
                      </div>
                      <p className="text-gray-600 text-sm mb-4">{role.description}</p>
                      <div>
                        <h4 className="font-bold text-gray-700 text-sm mb-2">Requirements:</h4>
                        <ul className="space-y-1">
                          {role.requirements.map((req) => (
                            <li key={req} className="flex items-center gap-2 text-sm text-gray-500">
                              <ChevronRight className="w-3.5 h-3.5 text-[#2d1b6b]" aria-hidden="true" />
                              {req}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </article>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <div className="text-center py-16">
              <Briefcase className="w-12 h-12 text-gray-200 mx-auto mb-4" aria-hidden="true" />
              <h2 className="text-xl font-bold text-gray-600 mb-2">No Current Vacancies</h2>
              <p className="text-gray-400 text-sm max-w-sm mx-auto">
                We don&apos;t have any open roles right now, but we&apos;re always interested in
                hearing from talented accountants.
              </p>
            </div>
          )}

          {/* Benefits */}
          <div className="mt-12 bg-[#f8f9fc] rounded-3xl p-8">
            <h2 className="text-xl font-black text-[#2d1b6b] mb-5">Why Work with Us?</h2>
            <ul className="grid sm:grid-cols-2 gap-3">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="w-2 h-2 rounded-full bg-[#d91e8c] shrink-0" aria-hidden="true" />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>

          {/* Speculative */}
          <div className="mt-8 bg-[#2d1b6b] rounded-3xl p-7 text-white">
            <h2 className="font-black text-lg mb-2">No Suitable Role Listed?</h2>
            <p className="text-white/70 text-sm mb-4">
              We&apos;re always keen to hear from motivated accounting professionals. Send us
              your CV and we&apos;ll keep it on file.
            </p>
            <Button
              href={`mailto:${COMPANY.contact.email}?subject=Speculative Application`}
              variant="outline"
              size="md"
            >
              Send Speculative CV
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
