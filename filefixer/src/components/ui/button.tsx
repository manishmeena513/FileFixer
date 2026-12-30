import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:
    | "default"
    | "secondary"
    | "ghost"
    | "destructive"
    | "outline"
    | "accent"
    | "link";
  size?: "xs" | "sm" | "md" | "lg" | "icon";
}

const variantClasses: Record<NonNullable<ButtonProps["variant"]>, string> = {
  default:
    "bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] hover:bg-[var(--amber-highlight)] dark:hover:bg-[#FBBF24] active:scale-[0.985] disabled:bg-[hsl(var(--disabled-bg))] disabled:text-[hsl(var(--disabled-fg))] disabled:border disabled:border-[hsl(var(--disabled-border))] transition-[background-color,transform,border-color,color]",
  secondary:
    "bg-[hsl(var(--secondary))] text-[hsl(var(--secondary-foreground))] border border-[hsl(var(--border))] hover:border-[var(--border-strong)] hover:bg-[hsl(var(--muted))] active:scale-[0.985] disabled:bg-[hsl(var(--disabled-bg))] disabled:text-[hsl(var(--disabled-fg))] disabled:border-[hsl(var(--disabled-border))] transition-[background-color,transform,border-color,color]",
  ghost:
    "hover:bg-[hsl(var(--secondary))] text-[hsl(var(--foreground))] active:scale-[0.985] disabled:text-[hsl(var(--disabled-fg))] transition-[background-color,transform,color]",
  destructive:
    "bg-[hsl(var(--destructive))] text-[hsl(var(--destructive-foreground))] hover:opacity-90 active:scale-[0.985] disabled:bg-[hsl(var(--disabled-bg))] disabled:text-[hsl(var(--disabled-fg))] disabled:border disabled:border-[hsl(var(--disabled-border))] transition-[opacity,background-color,transform,color]",
  outline:
    "border border-[hsl(var(--border))] bg-[hsl(var(--card))] text-[hsl(var(--foreground))] hover:border-[var(--border-strong)] hover:bg-[hsl(var(--secondary))] active:scale-[0.985] disabled:bg-[hsl(var(--disabled-bg))] disabled:text-[hsl(var(--disabled-fg))] disabled:border-[hsl(var(--disabled-border))] transition-[background-color,transform,border-color,color]",
  accent:
    "bg-[hsl(var(--accent-subtle))] text-[hsl(var(--accent-subtle-foreground,var(--foreground)))] hover:brightness-105 active:scale-[0.985] disabled:bg-[hsl(var(--disabled-bg))] disabled:text-[hsl(var(--disabled-fg))] disabled:border disabled:border-[hsl(var(--disabled-border))] transition-[filter,background-color,transform,color]",
  link: "underline-offset-4 hover:underline text-[hsl(var(--primary))] bg-transparent disabled:text-[hsl(var(--disabled-fg))]",
};

const sizeClasses: Record<NonNullable<ButtonProps["size"]>, string> = {
  xs: "h-7 px-2.5 text-xs gap-1 rounded-[var(--radius-sm)] relative touch-manipulation after:absolute after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:min-w-[44px] after:min-h-[44px] after:w-full after:h-full after:content-[''] sm:after:hidden",
  sm: "h-8 px-3 text-xs gap-1.5 rounded-[var(--radius)] relative touch-manipulation after:absolute after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:min-w-[44px] after:min-h-[44px] after:w-full after:h-full after:content-[''] sm:after:hidden",
  md: "h-11 sm:h-10 px-4 py-2 text-sm gap-2 min-h-[44px] sm:min-h-0 rounded-[var(--radius)] touch-manipulation",
  lg: "h-12 px-6 text-sm sm:text-base gap-2 rounded-[var(--radius)] touch-manipulation",
  icon: "h-11 w-11 sm:h-9 sm:w-9 p-0 min-h-[44px] min-w-[44px] sm:min-h-0 sm:min-w-0 rounded-[var(--radius)] relative touch-manipulation after:absolute after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 after:min-w-[44px] after:min-h-[44px] after:w-full after:h-full after:content-[''] sm:after:hidden",
};

export function buttonVariants({
  variant = "default",
  size = "md",
  className,
}: {
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  className?: string;
} = {}) {
  return cn(
    "inline-flex items-center justify-center font-medium touch-manipulation",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))] focus-visible:ring-offset-2 focus-visible:ring-offset-[hsl(var(--background))]",
    "disabled:pointer-events-none disabled:cursor-not-allowed disabled:active:scale-100",
    "cursor-pointer select-none whitespace-nowrap",
    variantClasses[variant ?? "default"],
    sizeClasses[size ?? "md"],
    className
  );
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "default",
      size = "md",
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        disabled={disabled}
        className={buttonVariants({ variant, size, className })}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";
