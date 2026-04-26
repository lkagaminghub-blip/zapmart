import { cn } from "@/lib/utils";
import type React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "hot-pink" | "muted" | "success" | "warning";
  className?: string;
}

const variantClasses: Record<string, string> = {
  "hot-pink": "bg-primary text-primary-foreground",
  muted: "bg-muted text-muted-foreground",
  success: "bg-primary/15 text-primary",
  warning: "bg-accent/60 text-accent-foreground",
};

export function Badge({
  children,
  variant = "hot-pink",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold leading-none",
        variantClasses[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
