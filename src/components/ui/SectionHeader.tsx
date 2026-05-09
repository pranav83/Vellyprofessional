import React from "react";
import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  label?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
  id?: string;
};

export function SectionHeader({
  label,
  title,
  subtitle,
  align = "center",
  light = false,
  className,
  id,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-12",
        align === "center" && "text-center",
        align === "left" && "text-left",
        className
      )}
    >
      {label && (
        <span
          className={cn(
            "inline-block text-xs font-bold uppercase tracking-widest mb-3",
            light ? "text-[#d91e8c]" : "text-[#d91e8c]"
          )}
        >
          {label}
        </span>
      )}
      <h2
        id={id}
        className={cn(
          "text-3xl md:text-4xl font-bold tracking-tight",
          light ? "text-white" : "text-[#2d1b6b]"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-4 text-lg max-w-2xl",
            align === "center" && "mx-auto",
            light ? "text-white/75" : "text-gray-500"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
