import type { Metadata } from "next";
import { Check, X } from "lucide-react";
import { PRICING_TIERS, STANDALONE_PRICES } from "@/constants/pricing";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { FAQ } from "@/components/sections/FAQ";
import { CTA } from "@/components/sections/CTA";
import { generateMetadata as genMeta } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata: Metadata = genMeta({
  title: "Accounting Packages & Pricing UK | Fixed Fees | Velly Pro",
  description:
    "Transparent fixed-fee accounting packages for UK businesses. Sole trader from £75/month, limited company from £125/month. No hidden costs. Free initial consultation.",
  canonical: "/packages",
});

export default function PackagesPage() {
  return (
    <>
      <section className="gradient-navy py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Packages & Pricing", href: "/packages" }]} light />
          <div className="mt-6 max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-black text-white leading-tight">
              Simple, Fixed-Fee
              <span className="block text-[#d91e8c]">Accounting Packages</span>
            </h1>
            <p className="mt-4 text-white/75 text-lg">
              All prices shown exclude VAT at 20%. No setup fees, no hidden extras. Every package
              includes a dedicated named accountant.
            </p>
          </div>
        </div>
      </section>

      {/* Monthly packages */}
      <section className="section-padding bg-white" aria-labelledby="packages-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#d91e8c]">
              Monthly Packages
            </span>
            <h2 id="packages-heading" className="text-3xl font-black text-[#2d1b6b] mt-2">
              All-Inclusive Monthly Plans
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {PRICING_TIERS.map((tier) => (
              <article
                key={tier.id}
                className={cn(
                  "rounded-3xl flex flex-col relative overflow-hidden",
                  tier.highlight
                    ? "bg-[#2d1b6b] text-white shadow-2xl ring-2 ring-[#d91e8c]/30"
                    : "bg-white border border-gray-200 shadow-sm"
                )}
                aria-label={`${tier.name} plan`}
              >
                {tier.badge && (
                  <div className="absolute top-0 right-0 bg-[#d91e8c] text-white text-xs font-bold px-4 py-1.5 rounded-bl-2xl">
                    {tier.badge}
                  </div>
                )}
                <div className="p-8 flex-1">
                  <h3 className={cn("font-black text-2xl mb-1", tier.highlight ? "text-white" : "text-[#2d1b6b]")}>
                    {tier.name}
                  </h3>
                  <p className={cn("text-sm mb-5", tier.highlight ? "text-white/60" : "text-gray-400")}>
                    {tier.tagline}
                  </p>
                  <p className={cn("text-xs mb-2", tier.highlight ? "text-white/50" : "text-gray-400")}>
                    {tier.targetAudience}
                  </p>
                  <div className="my-5">
                    <span className={cn("text-5xl font-black", tier.highlight ? "text-white" : "text-[#2d1b6b]")}>
                      {tier.price}
                    </span>
                    <span className={cn("text-sm ml-2", tier.highlight ? "text-white/50" : "text-gray-400")}>
                      {tier.billingNote}
                    </span>
                  </div>
                  <ul className="space-y-3" role="list">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <Check className={cn("w-4 h-4 mt-0.5 shrink-0", tier.highlight ? "text-[#d91e8c]" : "text-[#2d1b6b]")} aria-hidden="true" />
                        <span className={cn("text-sm", tier.highlight ? "text-white/90" : "text-gray-600")}>{f}</span>
                      </li>
                    ))}
                    {tier.notIncluded?.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 opacity-40">
                        <X className={cn("w-4 h-4 mt-0.5 shrink-0", tier.highlight ? "text-white/40" : "text-gray-400")} aria-hidden="true" />
                        <span className={cn("text-sm line-through", tier.highlight ? "text-white/40" : "text-gray-400")}>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-8 pt-0">
                  <Button href="/contact" variant={tier.highlight ? "gold" : "secondary"} size="lg" fullWidth>
                    {tier.ctaLabel}
                  </Button>
                  <p className={cn("text-xs text-center mt-2", tier.highlight ? "text-white/40" : "text-gray-400")}>
                    Free initial consultation included
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Standalone prices */}
      <section className="section-padding bg-[#f8f9fc]" aria-labelledby="standalone-heading">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-[#d91e8c]">
              One-Off Services
            </span>
            <h2 id="standalone-heading" className="text-3xl font-black text-[#2d1b6b] mt-2">
              Standalone Service Pricing
            </h2>
          </div>
          <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm">
            <table className="w-full text-sm" aria-label="Standalone service prices">
              <thead className="bg-[#f8f9fc] border-b border-gray-100">
                <tr>
                  <th className="text-left px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500">
                    Service
                  </th>
                  <th className="text-left px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500">
                    Price
                  </th>
                  <th className="text-left px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500">
                    Note
                  </th>
                </tr>
              </thead>
              <tbody>
                {STANDALONE_PRICES.map((item, i) => (
                  <tr
                    key={item.service}
                    className={cn("border-t border-gray-50", i % 2 === 0 ? "bg-white" : "bg-gray-50/50")}
                  >
                    <td className="px-6 py-4 font-semibold text-gray-800">{item.service}</td>
                    <td className="px-6 py-4 font-black text-[#2d1b6b]">{item.price}</td>
                    <td className="px-6 py-4 text-gray-400">{item.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-center text-gray-400 text-xs mt-4">
            All prices exclude VAT at 20%. Bespoke quotes available for complex situations.
          </p>
        </div>
      </section>

      <FAQ category="pricing" limit={4} />
      <CTA />
    </>
  );
}
