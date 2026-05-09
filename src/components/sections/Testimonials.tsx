import React from "react";
import { Star, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/constants/testimonials";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";

export function Testimonials() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: TESTIMONIALS.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Review",
        reviewRating: {
          "@type": "Rating",
          ratingValue: t.rating,
          bestRating: 5,
        },
        author: { "@type": "Person", name: t.name },
        reviewBody: t.quote,
      },
    })),
  };

  return (
    <section className="section-padding bg-[#f8f9fc]" aria-labelledby="testimonials-heading">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Client Reviews"
          title="Trusted by 500+ UK Businesses"
          subtitle="Don't take our word for it — hear from the business owners, freelancers, and landlords who trust us with their finances."
          id="testimonials-heading"
        />

        <ul
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          role="list"
          aria-label="Client testimonials"
        >
          {TESTIMONIALS.map((testimonial) => (
            <li key={testimonial.id}>
              <Card as="article" className="h-full flex flex-col p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex" aria-label={`${testimonial.rating} out of 5 stars`}>
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 text-[#d91e8c] fill-[#d91e8c]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-[#2d1b6b]/10" aria-hidden="true" />
                </div>

                <blockquote className="flex-1">
                  <p className="text-gray-600 text-sm leading-relaxed">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                </blockquote>

                <footer className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between">
                  <div>
                    <cite className="not-italic font-semibold text-gray-800 text-sm">
                      {testimonial.name}
                    </cite>
                    <p className="text-gray-400 text-xs mt-0.5">
                      {testimonial.role} · {testimonial.location}
                    </p>
                  </div>
                  <span className="text-xs text-[#2d1b6b] bg-blue-50 px-2.5 py-1 rounded-full font-medium">
                    {testimonial.service}
                  </span>
                </footer>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
