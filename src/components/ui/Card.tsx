import React from "react";
import { cn } from "@/lib/utils";

type CardProps = {
  className?: string;
  children: React.ReactNode;
  hover?: boolean;
  as?: "div" | "article" | "section" | "li";
};

export function Card({ className, children, hover = false, as: Tag = "div" }: CardProps) {
  return (
    <Tag
      className={cn(
        "bg-white rounded-2xl border border-gray-100 shadow-sm",
        hover && "transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-[#2d1b6b]/20",
        className
      )}
    >
      {children}
    </Tag>
  );
}

export function CardHeader({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("p-6 pb-4", className)}>{children}</div>;
}

export function CardBody({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("px-6 pb-6", className)}>{children}</div>;
}

export function CardFooter({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("px-6 py-4 border-t border-gray-100 bg-gray-50 rounded-b-2xl", className)}>
      {children}
    </div>
  );
}
