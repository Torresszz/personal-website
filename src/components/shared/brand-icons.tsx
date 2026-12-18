import { cn } from "@/lib/utils";

interface BrandIconProps {
  icon: {
    title: string;
    path: string;
  };
  className?: string;
}

export function BrandIcon({
  icon,
  className,
}: BrandIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={cn("size-5 shrink-0", className)}
    >
      <path d={icon.path} />
    </svg>
  );
}