import React from "react";
import { Check, X, Star } from "lucide-react";
import { PRICING_TIERS } from "@/constants/pricing";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

export function PricingPreview() {
  return (
    <section className="section-padding gradient-navy" aria-labelledby="pricing-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Transparent Pricing"
          title="Fixed Fees. No Hidden Costs."
          subtitle="All-inclusive monthly packages designed for UK small businesses. VAT at 20% additional."
          light
          id="pricing-heading"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.id}
              className={cn(
                "rounded-3xl flex flex-col relative overflow-hidden",
                tier.highlight
                  ? "bg-white shadow-2xl scale-105 border-2 border-[#d91e8c]/30"
                  : "bg-white/10 backdrop-blur-sm border border-white/20"
              )}
              aria-label={`${tier.name} pricing plan`}
            >
              {tier.badge && (
                <div className="absolute top-0 right-0 bg-[#d91e8c] text-white text-xs font-bold px-4 py-1.5 rounded-bl-2xl">
                  {tier.badge}
                </div>
              )}

              <div className="p-7 flex-1">
                <h3
                  className={cn(
                    "font-black text-xl mb-1",
                    tier.highlight ? "text-[#2d1b6b]" : "text-white"
                  )}
                >
                  {tier.name}
                </h3>
                <p
                  className={cn(
                    "text-sm mb-5",
                    tier.highlight ? "text-gray-500" : "text-white/60"
                  )}
                >
                  {tier.tagline}
                </p>

                <div className="mb-6">
                  <span
                    className={cn(
                      "text-4xl font-black",
                      tier.highlight ? "text-[#2d1b6b]" : "text-white"
                    )}
                  >
                    {tier.price}
                  </span>
                  <span
                    className={cn(
                      "text-sm ml-1",
                      tier.highlight ? "text-gray-400" : "text-white/50"
                    )}
                  >
                    {tier.billingNote}
                  </span>
                </div>

                <ul className="space-y-3" role="list" aria-label={`${tier.name} features`}>
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check
                        className={cn(
                          "w-4 h-4 mt-0.5 shrink-0",
                          tier.highlight ? "text-[#2d1b6b]" : "text-[#d91e8c]"
                        )}
                        aria-hidden="true"
                      />
                      <span
                        className={cn(
                          "text-sm",
                          tier.highlight ? "text-gray-600" : "text-white/80"
                        )}
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                  {tier.notIncluded?.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 opacity-50">
                      <X
                        className={cn(
                          "w-4 h-4 mt-0.5 shrink-0",
                          tier.highlight ? "text-gray-400" : "text-white/40"
                        )}
                        aria-hidden="true"
                      />
                      <span
                        className={cn(
                          "text-sm line-through",
                          tier.highlight ? "text-gray-400" : "text-white/40"
                        )}
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-7 pt-0">
                <Button
                  href={tier.ctaHref}
                  variant={tier.highlight ? "primary" : "outline"}
                  size="lg"
                  fullWidth
                >
                  {tier.ctaLabel}
                </Button>
                <p
                  className={cn(
                    "text-xs text-center mt-2",
                    tier.highlight ? "text-gray-400" : "text-white/40"
                  )}
                >
                  Free initial consultation included
                </p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-white/50 text-sm mt-8">
          Need something bespoke?{" "}
          <a href="/contact" className="text-[#d91e8c] hover:underline font-medium">
            Contact us for a custom quote
          </a>
          . All packages include a dedicated named accountant.
        </p>
      </div>
    </section>
  );
}
