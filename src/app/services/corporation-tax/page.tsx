import type { Metadata } from "next";
import { ServicePageTemplate } from "@/components/sections/ServicePageTemplate";
import { generateMetadata as genMeta } from "@/lib/seo";
import { getServiceBySlug } from "@/constants/services";

export const metadata: Metadata = genMeta({
  title: "Corporation Tax Returns (CT600) UK | Velly Pro",
  description:
    "Expert CT600 Corporation Tax return preparation and filing for UK limited companies. Capital allowances, R&D credits, iXBRL tagging. Included in packages or from £200+VAT standalone.",
  keywords: [
    "corporation tax return UK",
    "CT600 filing",
    "company tax accountant",
    "R&D tax credits UK",
    "capital allowances UK",
    "corporation tax Harrow",
  ],
  canonical: "/services/corporation-tax",
});

export default function CorporationTaxPage() {
  const service = getServiceBySlug("corporation-tax")!;
  return <ServicePageTemplate service={service} />;
}
