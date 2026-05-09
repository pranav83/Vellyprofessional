import type { Metadata } from "next";
import { CheckCircle, Award, Users, Calendar, Heart } from "lucide-react";
import { COMPANY } from "@/constants/company";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { CTA } from "@/components/sections/CTA";
import { generateMetadata as genMeta, buildLocalBusinessSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = genMeta({
  title: "About Velly Professional Services | Expert UK Accountants Since 2012",
  description:
    "Learn about Velly Professional Services — founded in 2012 by Keyur Shah. We provide expert accountancy, payroll, and tax services to 500+ UK businesses with fixed fees and a personal approach.",
  canonical: "/about",
});

const values = [
  {
    icon: Heart,
    title: "Client-First Always",
    desc: "Every decision we make is filtered through one question: is this in our client's best interest?",
  },
  {
    icon: CheckCircle,
    title: "Transparency",
    desc: "Fixed fees, clear communication, and no jargon. You'll always know what we're doing and why.",
  },
  {
    icon: Award,
    title: "Excellence",
    desc: "We don't just file returns — we review every piece of work to ensure maximum accuracy and tax efficiency.",
  },
  {
    icon: Users,
    title: "Accessibility",
    desc: "Expert accountancy shouldn't be reserved for large companies. We make it available to every UK business.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={buildLocalBusinessSchema()} />

      <section className="gradient-navy py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "About Us", href: "/about" }]} light />
          <div className="mt-6 max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-black text-white leading-tight">
              About Velly
              <span className="block text-[#d91e8c]">Professional Services</span>
            </h1>
            <p className="mt-4 text-white/75 text-lg">
              Expert accountants for UK small businesses since {COMPANY.founded}. We were founded
              on a belief that every SME deserves the same quality of financial advice as the
              largest corporations — at prices that make sense.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#d91e8c]">
                Our Story
              </span>
              <h2 className="text-3xl font-black text-[#2d1b6b] mt-2 mb-5">
                Built for the Business Owner Who Deserves Better
              </h2>
              <div className="space-y-4 text-gray-600 text-sm leading-relaxed">
                <p>
                  Velly Professional Services was founded in {COMPANY.founded} by{" "}
                  {COMPANY.team[0].name}, an ACCA-qualified accountant with over{" "}
                  {COMPANY.experience} years of experience in industry, payroll bureaus, and large
                  accountancy firms.
                </p>
                <p>
                  After years in larger firms, Keyur noticed the same problem repeatedly: small
                  business owners were being underserved — given junior staff, receiving slow
                  responses, and paying for complexity they didn&apos;t need. Velly Pro was built
                  to fix that.
                </p>
                <p>
                  Today, we serve {COMPANY.clients} clients across the UK, from sole traders just
                  starting out to multi-property landlords and growing limited companies. Our fixed
                  fees, named accountant model, and 1-day response guarantee are the standards we
                  hold ourselves to every day.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {COMPANY.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-[#f8f9fc] rounded-2xl p-6 text-center border border-gray-100"
                >
                  <p className="text-3xl font-black text-[#2d1b6b]">{stat.value}</p>
                  <p className="text-gray-500 text-sm mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section
        id="team"
        className="section-padding bg-[#f8f9fc]"
        aria-labelledby="team-heading"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#d91e8c]">
              Our People
            </span>
            <h2 id="team-heading" className="text-3xl font-black text-[#2d1b6b] mt-2">
              Meet the Team
            </h2>
          </div>
          {COMPANY.team.map((member) => (
            <div
              key={member.name}
              className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8 flex flex-col md:flex-row gap-8 items-start"
            >
              <div className="w-24 h-24 rounded-2xl bg-[#2d1b6b]/10 flex items-center justify-center text-3xl font-black text-[#2d1b6b] shrink-0">
                {member.name.split(" ").map((n) => n[0]).join("")}
              </div>
              <div>
                <h3 className="text-xl font-black text-[#2d1b6b]">{member.name}</h3>
                <p className="text-[#d91e8c] font-semibold text-sm mb-1">
                  {member.role} · {member.credentials}
                </p>
                <p className="text-gray-500 text-sm leading-relaxed">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-white" aria-labelledby="values-heading">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 id="values-heading" className="text-3xl font-black text-[#2d1b6b]">
              Our Values
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {values.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex gap-4 p-6 rounded-2xl border border-gray-100 hover:border-[#2d1b6b]/20 hover:shadow-sm transition-all">
                <div className="w-10 h-10 rounded-xl bg-[#2d1b6b]/10 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-[#2d1b6b]" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 mb-1">{title}</h3>
                  <p className="text-gray-500 text-sm">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accreditations */}
      <section className="py-10 bg-[#f8f9fc]" aria-label="Professional accreditations">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-5">
            Professional Accreditations
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {COMPANY.accreditations.map((acc) => (
              <span
                key={acc}
                className="text-sm font-semibold text-[#2d1b6b] bg-white border border-[#2d1b6b]/20 px-4 py-2 rounded-full"
              >
                {acc}
              </span>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
