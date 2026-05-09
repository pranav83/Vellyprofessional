export type SelfAssessmentFormData = {
  // Personal
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  utr?: string;
  nationalInsurance?: string;
  dateOfBirth: string;

  // Tax year
  taxYear: string;

  // Income sources (checkboxes)
  incomeSources: {
    employment: boolean;
    selfEmployment: boolean;
    rental: boolean;
    pension: boolean;
    savings: boolean;
    dividends: boolean;
    foreignIncome: boolean;
    capitalGains: boolean;
    other: boolean;
  };

  // Employment
  numberOfEmployers?: number;

  // Self Employment
  businessName?: string;
  businessType?: string;
  annualTurnover?: string;

  // Rental
  numberOfProperties?: number;
  totalRentalIncome?: string;

  // Additional info
  claimingRelief: boolean;
  hadHmrcLetters: boolean;
  previousAccountant: boolean;
  previousAccountantName?: string;
  additionalNotes?: string;

  // Consent
  privacyConsent: boolean;
  marketingConsent: boolean;
};

export type ContactFormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  company?: string;
  service: string;
  message: string;
  preferredContact: "email" | "phone" | "whatsapp";
  privacyConsent: boolean;
};

export type PageMetadata = {
  title: string;
  description: string;
  keywords?: string[];
  canonical?: string;
  openGraph?: {
    title: string;
    description: string;
    image?: string;
  };
  schema?: object;
};

export type Breadcrumb = {
  label: string;
  href: string;
};
