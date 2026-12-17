import { Button } from "./button";
import type { ButtonProps } from "./button";

interface IconButtonProps
  extends Omit<ButtonProps, "size" | "aria-label"> {
  "aria-label": string;
}

export function IconButton({
  variant = "ghost",
  ...props
}: IconButtonProps) {
  return (
    <Button
      variant={variant}
      size="icon"
      {...props}
    />
  );
}