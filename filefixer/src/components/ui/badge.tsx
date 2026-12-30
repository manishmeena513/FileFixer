import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "secondary" | "success" | "warning" | "destructive" | "outline" | "accent" | "subtle";
}

const variantClasses: Record<NonNullable<BadgeProps["variant"]>, string> = {
  default: "bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]",
  secondary: "bg-[hsl(var(--secondary))] text-[hsl(var(--secondary-foreground))] border border-[hsl(var(--border))]",
  success: "bg-[hsl(var(--success)/0.12)] text-emerald-800 dark:text-emerald-300 border border-[hsl(var(--success)/0.3)]",
  warning: "bg-amber-500/15 text-amber-900 dark:text-amber-300 border border-amber-500/35",
  destructive: "bg-[hsl(var(--destructive)/0.12)] text-red-800 dark:text-red-300 border border-[hsl(var(--destructive)/0.35)]",
  outline: "border border-[hsl(var(--border))] text-[hsl(var(--muted-foreground))] bg-transparent",
  accent: "bg-[hsl(var(--primary)/0.12)] text-[hsl(var(--primary))] border border-[hsl(var(--primary)/0.3)]",
  subtle: "bg-[hsl(var(--muted))] text-[hsl(var(--muted-foreground))]",
};

export function Badge({ className, variant = "secondary", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[var(--radius-sm)] px-2 py-0.5 text-[11px] font-medium tracking-wide",
        variantClasses[variant],
        className
      )}
      {...props}
    />
  );
}
