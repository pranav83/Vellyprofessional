import React from "react";
import Link from "next/link";
import {
  FileText,
  Users,
  Building2,
  BookOpen,
  Receipt,
  TrendingUp,
  Home,
  Rocket,
  ArrowRight,
} from "lucide-react";
import { SERVICES } from "@/constants/services";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";

const iconMap: Record<string, React.ElementType> = {
  FileText,
  Users,
  Building2,
  BookOpen,
  Receipt,
  TrendingUp,
  Home,
  Rocket,
};

export function ServicesGrid() {
  return (
    <section className="section-padding bg-[#f8f9fc]" aria-labelledby="services-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="What We Do"
          title="Complete Accounting & Tax Services"
          subtitle="From day-to-day bookkeeping to complex tax planning — we handle it all with a fixed fee and a dedicated accountant."
          id="services-heading"
        />

        <ul
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          role="list"
          aria-label="Services list"
        >
          {SERVICES.map((service) => {
            const Icon = iconMap[service.icon] ?? FileText;
            return (
              <li key={service.id}>
                <Card hover as="article" className="h-full flex flex-col">
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="w-12 h-12 rounded-2xl bg-[#2d1b6b]/10 flex items-center justify-center mb-4 shrink-0">
                      <Icon className="w-6 h-6 text-[#2d1b6b]" aria-hidden="true" />
                    </div>
                    <h3 className="font-bold text-[#2d1b6b] text-base mb-2">
                      {service.shortTitle}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed flex-1">
                      {service.description}
                    </p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#d91e8c]">
                        {service.price}
                      </span>
                      <Link
                        href={`/services/${service.slug}`}
                        className="flex items-center gap-1 text-xs font-semibold text-[#2d1b6b] hover:text-[#1e1149] transition-colors group"
                        aria-label={`Learn more about ${service.title}`}
                      >
                        Learn more
                        <ArrowRight
                          className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </Card>
              </li>
            );
          })}
        </ul>

        <div className="mt-12 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-[#2d1b6b] font-semibold hover:text-[#1e1149] transition-colors group"
          >
            View all services and pricing
            <ArrowRight
              className="w-4 h-4 group-hover:translate-x-1 transition-transform"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
