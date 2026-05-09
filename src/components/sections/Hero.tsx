"use client";

import React from "react";
import Link from "next/link";
import { Phone, MessageCircle, ArrowRight, CheckCircle, Shield, Clock, Star } from "lucide-react";
import { COMPANY } from "@/constants/company";
import { Button } from "@/components/ui/Button";

const trustSignals = [
  { icon: CheckCircle, text: "500+ Satisfied Clients" },
  { icon: Shield, text: "Fixed-Fee, No Surprises" },
  { icon: Clock, text: "1-Day Response Guarantee" },
  { icon: Star, text: "10+ Years Experience" },
];

export function Hero() {
  return (
    <section
      className="relative overflow-hidden gradient-hero"
      aria-labelledby="hero-heading"
    >
      {/* Decorative background elements */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-[#d91e8c]/5 blur-3xl" />
        <div className="absolute bottom-10 left-10 w-96 h-96 rounded-full bg-white/3 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[#3d2a9e]/10 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-36">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left column */}
          <div>
            {/* Top badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" aria-hidden="true" />
              <span className="text-white/90 text-sm font-medium">
                Accepting new clients · Free consultation
              </span>
            </div>

            <h1
              id="hero-heading"
              className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight"
            >
              Expert Accountants
              <span className="block text-[#d91e8c]">for Growing UK</span>
              <span className="block">Businesses</span>
            </h1>

            <p className="mt-6 text-lg text-white/75 leading-relaxed max-w-xl">
              Fixed-fee accountancy, payroll, and tax services for sole traders, limited companies,
              landlords, and startups across the UK. No hidden costs. Your dedicated accountant.
              Results you can count on.
            </p>

            {/* CTA buttons */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button href="/contact" size="xl" variant="gold" className="group">
                Get Free Consultation
                <ArrowRight
                  className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                  aria-hidden="true"
                />
              </Button>
              <Button
                href="/submit-self-assessment"
                size="xl"
                variant="outline"
              >
                Submit Self Assessment
              </Button>
            </div>

            {/* Contact shortcuts */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a
                href={`tel:${COMPANY.contact.phone}`}
                className="flex items-center gap-2 text-white/70 hover:text-white text-sm transition-colors"
                aria-label={`Call us at ${COMPANY.contact.phoneFormatted}`}
              >
                <Phone className="w-4 h-4 text-[#d91e8c]" aria-hidden="true" />
                <span>{COMPANY.contact.phone}</span>
              </a>
              <a
                href={COMPANY.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/70 hover:text-white text-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-green-400" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* Trust signals */}
            <div className="mt-10 grid grid-cols-2 gap-3">
              {trustSignals.map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2">
                  <Icon className="w-4 h-4 text-[#d91e8c] shrink-0" aria-hidden="true" />
                  <span className="text-white/80 text-sm">{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right column — services quick access */}
          <div className="hidden lg:block">
            <div className="glass-card rounded-3xl p-6 space-y-3">
              <h2 className="text-white font-bold text-lg mb-4">
                Our Services
              </h2>
              {[
                { label: "Self Assessment", href: "/services/self-assessment", price: "from £150+VAT" },
                { label: "Payroll Services", href: "/services/payroll", price: "from £25/month+VAT" },
                { label: "Limited Company", href: "/services/limited-company", price: "from £75/month+VAT" },
                { label: "Bookkeeping", href: "/services/bookkeeping", price: "from £50/month+VAT" },
                { label: "VAT Returns", href: "/services/vat-returns", price: "from £75+VAT" },
                { label: "Landlord Tax", href: "/services/landlord-tax", price: "from £200+VAT" },
              ].map((service) => (
                <Link
                  key={service.href}
                  href={service.href}
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all duration-200 group"
                >
                  <span className="text-white/90 text-sm font-medium group-hover:text-white">
                    {service.label}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[#d91e8c] text-xs font-medium">{service.price}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-white/30 group-hover:text-white/70 group-hover:translate-x-0.5 transition-all" aria-hidden="true" />
                  </div>
                </Link>
              ))}
              <div className="pt-2">
                <Button href="/packages" variant="outline" size="md" fullWidth>
                  View All Packages & Pricing
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 right-0" aria-hidden="true">
        <svg
          viewBox="0 0 1440 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-[40px] md:h-[60px]"
        >
          <path
            d="M0 0C360 60 1080 60 1440 0V60H0V0Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}
