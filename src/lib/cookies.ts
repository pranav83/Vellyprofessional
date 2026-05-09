export type CookieCategory = "necessary" | "functional" | "analytics" | "marketing";

export type CookieConsent = {
  necessary: true; // always true — cannot be withdrawn
  functional: boolean;
  analytics: boolean;
  marketing: boolean;
  timestamp: string; // ISO date consent was recorded
  version: string; // bump when cookie policy changes to re-prompt
};

export const CONSENT_KEY = "vellypro_cookie_consent";
export const CONSENT_VERSION = "1.0"; // increment to re-prompt after policy changes

export const COOKIE_CATEGORIES = [
  {
    id: "necessary" as CookieCategory,
    label: "Strictly Necessary",
    description:
      "These cookies are essential for the website to function. They enable core features such as page navigation, secure contact forms, and accessibility preferences. They cannot be disabled.",
    required: true,
    examples: ["Session state", "CSRF protection", "Accessibility preferences"],
  },
  {
    id: "functional" as CookieCategory,
    label: "Functional",
    description:
      "These cookies allow the website to remember choices you make (such as your cookie preferences) and provide enhanced, personalised features.",
    required: false,
    examples: ["Cookie consent preferences", "Language or region settings"],
  },
  {
    id: "analytics" as CookieCategory,
    label: "Analytics",
    description:
      "These cookies help us understand how visitors interact with our website — which pages are most visited, where traffic comes from, and how users move through the site. All data is aggregated and anonymous.",
    required: false,
    examples: ["Google Analytics", "Vercel Analytics", "Page view counts"],
  },
  {
    id: "marketing" as CookieCategory,
    label: "Marketing",
    description:
      "These cookies track your browsing habits to deliver relevant advertisements on other websites. They may also be used to limit how many times you see an ad.",
    required: false,
    examples: ["Google Ads", "Facebook Pixel", "LinkedIn Insight Tag"],
  },
] as const;

export function getStoredConsent(): CookieConsent | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const parsed: CookieConsent = JSON.parse(raw);
    // Re-prompt if consent was for an older policy version
    if (parsed.version !== CONSENT_VERSION) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveConsent(prefs: Omit<CookieConsent, "necessary" | "timestamp" | "version">): CookieConsent {
  const consent: CookieConsent = {
    necessary: true,
    functional: prefs.functional,
    analytics: prefs.analytics,
    marketing: prefs.marketing,
    timestamp: new Date().toISOString(),
    version: CONSENT_VERSION,
  };
  if (typeof window !== "undefined") {
    localStorage.setItem(CONSENT_KEY, JSON.stringify(consent));
  }
  return consent;
}

export function acceptAllConsent(): CookieConsent {
  return saveConsent({ functional: true, analytics: true, marketing: true });
}

export function rejectAllConsent(): CookieConsent {
  return saveConsent({ functional: false, analytics: false, marketing: false });
}

export function clearConsent(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem(CONSENT_KEY);
  }
}
