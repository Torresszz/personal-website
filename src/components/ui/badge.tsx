import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export type BadgeVariant =
  | "default"
  | "primary"
  | "outline"
  | "success"
  | "warning"
  | "destructive";

const variants: Record<BadgeVariant, string> = {
  default:
    "bg-muted text-muted-foreground",

  primary:
    "bg-primary/10 text-primary",

  outline:
    "border border-border bg-transparent text-foreground",

  success:
    "bg-success/10 text-success",

  warning:
    "bg-warning/10 text-warning",

  destructive:
    "bg-destructive/10 text-destructive",
};

export interface BadgeProps extends ComponentProps<"span"> {
  variant?: BadgeVariant;
}

export function Badge({
  variant = "default",
  className,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center gap-1",
        "rounded-full px-2.5 py-1",
        "text-xs font-medium whitespace-nowrap",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}