import * as React from "react";
import { cn } from "@/lib/utils";

export interface ToolSectionProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  description?: string;
  action?: React.ReactNode;
  children?: React.ReactNode;
}

/**
 * ToolSection: Clean Workshop Bench container for workstation panels and controls.
 * Uses solid theme surface tokens and 1px structural borders with zero frosted bloat.
 */
export function ToolSection({
  title,
  description,
  action,
  children,
  className,
  ...props
}: ToolSectionProps) {
  return (
    <section
      className={cn(
        "rounded-[var(--radius-lg)] border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5 sm:p-6",
        className
      )}
      {...props}
    >
      {(title || description || action) && (
        <div className="mb-4 flex items-start justify-between gap-4 border-b border-[hsl(var(--border))] pb-3.5">
          <div>
            {title && (
              <h2 className="font-display text-base font-semibold tracking-tight text-[hsl(var(--foreground))]">
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-1 text-xs text-[hsl(var(--muted-foreground))] leading-relaxed max-w-[68ch]">
                {description}
              </p>
            )}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}
      {children}
    </section>
  );
}

export default ToolSection;
