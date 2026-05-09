import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { StatsBar } from "@/components/sections/StatsBar";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { WhyUs } from "@/components/sections/WhyUs";
import { PricingPreview } from "@/components/sections/PricingPreview";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQ } from "@/components/sections/FAQ";
import { BlogPreview } from "@/components/sections/BlogPreview";
import { CTA } from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "Expert Accountants & Payroll Services UK | Velly Professional Services",
  description:
    "Velly Professional Services — expert accountants for SMEs, sole traders, landlords & startups across the UK. Fixed fees, self assessment, payroll, VAT, and corporation tax. Free consultation.",
  alternates: { canonical: "https://vellypro.co.uk" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBar />
      <ServicesGrid />
      <WhyUs />
      <PricingPreview />
      <Testimonials />
      <FAQ limit={7} />
      <BlogPreview />
      <CTA />
    </>
  );
}
