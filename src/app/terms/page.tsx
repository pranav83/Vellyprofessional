import type { Metadata } from "next";
import { COMPANY } from "@/constants/company";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { generateMetadata as genMeta } from "@/lib/seo";

export const metadata: Metadata = genMeta({
  title: "Terms of Service | Velly Professional Services",
  description: "Terms and conditions for using Velly Professional Services accounting and payroll services.",
  canonical: "/terms",
  noIndex: false,
});

export default function TermsPage() {
  return (
    <>
      <section className="gradient-navy py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: "Terms of Service", href: "/terms" }]} light />
          <h1 className="mt-4 text-3xl font-black text-white">Terms of Service</h1>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose-navy">
            <p className="text-sm text-gray-400 mb-8">Last updated: January 2026</p>

            <h2>1. Introduction</h2>
            <p>
              These Terms of Service govern your use of the website at vellypro.co.uk and the services provided by {COMPANY.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;). By engaging our services, you agree to these terms.
            </p>

            <h2>2. Services</h2>
            <p>We provide accountancy, payroll, tax, and bookkeeping services to UK businesses and individuals. The specific scope of services will be agreed in a separate engagement letter prior to commencement of work.</p>

            <h2>3. Fees</h2>
            <p>All fees are agreed in advance and fixed. We will not charge additional fees without your prior written consent. All fees are quoted exclusive of VAT at the prevailing rate.</p>

            <h2>4. Client Responsibilities</h2>
            <p>You are responsible for providing accurate and complete information necessary for us to perform our services. We cannot be held liable for errors resulting from incomplete or inaccurate information provided by you.</p>

            <h2>5. Limitations of Liability</h2>
            <p>Our liability is limited to the fees paid for the relevant service. We are not liable for indirect losses, loss of profits, or consequential damages.</p>

            <h2>6. Confidentiality</h2>
            <p>We maintain strict confidentiality regarding all client information. We will not disclose your information to third parties except as required by law or with your consent.</p>

            <h2>7. Governing Law</h2>
            <p>These terms are governed by the laws of England and Wales. Any disputes shall be subject to the exclusive jurisdiction of the courts of England and Wales.</p>

            <h2>8. Contact</h2>
            <p>For queries about these terms: {COMPANY.contact.email}</p>
          </div>
        </div>
      </section>
    </>
  );
}
