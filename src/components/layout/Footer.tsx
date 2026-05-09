import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, Clock, ExternalLink, MessageCircle } from "lucide-react";
import { COMPANY } from "@/constants/company";
import { FOOTER_LINKS } from "@/constants/navigation";
import { ManageCookiesButton } from "@/components/ui/ManageCookiesButton";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="bg-[#0a1628] text-white"
      role="contentinfo"
      aria-label="Site footer"
    >
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex mb-6" aria-label="Velly Professional Services — Home">
              <Image
                src="/images/logo.png"
                alt="Velly Professional Services"
                width={160}
                height={52}
                className="h-10 w-auto object-contain brightness-0 invert"
              />
            </Link>

            <p className="text-gray-300 text-sm leading-relaxed mb-6 max-w-sm">
              Expert accountants for small and medium businesses across the UK. Fixed fees,
              dedicated accountants, and a 1-day response guarantee since 2012.
            </p>

            <address className="not-italic space-y-3 text-sm">
              <a
                href={`tel:${COMPANY.contact.phone}`}
                className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors group"
                aria-label={`Call: ${COMPANY.contact.phoneFormatted}`}
              >
                <Phone className="w-4 h-4 text-[#d91e8c] shrink-0" aria-hidden="true" />
                <span className="group-hover:underline">{COMPANY.contact.phone}</span>
              </a>
              <a
                href={`mailto:${COMPANY.contact.email}`}
                className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors group"
              >
                <Mail className="w-4 h-4 text-[#d91e8c] shrink-0" aria-hidden="true" />
                <span className="group-hover:underline">{COMPANY.contact.email}</span>
              </a>
              <a
                href={COMPANY.contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors group"
              >
                <MessageCircle className="w-4 h-4 text-green-400 shrink-0" aria-hidden="true" />
                <span className="group-hover:underline">WhatsApp</span>
              </a>
              <div className="flex items-start gap-3 text-gray-300">
                <MapPin className="w-4 h-4 text-[#d91e8c] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{COMPANY.contact.address.full}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <Clock className="w-4 h-4 text-[#d91e8c] shrink-0" aria-hidden="true" />
                <span>{COMPANY.hours.weekdays}, {COMPANY.hours.time}</span>
              </div>
            </address>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-widest mb-5">
              Services
            </h3>
            <ul className="space-y-2.5" role="list">
              {FOOTER_LINKS.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white text-sm transition-colors hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-widest mb-5">
              Company
            </h3>
            <ul className="space-y-2.5" role="list">
              {FOOTER_LINKS.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white text-sm transition-colors hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-widest mb-5">
              Resources
            </h3>
            <ul className="space-y-2.5" role="list">
              {FOOTER_LINKS.resources.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white text-sm transition-colors hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Accreditations */}
            <div className="mt-8">
              <h3 className="text-white font-bold text-sm uppercase tracking-widest mb-4">
                Accreditations
              </h3>
              <div className="flex flex-wrap gap-2">
                {COMPANY.accreditations.map((acc) => (
                  <span
                    key={acc}
                    className="text-xs px-2.5 py-1 rounded-full bg-white/10 text-gray-300 border border-white/10"
                  >
                    {acc}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-400 text-xs text-center md:text-left">
              &copy; {currentYear} {COMPANY.name}. All rights reserved. Company registered in England &amp; Wales.
            </p>
            <nav aria-label="Legal links">
              <ul className="flex flex-wrap items-center gap-4 md:gap-6 justify-center">
                {FOOTER_LINKS.legal.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-gray-500 hover:text-gray-300 text-xs transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <ManageCookiesButton />
                </li>
                <li>
                  <a
                    href="https://ico.org.uk"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-gray-500 hover:text-gray-300 text-xs transition-colors"
                  >
                    ICO Registered
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
