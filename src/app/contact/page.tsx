import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, MessageCircle, CalendarCheck } from "lucide-react";
import { COMPANY } from "@/constants/company";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ContactForm } from "@/components/forms/ContactForm";
import { generateMetadata as genMeta } from "@/lib/seo";

export const metadata: Metadata = genMeta({
  title: "Contact Velly Professional Services | Free Consultation",
  description:
    "Get in touch with our expert accountants. Free initial consultation. 1-day response guarantee. Call, email, WhatsApp, or use our contact form.",
  canonical: "/contact",
});

const contactMethods = [
  {
    icon: Phone,
    label: "Phone",
    value: COMPANY.contact.phone,
    href: `tel:${COMPANY.contact.phone}`,
    desc: "Mon–Fri, 9am–5:30pm",
    color: "bg-[#2d1b6b]/10 text-[#2d1b6b]",
  },
  {
    icon: Mail,
    label: "Email",
    value: COMPANY.contact.email,
    href: `mailto:${COMPANY.contact.email}`,
    desc: "1-day response guarantee",
    color: "bg-[#2d1b6b]/10 text-[#2d1b6b]",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Chat on WhatsApp",
    href: COMPANY.contact.whatsapp,
    desc: "Quick response",
    color: "bg-green-50 text-green-600",
    external: true,
  },
  {
    icon: CalendarCheck,
    label: "Book Online",
    value: "Schedule a call",
    href: "#contact-form",
    desc: "Pick a time that suits",
    color: "bg-pink-50 text-amber-600",
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="gradient-navy py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Contact", href: "/contact" }]} light />
          <div className="mt-6 max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-black text-white leading-tight">
              Get in Touch
              <span className="block text-[#d91e8c]">Free Consultation</span>
            </h1>
            <p className="mt-4 text-white/75 text-lg">
              No obligation, no pressure — just expert advice. We respond within 1 working day.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-[#f8f9fc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Contact methods */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
            {contactMethods.map((method) => {
              const Icon = method.icon;
              const linkProps = method.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {};
              return (
                <a
                  key={method.label}
                  href={method.href}
                  {...linkProps}
                  className="flex flex-col items-center text-center p-5 bg-white rounded-2xl border border-gray-100 hover:border-[#2d1b6b]/20 hover:shadow-md transition-all group"
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${method.color}`}>
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="font-bold text-gray-800 text-sm group-hover:text-[#2d1b6b]">
                    {method.label}
                  </span>
                  <span className="text-[#2d1b6b] text-xs font-medium mt-0.5">{method.value}</span>
                  <span className="text-gray-400 text-xs mt-0.5">{method.desc}</span>
                </a>
              );
            })}
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <div
              id="contact-form"
              className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8"
            >
              <h2 className="text-2xl font-black text-[#2d1b6b] mb-2">Send Us a Message</h2>
              <p className="text-gray-400 text-sm mb-6">
                All fields marked <span className="text-red-500">*</span> are required.
              </p>
              <ContactForm />
            </div>

            {/* Office info */}
            <div className="space-y-6">
              <div className="bg-white rounded-3xl border border-gray-100 p-7">
                <h2 className="text-lg font-black text-[#2d1b6b] mb-5">Our Office</h2>
                <div className="space-y-4">
                  <address className="not-italic space-y-4 text-sm">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-[#d91e8c] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="font-semibold text-gray-800">Address</p>
                        <p className="text-gray-500">{COMPANY.contact.address.full}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-[#d91e8c] shrink-0" aria-hidden="true" />
                      <div>
                        <p className="font-semibold text-gray-800">Office Hours</p>
                        <p className="text-gray-500">
                          {COMPANY.hours.weekdays}, {COMPANY.hours.time}
                        </p>
                        <p className="text-gray-400 text-xs">{COMPANY.hours.note}</p>
                      </div>
                    </div>
                  </address>
                </div>
              </div>

              <div className="bg-[#2d1b6b] rounded-3xl p-7 text-white">
                <h2 className="text-lg font-black mb-3">Our Promise to You</h2>
                <ul className="space-y-2.5 text-sm text-white/80">
                  {[
                    "Response within 1 working day, guaranteed",
                    "Free initial consultation — no obligation",
                    "Fixed fee agreed before any work starts",
                    "Your dedicated named accountant",
                    "HMRC-compliant, Making Tax Digital ready",
                  ].map((promise) => (
                    <li key={promise} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#d91e8c] shrink-0" aria-hidden="true" />
                      {promise}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Google Maps embed placeholder */}
              <div className="bg-gray-100 rounded-3xl overflow-hidden h-48 flex items-center justify-center">
                <div className="text-center text-gray-400 text-sm">
                  <MapPin className="w-8 h-8 mx-auto mb-2 opacity-30" aria-hidden="true" />
                  <p>Harrow, HA3 8ED</p>
                  <a
                    href="https://maps.google.com/?q=9+St+Mary+View+Kenton+Harrow+HA3+8ED"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#2d1b6b] font-semibold text-xs mt-1 block hover:underline"
                  >
                    View on Google Maps â†’
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
