# Velly Professional Services — Next.js Website

A production-grade Next.js 15 website for **Velly Professional Services Ltd** (vellypro.co.uk), a UK accountancy and payroll firm based in Harrow. Built with a 2030-forward approach: performance-first, accessibility-compliant, SEO-optimised, and designed for conversion.

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Tech Stack](#2-tech-stack)
3. [Directory Structure](#3-directory-structure)
4. [Getting Started](#4-getting-started)
5. [Pages & Routes](#5-pages--routes)
6. [Constants Architecture](#6-constants-architecture)
7. [Components](#7-components)
8. [SEO Strategy](#8-seo-strategy)
9. [Accessibility (WCAG 2.1 AA)](#9-accessibility-wcag-21-aa)
10. [Forms & Self Assessment Feature](#10-forms--self-assessment-feature)
11. [Payroll Page — Dedicated SEO](#11-payroll-page--dedicated-seo)
12. [Competitive Analysis Summary](#12-competitive-analysis-summary)
13. [Design System](#13-design-system)
14. [Deployment](#14-deployment)
15. [Environment Variables](#15-environment-variables)
16. [Extending the Site](#16-extending-the-site)
17. [Future Roadmap (2030 Vision)](#17-future-roadmap-2030-vision)

---

## 1. Project Overview

### Client
**Velly Professional Services Ltd**
- Founded: 2012 by Keyur Shah (ACCA)
- Based in: 9 St Mary View, Kenton, Harrow, HA3 8ED
- Services: Accountancy, Payroll, Self Assessment, VAT, Corporation Tax, Bookkeeping, Landlord Tax, Startup Accounting
- Phone: 07886105783 · Email: admin@vellypro.co.uk

### Goals
1. Replicate and improve all content from the existing vellypro.co.uk website
2. Add a dedicated, SEO-optimised **Payroll Services** page
3. Build an interactive **Self Assessment submission flow** so clients can request their return online in 3–5 minutes
4. Achieve **WCAG 2.1 AA** accessibility compliance
5. Implement a complete **SEO infrastructure** (sitemap, robots, JSON-LD structured data)
6. Design for conversions — every page drives users to a CTA
7. Think ahead to 2030: progressive, extensible architecture

---

## 2. Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| **Next.js** | 16.x | App Router, SSG/SSR, sitemap, robots |
| **React** | 19.x | UI framework |
| **TypeScript** | 5.x | Type safety throughout |
| **Tailwind CSS** | 4.x | Utility-first styling |
| **React Hook Form** | 7.x | Form state management |
| **Zod** | 3.x | Schema validation for all forms |
| **@hookform/resolvers** | 3.x | Connect Zod to React Hook Form |
| **Lucide React** | Latest | Icon library (tree-shaken) |
| **clsx + tailwind-merge** | Latest | Conditional class names safely merged |
| **class-variance-authority** | Latest | Variant-based component styles |
| **Inter + Poppins** | Google Fonts | Typography — loaded via `next/font` |

No additional CSS frameworks, no heavy animation libraries, no unnecessary dependencies.

---

## 3. Directory Structure

```
src/
├── app/                          # Next.js App Router pages
│   ├── layout.tsx                # Root layout — Header, Footer, SEO meta
│   ├── page.tsx                  # Home page (/)
│   ├── globals.css               # Global styles, CSS custom properties, Tailwind
│   ├── sitemap.ts                # Auto-generated XML sitemap
│   ├── robots.ts                 # robots.txt
│   ├── about/page.tsx            # /about
│   ├── contact/page.tsx          # /contact
│   ├── packages/page.tsx         # /packages — pricing
│   ├── blog/page.tsx             # /blog — article index
│   ├── vacancies/page.tsx        # /vacancies
│   ├── privacy/page.tsx          # /privacy
│   ├── terms/page.tsx            # /terms
│   ├── submit-self-assessment/   # /submit-self-assessment — main feature
│   │   └── page.tsx
│   └── services/
│       ├── page.tsx              # /services — all services
│       ├── self-assessment/      # /services/self-assessment
│       ├── payroll/              # /services/payroll — dedicated SEO page
│       ├── limited-company/      # /services/limited-company
│       ├── bookkeeping/          # /services/bookkeeping
│       ├── vat-returns/          # /services/vat-returns
│       ├── corporation-tax/      # /services/corporation-tax
│       ├── landlord-tax/         # /services/landlord-tax
│       └── startup-accounting/   # /services/startup-accounting
│
├── components/
│   ├── layout/
│   │   ├── Header.tsx            # Sticky header — desktop nav with dropdowns, mobile menu
│   │   └── Footer.tsx            # Full footer — links, contact, accreditations
│   ├── ui/
│   │   ├── Button.tsx            # Multi-variant button (primary/secondary/outline/ghost/gold)
│   │   ├── Badge.tsx             # Status/label badge
│   │   ├── Card.tsx              # Card + CardHeader + CardBody + CardFooter
│   │   ├── SectionHeader.tsx     # Reusable section title with label + subtitle
│   │   └── Breadcrumb.tsx        # Accessible breadcrumb with JSON-LD
│   ├── sections/
│   │   ├── Hero.tsx              # Homepage hero with services quick-access
│   │   ├── StatsBar.tsx          # Stats bar (clients, experience, response, fees)
│   │   ├── ServicesGrid.tsx      # 8-service grid
│   │   ├── WhyUs.tsx             # 6 USP cards
│   │   ├── PricingPreview.tsx    # 3-tier pricing cards
│   │   ├── Testimonials.tsx      # 6-client testimonial grid
│   │   ├── FAQ.tsx               # Accordion FAQ with JSON-LD FAQPage schema
│   │   ├── BlogPreview.tsx       # 3 featured blog posts
│   │   ├── CTA.tsx               # Call-to-action block (2 variants)
│   │   └── ServicePageTemplate.tsx  # Shared template for service pages
│   ├── forms/
│   │   ├── SelfAssessmentForm.tsx  # 4-step self assessment submission wizard
│   │   └── ContactForm.tsx         # Contact form with preferred contact selector
│   └── seo/
│       └── JsonLd.tsx            # Inline JSON-LD script component
│
├── constants/                    # ALL data lives here — never hardcoded in components
│   ├── company.ts                # Company info, contact, stats, team, accreditations
│   ├── services.ts               # 8 service definitions with all metadata
│   ├── pricing.ts                # 3 monthly packages + standalone prices
│   ├── navigation.ts             # Nav items + footer links
│   ├── testimonials.ts           # 6 client testimonials
│   ├── faq.ts                    # 10 FAQ items with categories
│   └── blog.ts                   # Blog posts + categories
│
├── lib/
│   ├── utils.ts                  # cn(), formatPrice(), formatDate(), slugify()
│   └── seo.ts                    # generateMetadata(), buildLocalBusinessSchema(),
│                                 # buildServiceSchema(), buildFAQSchema(),
│                                 # buildBreadcrumbSchema()
│
└── types/
    └── index.ts                  # SelfAssessmentFormData, ContactFormData, PageMetadata
```

---

## 4. Getting Started

### Prerequisites
- Node.js 20+ 
- npm 10+

### Install

```bash
cd vellyprofessionals
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Type check

```bash
npx tsc --noEmit
```

### Build for production

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

---

## 5. Pages & Routes

| Route | File | Description |
|-------|------|-------------|
| `/` | `app/page.tsx` | Homepage — Hero, Stats, Services, Why Us, Pricing, Testimonials, FAQ, Blog, CTA |
| `/services` | `app/services/page.tsx` | All 8 services overview |
| `/services/self-assessment` | `app/services/self-assessment/page.tsx` | Self Assessment — who needs to file, MTD ITSA notice, submit CTA |
| `/services/payroll` | `app/services/payroll/page.tsx` | **Dedicated Payroll SEO page** — packages, penalties, RTI explainer |
| `/services/limited-company` | `app/services/limited-company/page.tsx` | Limited company accounting |
| `/services/bookkeeping` | `app/services/bookkeeping/page.tsx` | Bookkeeping & MTD |
| `/services/vat-returns` | `app/services/vat-returns/page.tsx` | VAT returns & MTD VAT |
| `/services/corporation-tax` | `app/services/corporation-tax/page.tsx` | CT600 corporation tax |
| `/services/landlord-tax` | `app/services/landlord-tax/page.tsx` | Landlord & property tax |
| `/services/startup-accounting` | `app/services/startup-accounting/page.tsx` | Startup & company formation |
| `/submit-self-assessment` | `app/submit-self-assessment/page.tsx` | **4-step self assessment submission wizard** |
| `/packages` | `app/packages/page.tsx` | Full pricing — monthly packages + standalone |
| `/about` | `app/about/page.tsx` | Company story, team, values, accreditations |
| `/contact` | `app/contact/page.tsx` | Contact form, office info, contact methods |
| `/blog` | `app/blog/page.tsx` | Blog index — featured + all articles |
| `/vacancies` | `app/vacancies/page.tsx` | Job listings + speculative applications |
| `/privacy` | `app/privacy/page.tsx` | GDPR-compliant privacy policy |
| `/terms` | `app/terms/page.tsx` | Terms of service |
| `/sitemap.xml` | `app/sitemap.ts` | Auto-generated XML sitemap (Next.js native) |
| `/robots.txt` | `app/robots.ts` | robots.txt |

---

## 6. Constants Architecture

**Every piece of data lives in `src/constants/`**. Components never hardcode business data — they import from constants. This single-source-of-truth architecture means:

- Updating the phone number means editing one file (`company.ts`), and it propagates everywhere
- Adding a new service means adding one entry to `services.ts`, and it appears in the services grid, services page, sitemap, and footer automatically
- Pricing changes are made in `pricing.ts` only

### `constants/company.ts`
The single source of truth for all company information:
- `COMPANY.contact.phone` — phone number
- `COMPANY.contact.whatsapp` — WhatsApp link
- `COMPANY.stats` — the 4 stat blocks used on homepage and about page
- `COMPANY.team` — team members (used on About page)
- `COMPANY.accreditations` — badge list
- `COMPANY.seo.siteUrl` — used by sitemap, canonical URLs, JSON-LD

### `constants/services.ts`
Defines all 8 service objects. Each has:
- `id`, `slug`, `title`, `shortTitle`
- `description`, `longDescription`, `tagline`
- `icon` — Lucide icon name string
- `price`, `priceNote`
- `features` — bullet list of what's included
- `highlights` — 4 key selling points
- `seoKeywords` — used in page metadata
- `schema.serviceType` — used for JSON-LD

The helper `getServiceBySlug(slug)` is used by all individual service pages.

### `constants/navigation.ts`
- `NAV_ITEMS` — used by Header for both desktop and mobile navigation
- `FOOTER_LINKS` — 4 columns of footer links
- Each nav item can have `children[]` for dropdown submenus

---

## 7. Components

### Button (`components/ui/Button.tsx`)
The universal button/link component. Handles:
- 5 visual variants: `primary`, `secondary`, `outline`, `ghost`, `gold`
- 4 sizes: `sm`, `md`, `lg`, `xl`
- Renders as `<Link>` for internal URLs, `<a target="_blank">` for external, `<button>` otherwise
- `loading` state shows accessible spinner
- Full `aria-label`, `aria-busy`, and `aria-disabled` support

**Usage:**
```tsx
<Button href="/contact" variant="primary" size="lg">
  Get Free Consultation
</Button>

<Button onClick={handleSubmit} variant="gold" loading={submitting}>
  Submit
</Button>
```

### Card (`components/ui/Card.tsx`)
Flexible card container. `hover` prop adds lift animation. `as` prop sets the HTML element.

### SectionHeader (`components/ui/SectionHeader.tsx`)
Consistent section titles with optional eyebrow label and subtitle. Supports `light` mode for dark backgrounds. Accepts `id` for `aria-labelledby` associations.

### Breadcrumb (`components/ui/Breadcrumb.tsx`)
Accessible breadcrumb with:
- `aria-label="Breadcrumb"`
- `aria-current="page"` on the last item
- Schema.org `BreadcrumbList` JSON-LD injected automatically

### Header (`components/layout/Header.tsx`)
- Sticky header that gains shadow on scroll
- Top announcement bar (dismissable in future)
- Desktop: dropdown mega-menu for Services
- Mobile: full-screen slide-over menu with nested accordions
- Locks body scroll when mobile menu is open
- Keyboard accessible: `Escape` closes dropdowns, all interactive elements are focusable

### Footer (`components/layout/Footer.tsx`)
- 5-column grid (brand + 4 link columns)
- Full contact details with `<address>` semantic HTML
- Legal links strip at bottom
- ICO registration link

### ServicePageTemplate (`components/sections/ServicePageTemplate.tsx`)
Shared template for all 6 "standard" service pages. Each page just provides the `service` data object and optionally renders unique content in the `children` slot. Prevents duplication across 6 near-identical pages.

---

## 8. SEO Strategy

### Per-page Metadata
Every page exports a `metadata` object using Next.js App Router conventions. The helper `generateMetadata()` in `lib/seo.ts` builds consistent Open Graph, Twitter Card, canonical URL, and keyword metadata.

### Structured Data (JSON-LD)
Injected on relevant pages via the `<JsonLd>` component:

| Schema Type | Pages |
|------------|-------|
| `AccountingService` (LocalBusiness) | Root layout, About, Home |
| `Service` | All service pages, Submit Self Assessment |
| `FAQPage` | Home (FAQ section), Payroll page |
| `Review` / `ItemList` | Home (Testimonials) |
| `BreadcrumbList` | All non-home pages |

### Sitemap (`/sitemap.xml`)
Auto-generated by `app/sitemap.ts` using Next.js native API. Includes:
- Static pages with appropriate change frequency and priority
- All 8 service pages (priority 0.9)
- All blog posts (priority 0.6)
- Excludes `/api/`, `/_next/`, `/admin/`

### Robots (`/robots.txt`)
Auto-generated by `app/robots.ts`. Allows all crawlers, points to sitemap.

### Security Headers
Configured in `next.config.ts`:
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `X-XSS-Protection: 1; mode=block`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`

### Local SEO
- `addressLocality`, `postalCode`, `geo` coordinates in JSON-LD
- All service pages have location-specific keywords in metadata
- `areaServed: United Kingdom` on all service schemas

### MTD ITSA (2026 Update)
The Self Assessment and Payroll pages include prominent notices about **Making Tax Digital for Income Tax (MTD ITSA)** becoming mandatory from April 2026 for earners over £50,000. This captures high-intent search traffic for this regulatory change.

---

## 9. Accessibility (WCAG 2.1 AA)

The site is built to meet WCAG 2.1 AA standards throughout:

| Feature | Implementation |
|---------|---------------|
| Skip navigation link | `<a href="#main-content" class="skip-nav">` — visible on keyboard focus |
| Focus indicators | `focus-visible` outline: 2px navy, 2px offset — never removed |
| Main landmark | `<main id="main-content" tabIndex={-1}>` in root layout |
| Banner/contentinfo | `<header role="banner">` and `<footer role="contentinfo">` |
| ARIA labels | All icon-only buttons have `aria-label`, all icon elements have `aria-hidden="true"` |
| Form accessibility | `<label htmlFor>`, `aria-required`, `aria-invalid`, `aria-describedby` (hints), `role="alert"` on errors |
| FAQ accordion | `aria-expanded`, `aria-controls`, `role="region"` with `aria-labelledby` |
| Mobile menu | `aria-expanded`, `aria-controls`, body scroll lock |
| Breadcrumb | `<nav aria-label="Breadcrumb">`, `aria-current="page"` on last item, `itemScope`/`itemProp` microdata |
| Service lists | `role="list"` + `role="listitem"` on `<ul>/<li>` pairs |
| Testimonials | `<blockquote>` + `<cite>`, rating described with `aria-label` |
| Colour contrast | Navy (#0f4c81) on white = 8.5:1 (AAA). Gold (#c9a84c) used for decorative only, never sole indicator |
| Reduced motion | `@media (prefers-reduced-motion: reduce)` disables all animations |
| Print styles | `.no-print` class for UI-only elements |

---

## 10. Forms & Self Assessment Feature

### Self Assessment Wizard (`/submit-self-assessment`)

The centrepiece interactive feature. A 4-step wizard that guides a client through submitting their self assessment request:

**Step 1 — Personal Details**
- First name, last name (with `autoComplete`)
- Email, phone
- Optional UTR number (with `inputMode="numeric"`)

**Step 2 — Tax Year & Income**
- Tax year selector (2022/23 to 2025/26)
- Income source checkboxes (9 types: employment, self-employment, rental, pension, savings, dividends, foreign income, capital gains, other)
- Conditional: rental → number of properties selector
- Conditional: self-employment → business name + turnover range

**Step 3 — Additional Info**
- Checkbox: claiming tax reliefs?
- Checkbox: received HMRC letters?
- Checkbox: previous accountant? → conditional name field
- Open text: additional notes

**Step 4 — Review & Submit**
- Read-only review of all entered data
- GDPR consent checkbox (required, `z.literal(true)`)
- Submit with loading state

**Technical:**
- Built with `react-hook-form` + `zod` — client-side validation before each step advance
- `trigger()` called per-step to validate only the current step's fields
- No page reloads — SPA-style within the page
- Success state shows a "What happens next" checklist
- Accessible: `aria-current="step"`, `aria-expanded` on step indicators, `role="alert"` on errors

### Contact Form (`/contact`)
- All fields validated with Zod
- Preferred contact method (email/phone/WhatsApp) as radio buttons styled as pill selectors
- GDPR consent required
- Error messages displayed inline with `role="alert"`
- Same 1200ms simulated submit (replace with API route in production)

### Connecting Forms to a Backend

Both forms currently simulate submission with a `setTimeout`. To connect to a real backend:

1. Create `src/app/api/contact/route.ts` (Next.js Route Handler):
```typescript
export async function POST(request: Request) {
  const data = await request.json();
  // Send email via Resend, Nodemailer, etc.
  return Response.json({ success: true });
}
```

2. Replace the `setTimeout` in each form's `onSubmit` with:
```typescript
const res = await fetch('/api/contact', {
  method: 'POST',
  body: JSON.stringify(data),
  headers: { 'Content-Type': 'application/json' },
});
```

Recommended email services: **Resend** (modern, good free tier) or **Nodemailer** with SMTP.

---

## 11. Payroll Page — Dedicated SEO

`/services/payroll` is the most SEO-intensive page on the site, targeting high-value UK payroll keywords.

**On-page SEO elements:**
- `<title>`: "Payroll Services UK | RTI Filing, Auto-Enrolment & CIS | Velly Pro"
- `<meta description>` — 160 characters with primary keyword phrase
- 12 targeted keywords in `keywords` meta
- H1 with "Fully Managed Payroll Services for UK Businesses"
- H2s: "Everything Included", "Payroll Pricing", "The Cost of Getting Payroll Wrong", "Payroll FAQs"
- `Service` JSON-LD schema with `serviceType: "Payroll Service"`
- `FAQPage` JSON-LD schema for 5 payroll-specific questions
- Internal links to `/contact`, `/contact#consultation`
- Testimonial with `Review` microdata
- Penalty table — targets "HMRC payroll penalties" searches

**Content strategy:**
- 3-tier pricing table (1–5 employees, 6–10, 11–25) — targets "payroll cost UK" queries
- HMRC penalty section — targets "late RTI submission penalty" queries  
- Explainer of what's included — targets "what does a payroll bureau do" queries
- FAQ section — 5 questions targeting long-tail search phrases

---

## 12. Competitive Analysis Summary

Research conducted on top UK accountancy firms with strong web presences:

### Competitors Analysed
- **TaxAssist Accountants** — franchise model, strong local SEO, simple pricing
- **Crunch** — online-first, very clear pricing, strong self-service portal
- **Gorilla Accounting** — IR35/contractor focused, good social proof
- **QAccounting** — contractor market, transparent pricing tables
- **Beany** — remote-first, Xero-integrated, SME focused

### What They Do Well (Implemented Here)
| Feature | Implemented |
|---------|-------------|
| Service-specific dedicated pages | ✅ All 8 services have own page |
| Clear pricing upfront | ✅ Pricing visible on homepage and /packages |
| Trust signals (reviews, stats) | ✅ 6 testimonials, 4 key stats |
| One clear CTA per page | ✅ Every page ends with CTA section |
| FAQ sections with schema | ✅ Homepage + payroll page |
| MTD/compliance messaging | ✅ MTD ITSA notice on SA and home |
| Mobile-first design | ✅ All components responsive |
| WhatsApp contact option | ✅ Header, footer, hero, CTA |

### What We Do Better
| Our Advantage | Rationale |
|--------------|-----------|
| Self assessment online submission | Most firms only have contact forms |
| Named accountant promise | Differentiates from call-centre firms |
| Out-of-hours support stated | Most competitors list office hours only |
| Penalty risk content on payroll page | Educates + reinforces value prop |
| 4-step guided SA wizard | Superior to a flat form |

---

## 13. Design System

### Colour Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `--navy` | `#0f4c81` | Primary brand, CTAs, headings |
| `--navy-dark` | `#0a3562` | Hover states |
| `--navy-light` | `#1a5fa0` | Accent tints |
| `--gold` | `#c9a84c` | Accent, highlights, decorative |
| `--gold-dark` | `#a88630` | Gold hover |
| White | `#ffffff` | Backgrounds, card surfaces |
| `--off-white` | `#f8f9fc` | Alternating section backgrounds |

Navy (#0f4c81) on white achieves **8.5:1 contrast ratio** (exceeds WCAG AAA 7:1 requirement).

### Typography
- **Body:** Inter (Google Fonts, `next/font`) — excellent readability at small sizes
- **Display/Headings:** Poppins (Google Fonts) — strong, authoritative headings
- Both loaded via `next/font` with `display: "swap"` — no layout shift

### CSS Custom Properties
All brand colours are defined as CSS custom properties in `globals.css` and referenced throughout. Changing the brand colour only requires updating 2 variables.

### Gradient Classes
- `.gradient-navy` — primary brand gradient (used on section backgrounds)
- `.gradient-hero` — deeper dark gradient for hero sections
- `.glass-card` — glassmorphism card for dark background use

### Component Patterns
- **Cards** always have `rounded-2xl` (large screens) or `rounded-xl`
- **Buttons** are `rounded-xl` (md) or `rounded-2xl` (lg/xl)
- **Section spacing:** `.section-padding` — 5rem mobile, 7rem desktop
- **Hover cards** use `hover:-translate-y-1 hover:shadow-lg` for lift effect

---

## 14. Deployment

### Vercel (Recommended)

```bash
npm i -g vercel
vercel --prod
```

Set the following in Vercel project settings:
- **Framework preset:** Next.js
- **Build command:** `npm run build`
- **Output directory:** `.next`
- **Root directory:** `/` (the project root)

### Self-Hosted (Node.js)

```bash
npm run build
npm start          # starts on port 3000
```

For production, put Nginx in front as a reverse proxy. Ensure the server has Node.js 20+.

### Domain Setup
Point `vellypro.co.uk` to Vercel or your server. Update `COMPANY.seo.siteUrl` in `src/constants/company.ts` to match the live domain.

---

## 15. Environment Variables

The site works without any `.env` file in its current state. When connecting forms to a real email API, create `.env.local`:

```env
# Email sending (e.g., Resend)
RESEND_API_KEY=re_xxxxxxxxxxxx

# reCAPTCHA (optional, prevents form spam)
NEXT_PUBLIC_RECAPTCHA_SITE_KEY=6Lxxxxxxxx
RECAPTCHA_SECRET_KEY=6Lxxxxxxxx

# Analytics (e.g., Vercel Analytics)
# No env var needed — uses @vercel/analytics package
```

Never commit `.env.local` to version control.

---

## 16. Extending the Site

### Adding a New Service
1. Add a new entry to `src/constants/services.ts` with all required fields
2. Create `src/app/services/[new-service-slug]/page.tsx` using `ServicePageTemplate`
3. Add to `src/constants/navigation.ts` under `NAV_ITEMS[1].children`
4. The sitemap, footer links, and services grid update automatically

### Adding a Blog Post
1. Add a new entry to `src/constants/blog.ts`
2. Create `src/app/blog/[slug]/page.tsx` (a dynamic route) — not yet built, see roadmap below
3. The sitemap and blog index update automatically

### Changing Contact Details
Edit `src/constants/company.ts` — the phone, email, address, and WhatsApp link will propagate to the header, footer, hero, CTA, contact page, and JSON-LD structured data.

### Changing Pricing
Edit `src/constants/pricing.ts`. Prices update on the homepage pricing preview, packages page, and standalone price table simultaneously.

---

## 17. Future Roadmap (2030 Vision)

The architecture is deliberately extensible. Suggested next iterations:

### Short-term (3–6 months)
- **`/blog/[slug]`** — dynamic blog post pages with full content (MDX or headless CMS)
- **API Route for forms** — connect Contact and Self Assessment forms to Resend/SMTP
- **Google Analytics 4** — via `@next/third-parties/google`
- **reCAPTCHA v3** — spam protection on forms
- **Real images** — replace initials avatar on About page with professional photos

### Medium-term (6–18 months)
- **Client portal** — secure document upload area (Supabase/Clerk for auth)
- **Tax deadline tracker** — dynamic countdown widget for HMRC deadlines, updated from constants
- **MTD ITSA readiness checker** — interactive tool: "Are you MTD ITSA ready?" quiz
- **Instant quote engine** — dynamic pricing calculator based on business type and revenue
- **Google Reviews embed** — auto-pulled via Google Places API
- **Live chat** — WhatsApp integration or Tidio

### Long-term / 2030 Vision
- **AI tax assistant** — Claude API integration for a conversational "ask your accountant" feature
  - Trained on HMRC guidance, MTD rules, and client FAQ data
  - Handles initial queries, routes complex questions to human accountants
  - Available 24/7 via the website chat widget
- **Self-serve client area** — clients upload documents, view filing status, download reports
- **Automated payroll alerts** — RTI deadline reminders via email/SMS
- **Interactive payroll calculator** — employer cost calculator (salary + NI + pension)
- **Multi-language support** — given the Harrow/Wembley client base, Gujarati/Urdu would be high-value
- **Progressive Web App** — offline capability, push notifications for tax deadlines

---

## Acknowledgements

Built with data from the original vellypro.co.uk website and competitive analysis of leading UK accountancy firms including TaxAssist, Crunch, Gorilla Accounting, and QAccounting.

---

*Built with Next.js 15 · TypeScript · Tailwind CSS 4 · Designed for vellypro.co.uk*
#   V e l l y p r o f e s s i o n a l  
 