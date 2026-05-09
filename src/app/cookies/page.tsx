import type { Metadata } from "next";
import { ShieldCheck, Lock, Settings2, BarChart3, Megaphone } from "lucide-react";
import { COMPANY } from "@/constants/company";
import { COOKIE_CATEGORIES } from "@/lib/cookies";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ManageCookiesButton } from "@/components/ui/ManageCookiesButton";
import { generateMetadata as genMeta } from "@/lib/seo";
import type { CookieCategory } from "@/lib/cookies";

export const metadata: Metadata = genMeta({
  title: "Cookie Policy | Velly Professional Services",
  description:
    "Our Cookie Policy explains what cookies we use, why we use them, and how you can manage your cookie preferences at any time.",
  canonical: "/cookies",
});

const categoryIcons: Record<CookieCategory, React.ElementType> = {
  necessary: Lock,
  functional: Settings2,
  analytics: BarChart3,
  marketing: Megaphone,
};

const cookieTable: {
  category: CookieCategory;
  name: string;
  provider: string;
  purpose: string;
  duration: string;
  type: "First-party" | "Third-party";
}[] = [
  // Necessary
  {
    category: "necessary",
    name: "vellypro_cookie_consent",
    provider: "vellypro.co.uk",
    purpose: "Stores your cookie consent preferences so you are not asked repeatedly.",
    duration: "1 year",
    type: "First-party",
  },
  {
    category: "necessary",
    name: "__csrf_token",
    provider: "vellypro.co.uk",
    purpose: "Protects contact and submission forms against cross-site request forgery attacks.",
    duration: "Session",
    type: "First-party",
  },
  // Functional
  {
    category: "functional",
    name: "vellypro_prefs",
    provider: "vellypro.co.uk",
    purpose: "Remembers user interface preferences such as accessibility settings.",
    duration: "6 months",
    type: "First-party",
  },
  // Analytics
  {
    category: "analytics",
    name: "_ga",
    provider: "Google Analytics",
    purpose: "Registers a unique ID used to generate statistical data about how visitors use the website.",
    duration: "2 years",
    type: "Third-party",
  },
  {
    category: "analytics",
    name: "_ga_XXXXXXXX",
    provider: "Google Analytics",
    purpose: "Used by Google Analytics 4 to persist session state.",
    duration: "2 years",
    type: "Third-party",
  },
  {
    category: "analytics",
    name: "va_*",
    provider: "Vercel Analytics",
    purpose: "Collects anonymous data on page views and site performance. No personal data stored.",
    duration: "Session",
    type: "First-party",
  },
  // Marketing
  {
    category: "marketing",
    name: "_gcl_au",
    provider: "Google Ads",
    purpose: "Used by Google Ads to store and track conversion information.",
    duration: "90 days",
    type: "Third-party",
  },
  {
    category: "marketing",
    name: "_fbp",
    provider: "Meta (Facebook)",
    purpose: "Used by Facebook to deliver a series of advertising products including real-time bidding.",
    duration: "90 days",
    type: "Third-party",
  },
];

const categoryColorMap: Record<CookieCategory, { bg: string; text: string; iconBg: string; iconColor: string }> = {
  necessary: { bg: "bg-green-50", text: "text-green-700", iconBg: "bg-green-100", iconColor: "text-green-600" },
  functional: { bg: "bg-blue-50", text: "text-blue-700", iconBg: "bg-blue-100", iconColor: "text-blue-600" },
  analytics: { bg: "bg-purple-50", text: "text-purple-700", iconBg: "bg-purple-100", iconColor: "text-purple-600" },
  marketing: { bg: "bg-orange-50", text: "text-orange-700", iconBg: "bg-orange-100", iconColor: "text-orange-600" },
};

export default function CookiesPage() {
  return (
    <>
      {/* Hero */}
      <section className="gradient-navy py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Cookie Policy", href: "/cookies" }]} light />
          <div className="mt-6 flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6 text-[#d91e8c]" aria-hidden="true" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-black text-white leading-tight">
                Cookie Policy
              </h1>
              <p className="mt-2 text-white/70 text-base max-w-xl">
                How Velly Professional Services uses cookies and similar technologies, and how
                you can control them.
              </p>
              <p className="mt-2 text-white/40 text-sm">Last updated: January 2026</p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">

        {/* Manage preferences CTA */}
        <div className="bg-[#2d1b6b]/5 border border-[#2d1b6b]/15 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between">
          <div>
            <h2 className="font-bold text-[#2d1b6b] text-base">Manage Your Preferences</h2>
            <p className="text-gray-500 text-sm mt-0.5">
              You can update your cookie choices at any time using the button below.
            </p>
          </div>
          <ManageCookiesButton variant="button" className="shrink-0" />
        </div>

        {/* What are cookies */}
        <section aria-labelledby="what-are-cookies">
          <h2 id="what-are-cookies" className="text-2xl font-black text-[#2d1b6b] mb-4">
            1. What Are Cookies?
          </h2>
          <div className="prose-navy space-y-3 text-sm text-gray-600 leading-relaxed">
            <p>
              Cookies are small text files placed on your device (computer, phone, or tablet) when
              you visit a website. They are widely used to make websites work more efficiently, to
              remember your preferences, and to provide information to website owners.
            </p>
            <p>
              We also use similar technologies such as{" "}
              <strong>local storage</strong> (for storing your cookie consent choice) and{" "}
              <strong>pixel tags</strong> (for analytics and advertising measurement).
            </p>
            <p>
              Under the UK GDPR and the Privacy and Electronic Communications Regulations (PECR),
              we are required to obtain your consent before placing any non-essential cookies on
              your device. Strictly necessary cookies do not require consent.
            </p>
          </div>
        </section>

        {/* Cookie categories */}
        <section aria-labelledby="cookie-categories">
          <h2 id="cookie-categories" className="text-2xl font-black text-[#2d1b6b] mb-6">
            2. The Cookies We Use
          </h2>
          <div className="space-y-5">
            {COOKIE_CATEGORIES.map((category) => {
              const Icon = categoryIcons[category.id];
              const colors = categoryColorMap[category.id];
              const categoryCookies = cookieTable.filter((c) => c.category === category.id);

              return (
                <div
                  key={category.id}
                  className="rounded-2xl border border-gray-100 overflow-hidden"
                >
                  {/* Category header */}
                  <div className={`flex items-start gap-4 p-5 ${colors.bg}`}>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${colors.iconBg}`}>
                      <Icon className={`w-5 h-5 ${colors.iconColor}`} aria-hidden="true" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className={`font-black text-base ${colors.text}`}>
                          {category.label}
                        </h3>
                        {category.required ? (
                          <span className="text-xs font-bold bg-green-600 text-white px-2.5 py-0.5 rounded-full">
                            Always Active
                          </span>
                        ) : (
                          <span className="text-xs font-semibold text-gray-500 bg-gray-100 px-2.5 py-0.5 rounded-full">
                            Requires Consent
                          </span>
                        )}
                      </div>
                      <p className="text-gray-600 text-sm mt-1 leading-relaxed">
                        {category.description}
                      </p>
                    </div>
                  </div>

                  {/* Cookies table for this category */}
                  {categoryCookies.length > 0 && (
                    <div className="overflow-x-auto">
                      <table
                        className="w-full text-xs"
                        aria-label={`${category.label} cookies`}
                      >
                        <thead className="bg-gray-50 border-y border-gray-100">
                          <tr>
                            <th className="text-left px-4 py-2.5 font-bold text-gray-500 uppercase tracking-wider">
                              Cookie Name
                            </th>
                            <th className="text-left px-4 py-2.5 font-bold text-gray-500 uppercase tracking-wider">
                              Provider
                            </th>
                            <th className="text-left px-4 py-2.5 font-bold text-gray-500 uppercase tracking-wider hidden md:table-cell">
                              Purpose
                            </th>
                            <th className="text-left px-4 py-2.5 font-bold text-gray-500 uppercase tracking-wider">
                              Duration
                            </th>
                            <th className="text-left px-4 py-2.5 font-bold text-gray-500 uppercase tracking-wider hidden sm:table-cell">
                              Type
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {categoryCookies.map((cookie, i) => (
                            <tr
                              key={cookie.name}
                              className={i % 2 === 0 ? "bg-white" : "bg-gray-50/50"}
                            >
                              <td className="px-4 py-3 font-mono font-semibold text-gray-700 whitespace-nowrap">
                                {cookie.name}
                              </td>
                              <td className="px-4 py-3 text-gray-600 whitespace-nowrap">
                                {cookie.provider}
                              </td>
                              <td className="px-4 py-3 text-gray-500 hidden md:table-cell">
                                {cookie.purpose}
                              </td>
                              <td className="px-4 py-3 text-gray-600 whitespace-nowrap">
                                {cookie.duration}
                              </td>
                              <td className="px-4 py-3 hidden sm:table-cell">
                                <span
                                  className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                                    cookie.type === "First-party"
                                      ? "bg-blue-50 text-blue-600"
                                      : "bg-orange-50 text-orange-600"
                                  }`}
                                >
                                  {cookie.type}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Your rights */}
        <section aria-labelledby="your-rights">
          <h2 id="your-rights" className="text-2xl font-black text-[#2d1b6b] mb-4">
            3. Your Rights & Choices
          </h2>
          <div className="space-y-4 text-sm text-gray-600 leading-relaxed">
            <p>
              Under the UK GDPR and PECR, you have the right to consent to or refuse cookies (other
              than strictly necessary cookies), and to withdraw your consent at any time. Withdrawing
              consent is as easy as giving it.
            </p>
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                {
                  title: "Change Preferences",
                  desc: "Use the 'Manage Cookie Preferences' button on this page or in the website footer to open the cookie settings panel and update your choices.",
                },
                {
                  title: "Browser Settings",
                  desc: "Most browsers allow you to refuse cookies via their settings. Note that disabling all cookies may affect website functionality. See your browser's help guide for instructions.",
                },
                {
                  title: "Opt-Out Links",
                  desc: "Google Analytics opt-out: tools.google.com/dlpage/gaoptout. Meta opt-out: facebook.com/settings/?tab=ads. For other third parties, see their individual privacy policies.",
                },
              ].map(({ title, desc }) => (
                <div
                  key={title}
                  className="bg-[#f8f9fc] rounded-2xl p-5 border border-gray-100"
                >
                  <h3 className="font-bold text-gray-800 text-sm mb-2">{title}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Consent record */}
        <section aria-labelledby="consent-record">
          <h2 id="consent-record" className="text-2xl font-black text-[#2d1b6b] mb-4">
            4. How We Record Consent
          </h2>
          <div className="text-sm text-gray-600 leading-relaxed space-y-3">
            <p>
              When you interact with our cookie banner, we store your preferences in your
              browser&apos;s <strong>local storage</strong> under the key{" "}
              <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs font-mono">
                vellypro_cookie_consent
              </code>
              . This record includes:
            </p>
            <ul className="space-y-1.5 pl-4">
              {[
                "Which categories you accepted or declined",
                "The timestamp (date and time) when consent was given",
                "The policy version number — if we update our cookie policy, we will ask for your consent again",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#d91e8c] shrink-0 mt-1.5" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <p>
              No consent data is transmitted to our servers — it exists only on your device. You
              can delete it at any time by clearing your browser&apos;s local storage, or by
              clicking &ldquo;Reject All&rdquo; in the cookie settings panel.
            </p>
          </div>
        </section>

        {/* Third parties */}
        <section aria-labelledby="third-parties">
          <h2 id="third-parties" className="text-2xl font-black text-[#2d1b6b] mb-4">
            5. Third-Party Cookies
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed mb-4">
            Some cookies on our website are set by third-party services. We only activate
            third-party cookies if you have consented to the relevant category. Third-party
            providers have their own privacy policies:
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { name: "Google Analytics", url: "https://policies.google.com/privacy", category: "Analytics" },
              { name: "Vercel Analytics", url: "https://vercel.com/legal/privacy-policy", category: "Analytics" },
              { name: "Google Ads", url: "https://policies.google.com/privacy", category: "Marketing" },
              { name: "Meta (Facebook)", url: "https://www.facebook.com/privacy/policy", category: "Marketing" },
            ].map(({ name, url, category }) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:border-[#2d1b6b]/20 hover:shadow-sm transition-all group"
              >
                <div>
                  <span className="font-semibold text-sm text-gray-800 group-hover:text-[#2d1b6b]">
                    {name}
                  </span>
                  <span className="block text-xs text-gray-400 mt-0.5">{category} cookies</span>
                </div>
                <span className="text-xs text-[#2d1b6b] font-semibold group-hover:underline">
                  Privacy Policy â†’
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* Policy updates */}
        <section aria-labelledby="policy-updates">
          <h2 id="policy-updates" className="text-2xl font-black text-[#2d1b6b] mb-4">
            6. Changes to This Policy
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            We may update this Cookie Policy from time to time. When we do, we will update the
            &ldquo;Last updated&rdquo; date at the top of this page. If the changes are significant,
            we will re-display the cookie consent banner and ask for your consent again (the policy
            version number will change). We encourage you to review this page periodically.
          </p>
        </section>

        {/* Contact */}
        <section aria-labelledby="cookie-contact">
          <h2 id="cookie-contact" className="text-2xl font-black text-[#2d1b6b] mb-4">
            7. Contact Us
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            If you have any questions about how we use cookies, please contact us at{" "}
            <a
              href={`mailto:${COMPANY.contact.email}`}
              className="text-[#2d1b6b] underline font-medium"
            >
              {COMPANY.contact.email}
            </a>{" "}
            or write to us at {COMPANY.contact.address.full}. You can also lodge a complaint
            with the{" "}
            <a
              href="https://ico.org.uk"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#2d1b6b] underline font-medium"
            >
              Information Commissioner&apos;s Office (ICO)
            </a>
            .
          </p>
        </section>

        {/* Bottom manage CTA */}
        <div className="bg-[#2d1b6b] rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between">
          <div>
            <h2 className="font-bold text-white text-base">Update Your Cookie Preferences</h2>
            <p className="text-white/60 text-sm mt-0.5">
              Change your mind at any time — it takes just a few seconds.
            </p>
          </div>
          <ManageCookiesButton
            variant="button"
            className="shrink-0 !border-white/30 !text-white hover:!bg-white/10"
          />
        </div>
      </div>
    </>
  );
}
