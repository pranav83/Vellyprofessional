"use client";

import React, { useState, useEffect, useId } from "react";
import Link from "next/link";
import { X, ChevronDown, ShieldCheck, Settings2, BarChart3, Megaphone, CheckCircle, Lock } from "lucide-react";
import {
  COOKIE_CATEGORIES,
  getStoredConsent,
  saveConsent,
  acceptAllConsent,
  rejectAllConsent,
  type CookieCategory,
  type CookieConsent,
} from "@/lib/cookies";
import { cn } from "@/lib/utils";

type BannerView = "banner" | "settings";

const categoryIcons: Record<CookieCategory, React.ElementType> = {
  necessary: Lock,
  functional: Settings2,
  analytics: BarChart3,
  marketing: Megaphone,
};

export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [view, setView] = useState<BannerView>("banner");
  const [selections, setSelections] = useState<Record<CookieCategory, boolean>>({
    necessary: true,
    functional: false,
    analytics: false,
    marketing: false,
  });
  const [expandedCategory, setExpandedCategory] = useState<CookieCategory | null>(null);
  const bannerId = useId();

  useEffect(() => {
    const stored = getStoredConsent();
    if (!stored) {
      // Delay slightly so the page renders first
      const t = setTimeout(() => setVisible(true), 600);
      return () => clearTimeout(t);
    }
  }, []);

  const handleAcceptAll = () => {
    acceptAllConsent();
    setVisible(false);
    dispatchConsentEvent({ necessary: true, functional: true, analytics: true, marketing: true });
  };

  const handleRejectAll = () => {
    rejectAllConsent();
    setVisible(false);
    dispatchConsentEvent({ necessary: true, functional: false, analytics: false, marketing: false });
  };

  const handleSavePreferences = () => {
    const consent = saveConsent({
      functional: selections.functional,
      analytics: selections.analytics,
      marketing: selections.marketing,
    });
    setVisible(false);
    dispatchConsentEvent(consent);
  };

  const toggleCategory = (id: CookieCategory) => {
    if (id === "necessary") return; // cannot toggle
    setSelections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  if (!visible) return null;

  return (
    <>
      {/* Backdrop for settings view */}
      {view === "settings" && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[9998]"
          aria-hidden="true"
          onClick={() => setView("banner")}
        />
      )}

      <div
        role="dialog"
        aria-modal={view === "settings"}
        aria-labelledby={`${bannerId}-title`}
        aria-describedby={`${bannerId}-desc`}
        className={cn(
          "fixed z-[9999] transition-all duration-300",
          view === "banner"
            ? "bottom-4 left-4 right-4 md:left-auto md:right-6 md:bottom-6 md:max-w-md"
            : "inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-xl md:max-h-[90vh] flex flex-col"
        )}
      >
        <div
          className={cn(
            "bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden flex flex-col",
            view === "settings" && "max-h-[90vh] md:max-h-[80vh]"
          )}
        >
          {/* Banner view */}
          {view === "banner" && (
            <div className="p-5">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-9 h-9 rounded-xl bg-[#2d1b6b]/10 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5 text-[#2d1b6b]" aria-hidden="true" />
                </div>
                <div>
                  <h2
                    id={`${bannerId}-title`}
                    className="font-black text-[#2d1b6b] text-base leading-tight"
                  >
                    We value your privacy
                  </h2>
                  <p
                    id={`${bannerId}-desc`}
                    className="text-gray-500 text-xs mt-1 leading-relaxed"
                  >
                    We use cookies to improve your experience and analyse site usage. Strictly
                    necessary cookies are always active.{" "}
                    <Link
                      href="/cookies"
                      className="text-[#2d1b6b] underline font-medium hover:text-[#1e1149]"
                    >
                      Cookie Policy
                    </Link>
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-2 mt-4">
                <button
                  onClick={handleAcceptAll}
                  className="w-full bg-[#2d1b6b] text-white text-sm font-bold py-2.5 px-4 rounded-xl hover:bg-[#1e1149] transition-colors focus-visible:ring-2 focus-visible:ring-[#2d1b6b] focus-visible:ring-offset-2"
                  aria-label="Accept all cookies"
                >
                  Accept All Cookies
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={handleRejectAll}
                    className="w-full border border-gray-200 text-gray-600 text-sm font-semibold py-2.5 px-4 rounded-xl hover:bg-gray-50 transition-colors focus-visible:ring-2 focus-visible:ring-gray-400 focus-visible:ring-offset-2"
                    aria-label="Reject all optional cookies"
                  >
                    Reject All
                  </button>
                  <button
                    onClick={() => setView("settings")}
                    className="w-full border border-[#2d1b6b]/30 text-[#2d1b6b] text-sm font-semibold py-2.5 px-4 rounded-xl hover:bg-blue-50 transition-colors focus-visible:ring-2 focus-visible:ring-[#2d1b6b] focus-visible:ring-offset-2"
                    aria-label="Manage cookie preferences"
                    aria-expanded="false"
                    aria-haspopup="dialog"
                  >
                    Manage
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Settings view */}
          {view === "settings" && (
            <>
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 shrink-0">
                <div>
                  <h2
                    id={`${bannerId}-title`}
                    className="font-black text-[#2d1b6b] text-lg"
                  >
                    Cookie Preferences
                  </h2>
                  <p
                    id={`${bannerId}-desc`}
                    className="text-gray-400 text-xs mt-0.5"
                  >
                    Choose which cookies you allow. Strictly necessary cookies are always active.
                  </p>
                </div>
                <button
                  onClick={() => setView("banner")}
                  className="p-2 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
                  aria-label="Close settings and return to banner"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              {/* Scrollable category list */}
              <div className="overflow-y-auto flex-1 px-2 py-3" role="list" aria-label="Cookie categories">
                {COOKIE_CATEGORIES.map((category) => {
                  const Icon = categoryIcons[category.id];
                  const isExpanded = expandedCategory === category.id;
                  const isEnabled = selections[category.id];

                  return (
                    <div
                      key={category.id}
                      className={cn(
                        "mx-2 mb-2 rounded-2xl border-2 transition-all duration-200",
                        isEnabled && !category.required
                          ? "border-[#2d1b6b]/30 bg-blue-50/40"
                          : category.required
                          ? "border-green-200 bg-green-50/50"
                          : "border-gray-100 bg-white"
                      )}
                      role="listitem"
                    >
                      <div className="flex items-center gap-3 p-4">
                        {/* Icon */}
                        <div
                          className={cn(
                            "w-9 h-9 rounded-xl flex items-center justify-center shrink-0",
                            category.required
                              ? "bg-green-100"
                              : isEnabled
                              ? "bg-[#2d1b6b]/10"
                              : "bg-gray-100"
                          )}
                          aria-hidden="true"
                        >
                          <Icon
                            className={cn(
                              "w-4 h-4",
                              category.required
                                ? "text-green-600"
                                : isEnabled
                                ? "text-[#2d1b6b]"
                                : "text-gray-400"
                            )}
                          />
                        </div>

                        {/* Label + toggle */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={cn(
                                "font-bold text-sm",
                                category.required ? "text-green-700" : "text-gray-800"
                              )}
                            >
                              {category.label}
                            </span>

                            {category.required ? (
                              <span className="flex items-center gap-1 text-xs font-semibold text-green-600 bg-green-100 px-2.5 py-1 rounded-full shrink-0">
                                <CheckCircle className="w-3 h-3" aria-hidden="true" />
                                Always On
                              </span>
                            ) : (
                              <button
                                role="switch"
                                aria-checked={isEnabled}
                                aria-label={`${isEnabled ? "Disable" : "Enable"} ${category.label} cookies`}
                                onClick={() => toggleCategory(category.id)}
                                className={cn(
                                  "relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-[#2d1b6b] focus-visible:ring-offset-2",
                                  isEnabled
                                    ? "bg-[#2d1b6b] border-[#2d1b6b]"
                                    : "bg-gray-200 border-gray-200"
                                )}
                              >
                                <span
                                  className={cn(
                                    "pointer-events-none inline-block h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-200 mt-0.5",
                                    isEnabled ? "translate-x-5" : "translate-x-0.5"
                                  )}
                                  aria-hidden="true"
                                />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Expandable description */}
                      <div className="px-4">
                        <button
                          onClick={() =>
                            setExpandedCategory(isExpanded ? null : category.id)
                          }
                          className="flex items-center gap-1 text-xs text-gray-400 hover:text-[#2d1b6b] pb-3 transition-colors w-full text-left"
                          aria-expanded={isExpanded}
                          aria-controls={`cookie-details-${category.id}`}
                        >
                          <ChevronDown
                            className={cn(
                              "w-3.5 h-3.5 transition-transform duration-200",
                              isExpanded && "rotate-180"
                            )}
                            aria-hidden="true"
                          />
                          {isExpanded ? "Hide details" : "Show details"}
                        </button>

                        <div
                          id={`cookie-details-${category.id}`}
                          hidden={!isExpanded}
                          className="pb-4"
                        >
                          <p className="text-gray-500 text-xs leading-relaxed mb-2">
                            {category.description}
                          </p>
                          <div>
                            <p className="text-xs font-semibold text-gray-600 mb-1">Examples:</p>
                            <ul className="space-y-0.5">
                              {category.examples.map((ex) => (
                                <li
                                  key={ex}
                                  className="flex items-center gap-1.5 text-xs text-gray-400"
                                >
                                  <span
                                    className="w-1 h-1 rounded-full bg-[#d91e8c] shrink-0"
                                    aria-hidden="true"
                                  />
                                  {ex}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Footer actions */}
              <div className="px-6 py-4 border-t border-gray-100 space-y-2 shrink-0">
                <button
                  onClick={handleSavePreferences}
                  className="w-full bg-[#2d1b6b] text-white text-sm font-bold py-3 px-4 rounded-xl hover:bg-[#1e1149] transition-colors focus-visible:ring-2 focus-visible:ring-[#2d1b6b] focus-visible:ring-offset-2"
                  aria-label="Save cookie preferences"
                >
                  Save My Preferences
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={handleAcceptAll}
                    className="border border-[#2d1b6b]/30 text-[#2d1b6b] text-sm font-semibold py-2.5 px-4 rounded-xl hover:bg-blue-50 transition-colors focus-visible:ring-2 focus-visible:ring-[#2d1b6b] focus-visible:ring-offset-2"
                    aria-label="Accept all cookies"
                  >
                    Accept All
                  </button>
                  <button
                    onClick={handleRejectAll}
                    className="border border-gray-200 text-gray-600 text-sm font-semibold py-2.5 px-4 rounded-xl hover:bg-gray-50 transition-colors focus-visible:ring-2 focus-visible:ring-gray-400 focus-visible:ring-offset-2"
                    aria-label="Reject all optional cookies"
                  >
                    Reject All
                  </button>
                </div>
                <p className="text-center text-xs text-gray-400">
                  <Link
                    href="/cookies"
                    className="hover:text-[#2d1b6b] hover:underline transition-colors"
                    onClick={() => setVisible(false)}
                  >
                    View Cookie Policy
                  </Link>
                  {" · "}
                  <Link
                    href="/privacy"
                    className="hover:text-[#2d1b6b] hover:underline transition-colors"
                    onClick={() => setVisible(false)}
                  >
                    Privacy Policy
                  </Link>
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}

// Dispatches a custom event so other scripts (analytics, etc.) can react to consent changes
function dispatchConsentEvent(consent: Pick<CookieConsent, "necessary" | "functional" | "analytics" | "marketing">) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent("cookieConsentUpdate", { detail: consent })
  );
}
