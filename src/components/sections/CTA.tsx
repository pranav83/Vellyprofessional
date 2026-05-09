import React from "react";
import { Phone, MessageCircle, ArrowRight, CalendarCheck } from "lucide-react";
import { COMPANY } from "@/constants/company";
import { Button } from "@/components/ui/Button";

type CTAProps = {
  title?: string;
  subtitle?: string;
  variant?: "primary" | "minimal";
};

export function CTA({
  title = "Ready to Get Started?",
  subtitle = "Book your free consultation today. No obligation, no pressure — just expert advice.",
  variant = "primary",
}: CTAProps) {
  if (variant === "minimal") {
    return (
      <section className="py-14 bg-[#f8f9fc]" aria-label="Call to action">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-black text-[#2d1b6b] mb-3">{title}</h2>
          <p className="text-gray-500 mb-6">{subtitle}</p>
          <Button href="/contact" size="lg" variant="primary">
            Book Free Consultation
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section
      className="section-padding gradient-navy relative overflow-hidden"
      aria-label="Call to action"
    >
      {/* Decorative */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-[#d91e8c]/5 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-white/5 blur-3xl" />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#d91e8c] mb-3">
            Get Started Today
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-4">
            {title}
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">{subtitle}</p>
        </div>

        <div className="grid sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
          <a
            href="/contact"
            className="flex flex-col items-center gap-2 p-5 rounded-2xl bg-white/10 border border-white/20 hover:bg-white/15 transition-all text-white group"
          >
            <CalendarCheck className="w-6 h-6 text-[#d91e8c]" aria-hidden="true" />
            <span className="font-semibold text-sm">Book Consultation</span>
            <span className="text-white/50 text-xs">Free · No obligation</span>
          </a>

          <a
            href={`tel:${COMPANY.contact.phone}`}
            className="flex flex-col items-center gap-2 p-5 rounded-2xl bg-white/10 border border-white/20 hover:bg-white/15 transition-all text-white group"
            aria-label={`Call us: ${COMPANY.contact.phoneFormatted}`}
          >
            <Phone className="w-6 h-6 text-[#d91e8c]" aria-hidden="true" />
            <span className="font-semibold text-sm">Call Us</span>
            <span className="text-white/50 text-xs">{COMPANY.contact.phone}</span>
          </a>

          <a
            href={COMPANY.contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-2 p-5 rounded-2xl bg-white/10 border border-white/20 hover:bg-white/15 transition-all text-white group"
          >
            <MessageCircle className="w-6 h-6 text-green-400" aria-hidden="true" />
            <span className="font-semibold text-sm">WhatsApp</span>
            <span className="text-white/50 text-xs">Quick response</span>
          </a>
        </div>

        <p className="text-center text-white/40 text-xs mt-6">
          {COMPANY.hours.weekdays}, {COMPANY.hours.time} · {COMPANY.hours.note}
        </p>
      </div>
    </section>
  );
}
