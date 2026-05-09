"use client";

import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "gold";
type ButtonSize = "sm" | "md" | "lg" | "xl";

type ButtonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  external?: boolean;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  "aria-label"?: string;
};

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-[#2d1b6b] text-white hover:bg-[#1e1149] active:bg-[#1e1149] shadow-md hover:shadow-lg focus-visible:ring-2 focus-visible:ring-[#2d1b6b] focus-visible:ring-offset-2",
  secondary:
    "bg-white text-[#2d1b6b] border border-[#2d1b6b] hover:bg-[#f0f6ff] active:bg-[#e0edff] focus-visible:ring-2 focus-visible:ring-[#2d1b6b] focus-visible:ring-offset-2",
  outline:
    "bg-transparent text-white border border-white/60 hover:bg-white/10 active:bg-white/20 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2",
  ghost:
    "bg-transparent text-[#2d1b6b] hover:bg-[#f0f6ff] active:bg-[#e0edff] focus-visible:ring-2 focus-visible:ring-[#2d1b6b] focus-visible:ring-offset-2",
  gold: "bg-[#d91e8c] text-white hover:bg-[#b01572] active:bg-[#b01572] shadow-md hover:shadow-lg focus-visible:ring-2 focus-visible:ring-[#d91e8c] focus-visible:ring-offset-2",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm rounded-lg",
  md: "px-6 py-2.5 text-sm rounded-xl",
  lg: "px-8 py-3 text-base rounded-xl",
  xl: "px-10 py-4 text-lg rounded-2xl",
};

export function Button({
  variant = "primary",
  size = "md",
  href,
  external,
  disabled,
  loading,
  fullWidth,
  className,
  children,
  onClick,
  type = "button",
  "aria-label": ariaLabel,
}: ButtonProps) {
  const baseStyles = cn(
    "inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 cursor-pointer select-none",
    variantStyles[variant],
    sizeStyles[size],
    fullWidth && "w-full",
    (disabled || loading) && "opacity-60 cursor-not-allowed pointer-events-none",
    className
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={baseStyles}
          aria-label={ariaLabel}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={baseStyles} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={baseStyles}
      aria-label={ariaLabel}
      aria-busy={loading}
    >
      {loading ? (
        <>
          <span
            className="h-4 w-4 rounded-full border-2 border-current border-t-transparent animate-spin"
            aria-hidden="true"
          />
          <span>Loading…</span>
        </>
      ) : (
        children
      )}
    </button>
  );
}
