import type { Metadata } from "next";
import Link from "next/link";
import {
  FileText, Users, Building2, BookOpen, Receipt, TrendingUp, Home, Rocket, ArrowRight,
} from "lucide-react";
import { SERVICES } from "@/constants/services";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Card } from "@/components/ui/Card";
import { CTA } from "@/components/sections/CTA";
import { generateMetadata as genMeta } from "@/lib/seo";

export const metadata: Metadata = genMeta({
  title: "Accountancy & Tax Services UK | All Services | Velly Pro",
  description:
    "Complete range of accountancy, payroll, tax, and bookkeeping services for UK businesses. Fixed fees, dedicated accountants. View all services and pricing.",
  canonical: "/services",
});

const iconMap: Record<string, React.ElementType> = {
  FileText, Users, Building2, BookOpen, Receipt, TrendingUp, Home, Rocket,
};

export default function ServicesPage() {
  return (
    <>
      <section className="gradient-navy py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Services", href: "/services" }]} light />
          <div className="mt-6 max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-black text-white leading-tight">
              Our Accounting &<span className="block text-[#d91e8c]">Tax Services</span>
            </h1>
            <p className="mt-4 text-white/75 text-lg">
              Complete accountancy, payroll, and tax solutions for UK businesses. Every service
              includes a dedicated accountant and fixed-fee pricing.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" role="list">
            {SERVICES.map((service) => {
              const Icon = iconMap[service.icon] ?? FileText;
              return (
                <li key={service.id}>
                  <Card hover as="article" className="h-full flex flex-col">
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-12 h-12 rounded-2xl bg-[#2d1b6b]/10 flex items-center justify-center">
                          <Icon className="w-6 h-6 text-[#2d1b6b]" aria-hidden="true" />
                        </div>
                        <span className="text-xs font-bold text-[#d91e8c] bg-pink-50 px-2.5 py-1 rounded-full">
                          {service.price}
                        </span>
                      </div>
                      <h2 className="font-black text-[#2d1b6b] text-lg mb-2">{service.title}</h2>
                      <p className="text-gray-500 text-sm leading-relaxed flex-1">
                        {service.description}
                      </p>
                      <ul className="mt-4 space-y-1.5">
                        {service.highlights.map((h) => (
                          <li key={h} className="flex items-center gap-2 text-xs text-gray-500">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#d91e8c] shrink-0" aria-hidden="true" />
                            {h}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="px-6 pb-6">
                      <Link
                        href={`/services/${service.slug}`}
                        className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-[#2d1b6b] text-[#2d1b6b] text-sm font-semibold hover:bg-[#2d1b6b] hover:text-white transition-all"
                        aria-label={`View ${service.title} service details`}
                      >
                        View Service
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </Card>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <CTA />
    </>
  );
}
