import type { Metadata } from "next";
import { ServicePageTemplate } from "@/components/sections/ServicePageTemplate";
import { generateMetadata as genMeta } from "@/lib/seo";
import { getServiceBySlug } from "@/constants/services";

export const metadata: Metadata = genMeta({
  title: "VAT Returns UK | Making Tax Digital VAT | From £75 | Velly Pro",
  description:
    "MTD-compliant VAT returns for UK businesses. VAT registration, quarterly returns, flat rate scheme advice, EC sales lists. All VAT schemes. From £75 per return +VAT.",
  keywords: [
    "VAT returns UK",
    "Making Tax Digital VAT",
    "MTD VAT filing",
    "VAT accountant",
    "VAT registration UK",
    "flat rate VAT scheme",
  ],
  canonical: "/services/vat-returns",
});

export default function VatReturnsPage() {
  const service = getServiceBySlug("vat-returns")!;
  return <ServicePageTemplate service={service} />;
}
