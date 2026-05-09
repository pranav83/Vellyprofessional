"use client";

import React from "react";
import { clearConsent } from "@/lib/cookies";
import { cn } from "@/lib/utils";

type ManageCookiesButtonProps = {
  className?: string;
  variant?: "link" | "button";
};

export function ManageCookiesButton({ className, variant = "link" }: ManageCookiesButtonProps) {
  const handleClick = () => {
    // Wipe stored consent so the banner re-appears on next render
    clearConsent();
    // Force a page reload so CookieBanner re-mounts and re-checks localStorage
    window.location.reload();
  };

  if (variant === "button") {
    return (
      <button
        onClick={handleClick}
        className={cn(
          "inline-flex items-center gap-2 border border-[#2d1b6b] text-[#2d1b6b] text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-blue-50 transition-colors focus-visible:ring-2 focus-visible:ring-[#2d1b6b] focus-visible:ring-offset-2",
          className
        )}
      >
        Manage Cookie Preferences
      </button>
    );
  }

  return (
    <button
      onClick={handleClick}
      className={cn(
        "text-gray-500 hover:text-gray-300 text-xs transition-colors hover:underline",
        className
      )}
    >
      Manage Cookies
    </button>
  );
}
