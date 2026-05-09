"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS, type FAQItem } from "@/constants/faq";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { buildFAQSchema } from "@/lib/seo";
import { cn } from "@/lib/utils";

type FAQProps = {
  category?: FAQItem["category"];
  limit?: number;
  showAll?: boolean;
};

export function FAQ({ category, limit, showAll = false }: FAQProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  const items = FAQ_ITEMS.filter((item) => !category || item.category === category).slice(
    0,
    limit
  );

  const schemaItems = items.map((item) => ({
    question: item.question,
    answer: item.answer,
  }));

  return (
    <section className="section-padding bg-white" aria-labelledby="faq-heading">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFAQSchema(schemaItems)) }}
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="FAQ"
          title="Frequently Asked Questions"
          subtitle="Common questions about our accountancy and tax services."
          id="faq-heading"
        />

        <div className="space-y-3" role="list">
          {items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={cn(
                  "rounded-2xl border transition-all duration-200",
                  isOpen
                    ? "border-[#2d1b6b]/30 shadow-md"
                    : "border-gray-200 hover:border-[#2d1b6b]/20"
                )}
                role="listitem"
              >
                <button
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="w-full flex items-center justify-between gap-4 p-5 text-left"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${item.id}`}
                  id={`faq-question-${item.id}`}
                >
                  <span className="font-semibold text-gray-800 text-sm leading-snug">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={cn(
                      "w-5 h-5 text-[#2d1b6b] shrink-0 transition-transform duration-200",
                      isOpen && "rotate-180"
                    )}
                    aria-hidden="true"
                  />
                </button>

                <div
                  id={`faq-answer-${item.id}`}
                  role="region"
                  aria-labelledby={`faq-question-${item.id}`}
                  hidden={!isOpen}
                >
                  <p className="px-5 pb-5 text-gray-500 text-sm leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {!showAll && (
          <div className="mt-8 text-center">
            <a
              href="/contact"
              className="text-[#2d1b6b] font-semibold text-sm hover:underline"
            >
              Still have questions? Contact us for a free consultation â†’
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
