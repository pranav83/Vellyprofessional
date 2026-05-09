import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CookieBanner } from "@/components/ui/CookieBanner";
import { FloatingActions } from "@/components/ui/FloatingActions";
import { DevToolsRemover } from "@/components/dev-tools-remover";
import { JsonLd } from "@/components/seo/JsonLd";

import { buildLocalBusinessSchema } from "@/lib/seo";
import { COMPANY } from "@/constants/company";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY.seo.siteUrl),

  title: {
    default: `${COMPANY.name} | Accountants & Payroll Services UK`,
    template: `%s | ${COMPANY.shortName}`,
  },

  description: COMPANY.description,

  keywords: [
    "accountant UK",
    "payroll services UK",
    "self assessment tax return",
    "limited company accountant",
    "VAT returns UK",
    "bookkeeping London",
    "Harrow accountant",
    "Making Tax Digital",
    "corporation tax UK",
    "landlord tax return",
  ],

  authors: [
    {
      name: COMPANY.team[0].name,
      url: COMPANY.seo.siteUrl,
    },
  ],

  creator: COMPANY.name,
  publisher: COMPANY.name,

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },

  // ✅ Company favicon/logo
  icons: {
    icon: "/images/vellylogo.png",
    apple: "/images/vellylogo.png",
  },

  openGraph: {
    type: "website",
    locale: COMPANY.seo.locale,
    url: COMPANY.seo.siteUrl,
    siteName: COMPANY.name,
    title: `${COMPANY.name} | Accountants & Payroll UK`,
    description: COMPANY.description,

    images: [
      {
        url: "/images/og-default.png",
        width: 1200,
        height: 630,
        alt: `${COMPANY.name} - Expert UK Accountants`,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    creator: COMPANY.seo.twitterHandle,
    site: COMPANY.seo.twitterHandle,
  },

  verification: {
    google: "your-google-verification-code",
  },

  alternates: {
    canonical: COMPANY.seo.siteUrl,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-GB"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${poppins.variable}`}
      style={{
        fontFamily: "var(--font-inter), system-ui, sans-serif",
      }}
    >
      <head>
        <link rel="manifest" href="/site.webmanifest" />
        <meta
          name="theme-color"
          content={COMPANY.seo.themeColor}
        />

        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                function removeDevTools() {
                  const buttons = document.querySelectorAll('button');

                  buttons.forEach(btn => {
                    if (
                      btn.textContent?.trim() === 'N' ||
                      btn.title?.includes('Dev')
                    ) {
                      btn.remove();
                    }
                  });
                }

                removeDevTools();

                document.addEventListener(
                  'DOMContentLoaded',
                  removeDevTools
                );

                [50, 100, 200, 500, 1000].forEach(ms => {
                  setTimeout(removeDevTools, ms);
                });

                const observer = new MutationObserver(
                  removeDevTools
                );

                observer.observe(document.documentElement, {
                  childList: true,
                  subtree: true,
                });
              })();
            `,
          }}
        />

        <JsonLd data={buildLocalBusinessSchema()} />

        <style>{`
          [data-nextjs-watermark],
          button[aria-label*="Dev Tools"],
          button[title*="Dev Tools"],
          button[title*="Next.js"] {
            display: none !important;
          }
        `}</style>
      </head>

      <body className="min-h-screen flex flex-col bg-white">
        {/* Skip navigation for accessibility */}
        <a href="#main-content" className="skip-nav">
          Skip to main content
        </a>

        <DevToolsRemover />

        <Header />

        <main
          id="main-content"
          className="flex-1"
          tabIndex={-1}
        >
          {children}
        </main>

        <Footer />

        <CookieBanner />

        <FloatingActions />
      </body>
    </html>
  );
}