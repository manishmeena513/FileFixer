import * as React from "react";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
  headingAs?: "h2" | "h3";
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
  headingAs = "h2",
}: EmptyStateProps) {
  const Heading = headingAs;
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center p-8 sm:p-12 rounded-[var(--radius-lg)] border border-dashed border-[var(--border-strong)] bg-[hsl(var(--card))]",
        className
      )}
    >
      {Icon && (
        <Icon className="h-8 w-8 text-[hsl(var(--primary))] mb-3.5" aria-hidden="true" />
      )}
      <Heading className="font-display text-base font-semibold text-[hsl(var(--foreground))] mb-1.5">
        {title}
      </Heading>
      <p className="text-sm text-[hsl(var(--muted-foreground))] max-w-sm leading-relaxed mb-5 text-pretty">
        {description}
      </p>
      {action && <div>{action}</div>}
    </div>
  );
}
