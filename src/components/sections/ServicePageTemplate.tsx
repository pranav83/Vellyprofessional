import React from "react";
import Link from "next/link";
import { CheckCircle, ArrowRight } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { CTA } from "@/components/sections/CTA";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildServiceSchema } from "@/lib/seo";
import type { Service } from "@/constants/services";
import type { Breadcrumb as BreadcrumbType } from "@/types";

type ServicePageTemplateProps = {
  service: Service;
  children?: React.ReactNode;
};

export function ServicePageTemplate({ service, children }: ServicePageTemplateProps) {
  const breadcrumbs: BreadcrumbType[] = [
    { label: "Services", href: "/services" },
    { label: service.title, href: `/services/${service.slug}` },
  ];

  const schema = buildServiceSchema({
    title: service.title,
    description: service.description,
    price: service.price,
    url: `/services/${service.slug}`,
    serviceType: service.schema.serviceType,
  });

  return (
    <>
      <JsonLd data={schema} />

      {/* Hero */}
      <section className="gradient-navy py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={breadcrumbs} light />
          <div className="mt-6 max-w-3xl">
            <Badge variant="gold" className="mb-4">
              {service.shortTitle}
            </Badge>
            <h1 className="text-4xl md:text-5xl font-black text-white leading-tight">
              {service.tagline}
            </h1>
            <p className="mt-5 text-white/75 text-lg max-w-xl leading-relaxed">
              {service.longDescription}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {service.highlights.map((h) => (
                <span
                  key={h}
                  className="text-xs text-white/80 bg-white/10 border border-white/20 px-3 py-1.5 rounded-full"
                >
                  {h}
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 items-start">
              <Button href="/contact" size="lg" variant="gold">
                Get Free Quote
              </Button>
              <div className="flex flex-col">
                <span className="text-white/90 font-black text-xl">{service.price}</span>
                {service.priceNote && (
                  <span className="text-white/50 text-xs">{service.priceNote}</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section-padding bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-black text-[#2d1b6b] mb-10 text-center">
            What&apos;s Included
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {service.features.map((feature) => (
              <div key={feature} className="flex items-start gap-3 p-4 rounded-2xl border border-gray-100 hover:border-[#2d1b6b]/20 hover:shadow-sm transition-all">
                <CheckCircle className="w-5 h-5 text-[#2d1b6b] mt-0.5 shrink-0" aria-hidden="true" />
                <span className="text-gray-700 text-sm font-medium">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom content slot */}
      {children}

      {/* Related services */}
      <section className="py-12 bg-[#f8f9fc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-[#2d1b6b] mb-6 text-center">
            Related Services
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { label: "Self Assessment", href: "/services/self-assessment" },
              { label: "Limited Company", href: "/services/limited-company" },
              { label: "Bookkeeping", href: "/services/bookkeeping" },
              { label: "VAT Returns", href: "/services/vat-returns" },
              { label: "Payroll Services", href: "/services/payroll" },
            ]
              .filter((s) => !s.href.includes(service.slug))
              .slice(0, 4)
              .map((s) => (
                <Link
                  key={s.href}
                  href={s.href}
                  className="flex items-center gap-1.5 text-sm font-semibold text-[#2d1b6b] bg-white border border-[#2d1b6b]/20 px-4 py-2 rounded-full hover:bg-[#2d1b6b] hover:text-white transition-all"
                >
                  {s.label}
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
