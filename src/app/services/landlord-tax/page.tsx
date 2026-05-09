import type { Metadata } from "next";
import { ServicePageTemplate } from "@/components/sections/ServicePageTemplate";
import { generateMetadata as genMeta } from "@/lib/seo";
import { getServiceBySlug } from "@/constants/services";

export const metadata: Metadata = genMeta({
  title: "Landlord Tax Returns UK | Property Tax Accountants | Velly Pro",
  description:
    "Specialist landlord and property tax services. Rental income self assessment, Section 24, CGT on property, HMO, portfolio landlords, non-resident landlords. From £200+VAT.",
  keywords: [
    "landlord tax return UK",
    "buy to let tax accountant",
    "rental income tax",
    "property tax accountant London",
    "Section 24 tax advice",
    "capital gains tax property UK",
    "non-resident landlord UK",
  ],
  canonical: "/services/landlord-tax",
});

export default function LandlordTaxPage() {
  const service = getServiceBySlug("landlord-tax")!;
  return <ServicePageTemplate service={service} />;
}
