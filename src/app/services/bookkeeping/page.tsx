import type { Metadata } from "next";
import { ServicePageTemplate } from "@/components/sections/ServicePageTemplate";
import { generateMetadata as genMeta } from "@/lib/seo";
import { getServiceBySlug } from "@/constants/services";

export const metadata: Metadata = genMeta({
  title: "Bookkeeping Services UK | Cloud Bookkeeping from £50/month | Velly Pro",
  description:
    "Professional bookkeeping services for UK businesses using Xero, QuickBooks, and Sage. MTD-compliant digital records, monthly reports, bank reconciliation. From £50/month+VAT.",
  keywords: [
    "bookkeeping services UK",
    "cloud bookkeeping",
    "Xero bookkeeper",
    "QuickBooks bookkeeping",
    "MTD bookkeeping UK",
    "bookkeeper London",
  ],
  canonical: "/services/bookkeeping",
});

export default function BookkeepingPage() {
  const service = getServiceBySlug("bookkeeping")!;
  return <ServicePageTemplate service={service} />;
}
