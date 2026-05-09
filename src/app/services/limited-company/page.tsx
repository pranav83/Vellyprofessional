import type { Metadata } from "next";
import { ServicePageTemplate } from "@/components/sections/ServicePageTemplate";
import { generateMetadata as genMeta } from "@/lib/seo";
import { getServiceBySlug } from "@/constants/services";

export const metadata: Metadata = genMeta({
  title: "Limited Company Accounting UK | From £75/month+VAT | Velly Pro",
  description:
    "Complete limited company accounting service — annual accounts, corporation tax, Companies House filing, payroll, VAT, and dividend planning. Fixed monthly fee from £75+VAT.",
  keywords: [
    "limited company accountant UK",
    "company accounts service",
    "corporation tax UK",
    "small business accountant London",
    "limited company accounting Harrow",
  ],
  canonical: "/services/limited-company",
});

export default function LimitedCompanyPage() {
  const service = getServiceBySlug("limited-company")!;
  return <ServicePageTemplate service={service} />;
}
