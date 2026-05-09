import type { Metadata } from "next";
import Link from "next/link";
import { Clock, ArrowRight } from "lucide-react";
import { BLOG_POSTS, BLOG_CATEGORIES } from "@/constants/blog";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { CTA } from "@/components/sections/CTA";
import { generateMetadata as genMeta } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = genMeta({
  title: "Accounting & Tax Blog | UK Business Finance Guides | Velly Pro",
  description:
    "Expert guides on UK tax, payroll, VAT, self assessment, Making Tax Digital, and business accounting. Written by qualified accountants at Velly Professional Services.",
  canonical: "/blog",
});

export default function BlogPage() {
  const featured = BLOG_POSTS.filter((p) => p.featured);
  const rest = BLOG_POSTS.filter((p) => !p.featured);

  return (
    <>
      <section className="gradient-navy py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Blog & Resources", href: "/blog" }]} light />
          <div className="mt-6 max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-black text-white leading-tight">
              Tax & Accounting
              <span className="block text-[#d91e8c]">Knowledge Hub</span>
            </h1>
            <p className="mt-4 text-white/75 text-lg">
              Expert guides and articles to help UK businesses stay compliant, minimise tax,
              and make confident financial decisions. Written by our qualified accountants.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Categories */}
          <div className="flex flex-wrap gap-2 mb-10">
            {BLOG_CATEGORIES.map((cat) => (
              <span
                key={cat}
                className="text-sm px-4 py-1.5 rounded-full border border-gray-200 text-gray-600 cursor-pointer hover:bg-[#2d1b6b] hover:text-white hover:border-[#2d1b6b] transition-all"
              >
                {cat}
              </span>
            ))}
          </div>

          {/* Featured articles */}
          <h2 className="text-xl font-bold text-[#2d1b6b] mb-6">Featured Articles</h2>
          <ul className="grid md:grid-cols-3 gap-6 mb-12" role="list">
            {featured.map((post) => (
              <li key={post.slug}>
                <Card hover as="article" className="h-full flex flex-col">
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-2 mb-3">
                      <Badge variant="navy">{post.category}</Badge>
                      <span className="flex items-center gap-1 text-xs text-gray-400">
                        <Clock className="w-3 h-3" aria-hidden="true" />
                        {post.readTime}
                      </span>
                    </div>
                    <h3 className="font-bold text-gray-800 mb-2 leading-snug">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="hover:text-[#2d1b6b] transition-colors"
                      >
                        {post.title}
                      </Link>
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed flex-1">{post.excerpt}</p>
                    <div className="mt-4 flex items-center justify-between pt-4 border-t border-gray-100">
                      <time dateTime={post.date} className="text-xs text-gray-400">
                        {formatDate(post.date)}
                      </time>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="flex items-center gap-1 text-xs font-semibold text-[#2d1b6b] hover:text-[#1e1149] group"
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

          {/* All articles */}
          {rest.length > 0 && (
            <>
              <h2 className="text-xl font-bold text-[#2d1b6b] mb-6">All Articles</h2>
              <ul className="space-y-4" role="list">
                {rest.map((post) => (
                  <li key={post.slug}>
                    <article className="flex gap-5 p-5 rounded-2xl border border-gray-100 hover:border-[#2d1b6b]/20 hover:shadow-sm transition-all">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-bold text-[#2d1b6b] bg-blue-50 px-2.5 py-0.5 rounded-full">
                            {post.category}
                          </span>
                          <span className="text-xs text-gray-400 flex items-center gap-1">
                            <Clock className="w-3 h-3" aria-hidden="true" />
                            {post.readTime}
                          </span>
                        </div>
                        <h3 className="font-bold text-gray-800 mb-1">
                          <Link href={`/blog/${post.slug}`} className="hover:text-[#2d1b6b] transition-colors">
                            {post.title}
                          </Link>
                        </h3>
                        <p className="text-gray-500 text-sm">{post.excerpt}</p>
                      </div>
                      <div className="shrink-0 text-right">
                        <time dateTime={post.date} className="text-xs text-gray-400 block mb-2">
                          {formatDate(post.date)}
                        </time>
                        <Link
                          href={`/blog/${post.slug}`}
                          className="text-xs font-semibold text-[#2d1b6b] hover:underline"
                          aria-label={`Read: ${post.title}`}
                        >
                          Read â†’
                        </Link>
                      </div>
                    </article>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </section>

      <CTA variant="minimal" title="Need Expert Advice?" subtitle="Our qualified accountants are here to help with any tax or accounting question." />
    </>
  );
}
