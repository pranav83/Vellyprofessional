import React from "react";
import { cn } from "@/lib/utils";

type BadgeVariant = "navy" | "gold" | "green" | "gray" | "outline-navy";

type BadgeProps = {
  variant?: BadgeVariant;
  className?: string;
  children: React.ReactNode;
};

const variantStyles: Record<BadgeVariant, string> = {
  navy: "bg-[#2d1b6b] text-white",
  gold: "bg-[#d91e8c] text-white",
  green: "bg-green-600 text-white",
  gray: "bg-gray-100 text-gray-700",
  "outline-navy": "border border-[#2d1b6b] text-[#2d1b6b] bg-transparent",
};

export function Badge({ variant = "navy", className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wide",
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
