import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  description?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
}

export function SectionHeading({
  title,
  description,
  align = "left",
  as: Heading = "h2",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center"
          ? "items-center text-center"
          : "items-start text-left",
        className,
      )}
    >
      <Heading
        className={cn(
          "text-3xl font-semibold tracking-tight",
          "text-foreground sm:text-4xl",
        )}
      >
        {title}
      </Heading>

      {description && (
        <p
          className={cn(
            "max-w-2xl text-base leading-relaxed",
            "text-muted-foreground sm:text-lg",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}