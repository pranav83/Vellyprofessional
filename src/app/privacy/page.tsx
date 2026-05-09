import type { Metadata } from "next";
import { COMPANY } from "@/constants/company";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { generateMetadata as genMeta } from "@/lib/seo";

export const metadata: Metadata = genMeta({
  title: "Privacy Policy | Velly Professional Services",
  description: "Privacy Policy for Velly Professional Services Ltd — how we collect, use, and protect your personal data.",
  canonical: "/privacy",
  noIndex: false,
});

export default function PrivacyPage() {
  return (
    <>
      <section className="gradient-navy py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Privacy Policy", href: "/privacy" }]} light />
          <h1 className="mt-4 text-3xl font-black text-white">Privacy Policy</h1>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose-navy">
            <p className="text-sm text-gray-400 mb-8">Last updated: January 2026</p>

            <h2>1. Who We Are</h2>
            <p>
              {COMPANY.name} (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;) is the data controller for personal information you provide to us. Our registered address is {COMPANY.contact.address.full}.
            </p>

            <h2>2. What Data We Collect</h2>
            <p>We collect the following personal data when you use our website or services:</p>
            <ul>
              <li>Name, email address, and phone number (contact forms)</li>
              <li>Financial information required to provide accounting services (UTR, NI number, income details)</li>
              <li>Technical data including IP address, browser type, and site usage data (analytics)</li>
            </ul>

            <h2>3. How We Use Your Data</h2>
            <ul>
              <li>To provide accountancy, payroll, and tax services you have requested</li>
              <li>To respond to enquiries and provide support</li>
              <li>To comply with HMRC legal obligations</li>
              <li>To send relevant service updates (you can opt out at any time)</li>
            </ul>

            <h2>4. Legal Basis for Processing</h2>
            <p>We process your data under the following legal bases:</p>
            <ul>
              <li><strong>Contract:</strong> where processing is necessary to provide our services</li>
              <li><strong>Legal obligation:</strong> HMRC reporting requirements</li>
              <li><strong>Legitimate interests:</strong> improving our services and responding to enquiries</li>
              <li><strong>Consent:</strong> for marketing communications</li>
            </ul>

            <h2>5. Data Sharing</h2>
            <p>We only share your data with HMRC and Companies House as required by law, and with trusted software providers (such as Xero, QuickBooks) necessary to provide our services. We do not sell your data.</p>

            <h2>6. Data Retention</h2>
            <p>We retain client records for 7 years in accordance with HMRC requirements. Contact enquiry data is retained for 2 years.</p>

            <h2>7. Your Rights</h2>
            <p>Under UK GDPR, you have the right to access, correct, or delete your personal data, object to processing, and request data portability. Contact us at {COMPANY.contact.email} to exercise these rights.</p>

            <h2>8. Cookies</h2>
            <p>We use essential cookies to operate our website and analytics cookies to understand usage. See our <a href="/cookies">Cookie Policy</a> for details.</p>

            <h2>9. Contact</h2>
            <p>For privacy enquiries: {COMPANY.contact.email} or {COMPANY.contact.address.full}.</p>
            <p>You may also complain to the ICO at <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer">ico.org.uk</a>.</p>
          </div>
        </div>
      </section>
    </>
  );
}
