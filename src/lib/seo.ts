import { Metadata } from "next";
import { COMPANY } from "@/constants/company";

type GenerateMetadataOptions = {
  title: string;
  description: string;
  keywords?: string[];
  canonical?: string;
  noIndex?: boolean;
  openGraph?: {
    title?: string;
    description?: string;
    image?: string;
    type?: "website" | "article";
  };
};

export function generateMetadata({
  title,
  description,
  keywords = [],
  canonical,
  noIndex = false,
  openGraph,
}: GenerateMetadataOptions): Metadata {
  const fullTitle = title.includes(COMPANY.shortName)
    ? title
    : `${title} | ${COMPANY.shortName}`;

  const ogTitle = openGraph?.title ?? title;
  const ogDescription = openGraph?.description ?? description;
  const ogImage = openGraph?.image ?? "/images/og-default.png";
  const canonicalUrl = canonical
    ? `${COMPANY.seo.siteUrl}${canonical}`
    : undefined;

  return {
    title: fullTitle,
    description,
    keywords: [
      "accountant UK",
      "payroll services UK",
      "self assessment",
      "Harrow accountant",
      ...keywords,
    ],
    authors: [{ name: COMPANY.team[0].name }],
    creator: COMPANY.name,
    publisher: COMPANY.name,
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    alternates: canonicalUrl ? { canonical: canonicalUrl } : undefined,
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: canonicalUrl,
      siteName: COMPANY.name,
      locale: COMPANY.seo.locale,
      type: openGraph?.type ?? "website",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: ogTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      images: [ogImage],
      creator: COMPANY.seo.twitterHandle,
      site: COMPANY.seo.twitterHandle,
    },
  };
}

export function buildLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "AccountingService",
    name: COMPANY.name,
    alternateName: COMPANY.shortName,
    description: COMPANY.description,
    url: COMPANY.seo.siteUrl,
    telephone: COMPANY.contact.phoneFormatted,
    email: COMPANY.contact.email,
    foundingDate: COMPANY.founded.toString(),
    address: {
      "@type": "PostalAddress",
      streetAddress: `${COMPANY.contact.address.line1}, ${COMPANY.contact.address.line2}`,
      addressLocality: COMPANY.contact.address.city,
      postalCode: COMPANY.contact.address.postcode,
      addressCountry: "GB",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 51.5891,
      longitude: -0.3073,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "17:30",
      },
    ],
    sameAs: Object.values(COMPANY.social),
    priceRange: "££",
    areaServed: {
      "@type": "Country",
      name: "United Kingdom",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Accountancy & Payroll Services",
    },
  };
}

export function buildServiceSchema(service: {
  title: string;
  description: string;
  price: string;
  url: string;
  serviceType: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    provider: {
      "@type": "AccountingService",
      name: COMPANY.name,
      url: COMPANY.seo.siteUrl,
    },
    serviceType: service.serviceType,
    areaServed: {
      "@type": "Country",
      name: "United Kingdom",
    },
    url: `${COMPANY.seo.siteUrl}${service.url}`,
    offers: {
      "@type": "Offer",
      description: service.price,
      priceCurrency: "GBP",
    },
  };
}

export function buildFAQSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildBreadcrumbSchema(crumbs: { label: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.label,
      item: `${COMPANY.seo.siteUrl}${crumb.href}`,
    })),
  };
}
