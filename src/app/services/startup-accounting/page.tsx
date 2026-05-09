import type { Metadata } from "next";
import { ServicePageTemplate } from "@/components/sections/ServicePageTemplate";
import { generateMetadata as genMeta } from "@/lib/seo";
import { getServiceBySlug } from "@/constants/services";

export const metadata: Metadata = genMeta({
  title: "Startup Accounting UK | Company Formation & Accounting | Velly Pro",
  description:
    "Expert accounting for UK startups and new businesses. Company formation, HMRC registration, accounting software setup, and ongoing accounting from day one. From £299+VAT.",
  keywords: [
    "startup accountant UK",
    "company formation accountant",
    "new business accounting UK",
    "limited company setup",
    "HMRC registration",
    "startup accounting London",
  ],
  canonical: "/services/startup-accounting",
});

export default function StartupAccountingPage() {
  const service = getServiceBySlug("startup-accounting")!;
  return <ServicePageTemplate service={service} />;
}
