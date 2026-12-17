import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type ContainerSize = "narrow" | "default" | "wide";

const sizes: Record<ContainerSize, string> = {
  narrow: "max-w-3xl",
  default: "max-w-6xl",
  wide: "max-w-7xl",
};

interface ContainerProps extends ComponentProps<"div"> {
  size?: ContainerSize;
}

export function Container({
  size = "default",
  className,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-4 sm:px-6 lg:px-8",
        sizes[size],
        className,
      )}
      {...props}
    />
  );
}