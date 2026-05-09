import React from "react";
import { CheckCircle, UserCheck, Lock, Zap, HeadphonesIcon, FileCheck } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";

const reasons = [
  {
    icon: Lock,
    title: "Fixed Fees — No Surprises",
    description:
      "All prices agreed upfront. We never send an unexpected invoice. What you see is what you pay, always.",
  },
  {
    icon: UserCheck,
    title: "Dedicated Named Accountant",
    description:
      "You'll have one accountant who knows your business inside out — not a call centre. Build a real relationship.",
  },
  {
    icon: Zap,
    title: "1-Day Response Guarantee",
    description:
      "Every query answered within one working day. No chasing, no waiting. We're proactive about your deadlines.",
  },
  {
    icon: CheckCircle,
    title: "Tax Review on Every Return",
    description:
      "We don't just file what you send us. We review every return for missed reliefs and savings opportunities.",
  },
  {
    icon: HeadphonesIcon,
    title: "Out-of-Hours Support",
    description:
      "Tax emergencies don't follow office hours. We're available evenings and weekends for urgent matters.",
  },
  {
    icon: FileCheck,
    title: "MTD & HMRC Compliant",
    description:
      "Fully Making Tax Digital ready. We handle all HMRC correspondence and keep you ahead of compliance changes.",
  },
];

export function WhyUs() {
  return (
    <section className="section-padding bg-white" aria-labelledby="why-us-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — text */}
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#d91e8c] mb-3">
              Why Velly Pro
            </span>
            <h2
              id="why-us-heading"
              className="text-3xl md:text-4xl font-black text-[#2d1b6b] leading-tight mb-6"
            >
              The Accountant Your Business
              <span className="block text-[#d91e8c]">Actually Deserves</span>
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-8">
              Most accounting firms treat small businesses as an afterthought. We built Velly Pro
              specifically for SMEs, sole traders, and landlords who deserve expert advice at
              fair, transparent prices.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-[#2d1b6b] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#1e1149] transition-colors"
              >
                Start Free Consultation
              </a>
              <a
                href="/about"
                className="inline-flex items-center justify-center gap-2 border border-[#2d1b6b] text-[#2d1b6b] px-6 py-3 rounded-xl font-semibold hover:bg-blue-50 transition-colors"
              >
                Meet the Team
              </a>
            </div>
          </div>

          {/* Right — features grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {reasons.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="flex gap-4 p-5 rounded-2xl border border-gray-100 hover:border-[#2d1b6b]/20 hover:shadow-md transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-xl bg-[#2d1b6b]/10 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-[#2d1b6b]" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 text-sm mb-1">{title}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
