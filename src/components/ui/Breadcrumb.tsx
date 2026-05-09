import React from "react";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import type { Breadcrumb as BreadcrumbType } from "@/types";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbSchema } from "@/lib/seo";

type BreadcrumbProps = {
  items: BreadcrumbType[];
  light?: boolean;
};

export function Breadcrumb({ items, light = false }: BreadcrumbProps) {
  const allItems = [{ label: "Home", href: "/" }, ...items];

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(allItems)} />
      <nav aria-label="Breadcrumb">
        <ol
          className="flex items-center flex-wrap gap-1 text-sm"
          itemScope
          itemType="https://schema.org/BreadcrumbList"
        >
          {allItems.map((item, index) => {
            const isLast = index === allItems.length - 1;
            return (
              <li
                key={item.href}
                className="flex items-center gap-1"
                itemProp="itemListElement"
                itemScope
                itemType="https://schema.org/ListItem"
              >
                {index === 0 ? (
                  <Link
                    href={item.href}
                    className={`hover:opacity-100 transition-opacity ${
                      light ? "text-white/60 hover:text-white" : "text-gray-400 hover:text-gray-600"
                    }`}
                    itemProp="item"
                  >
                    <Home className="w-4 h-4" aria-hidden="true" />
                    <span className="sr-only" itemProp="name">{item.label}</span>
                  </Link>
                ) : isLast ? (
                  <span
                    className={`font-medium ${light ? "text-white" : "text-[#2d1b6b]"}`}
                    itemProp="name"
                    aria-current="page"
                  >
                    {item.label}
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    className={`transition-colors ${
                      light ? "text-white/60 hover:text-white" : "text-gray-500 hover:text-[#2d1b6b]"
                    }`}
                    itemProp="item"
                  >
                    <span itemProp="name">{item.label}</span>
                  </Link>
                )}
                <meta itemProp="position" content={String(index + 1)} />
                {!isLast && (
                  <ChevronRight
                    className={`w-3.5 h-3.5 ${light ? "text-white/40" : "text-gray-300"}`}
                    aria-hidden="true"
                  />
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
