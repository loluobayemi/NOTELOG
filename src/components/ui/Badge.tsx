import * as React from "react";
import { cn } from "@/src/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "approved" | "pending" | "rejected" | "neutral";
  className?: string;
}

export function Badge({ children, variant = "neutral", className }: BadgeProps) {
  const variants = {
    approved: "bg-tertiary-fixed text-on-tertiary-container",
    pending: "bg-secondary-fixed text-on-secondary-container",
    rejected: "bg-error-container text-on-error-container",
    neutral: "bg-surface-container-high text-on-surface-variant",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
