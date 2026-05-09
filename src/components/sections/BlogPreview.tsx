import React from "react";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { BLOG_POSTS } from "@/constants/blog";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { formatDate } from "@/lib/utils";

export function BlogPreview() {
  const featured = BLOG_POSTS.filter((p) => p.featured).slice(0, 3);

  return (
    <section className="section-padding bg-white" aria-labelledby="blog-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Knowledge Hub"
          title="Tax & Accounting Guides"
          subtitle="Expert insights to help UK businesses stay compliant, save tax, and make informed financial decisions."
          id="blog-heading"
        />

        <ul className="grid grid-cols-1 md:grid-cols-3 gap-6" role="list">
          {featured.map((post) => (
            <li key={post.slug}>
              <Card hover as="article" className="h-full flex flex-col">
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 mb-3">
                    <Badge variant="outline-navy">{post.category}</Badge>
                    <span className="flex items-center gap-1 text-xs text-gray-400">
                      <Clock className="w-3 h-3" aria-hidden="true" />
                      {post.readTime}
                    </span>
                  </div>
                  <h3 className="font-bold text-gray-800 mb-2 leading-snug text-base">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="hover:text-[#2d1b6b] transition-colors"
                    >
                      {post.title}
                    </Link>
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed flex-1">
                    {post.excerpt}
                  </p>
                  <div className="mt-4 flex items-center justify-between pt-4 border-t border-gray-100">
                    <time
                      dateTime={post.date}
                      className="text-xs text-gray-400"
                    >
                      {formatDate(post.date)}
                    </time>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="flex items-center gap-1 text-xs font-semibold text-[#2d1b6b] hover:text-[#1e1149] transition-colors group"
                      aria-label={`Read: ${post.title}`}
                    >
                      Read more
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </Card>
            </li>
          ))}
        </ul>

        <div className="mt-10 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-[#2d1b6b] font-semibold hover:text-[#1e1149] transition-colors group"
          >
            View all articles and guides
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
