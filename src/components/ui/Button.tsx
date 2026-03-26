import * as React from "react";
import { cn } from "@/src/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "tertiary" | "ghost";
  size?: "sm" | "md" | "lg";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    const variants = {
      primary: "academic-gradient text-white shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95",
      secondary: "bg-surface-container-highest text-on-primary-fixed-variant hover:bg-outline-variant/30 active:scale-95",
      tertiary: "bg-transparent text-primary hover:underline underline-offset-4",
      ghost: "bg-transparent hover:bg-surface-container-low text-on-surface-variant",
    };

    const sizes = {
      sm: "px-4 py-2 text-sm",
      md: "px-6 py-3 text-base font-semibold",
      lg: "px-10 py-4 text-lg font-bold",
    };

    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-lg transition-all disabled:opacity-50 disabled:pointer-events-none font-headline",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
