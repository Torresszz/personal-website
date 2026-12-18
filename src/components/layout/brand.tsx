import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/config/site";

export function Brand() {
  return (
    <Link
      href="/"
      aria-label={siteConfig.name}
      className="inline-flex shrink-0 items-center gap-3"
    >
      <span
        className="inline-flex size-10 items-center justify-center rounded-lg bg-primary text-lg font-bold tracking-tight text-primary-foreground"
      >
        {siteConfig.shortName}.
      </span>
    </Link>
  );
}