"use client";

import { Globe } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { buttonStyles } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("Language");

  return (
    <div
      role="group"
      aria-label={t("changeLanguage")}
      className="inline-flex items-center gap-2"
    >
      <Globe
        className="size-4 text-muted-foreground"
        aria-hidden="true"
      />

      <div
        className={cn(
          "inline-flex items-center gap-1",
          "rounded-lg border border-border p-1",
        )}
      >
        {routing.locales.map((language) => {
          const isActive = locale === language;

          const label =
            language === "en"
              ? t("english")
              : t("spanish");

          return (
            <Link
              key={language}
              href={pathname}
              locale={language}
              aria-label={label}
              aria-current={isActive ? "true" : undefined}
              title={label}
              className={buttonStyles({
                variant: isActive ? "primary" : "ghost",
                size: "sm",
                className: "h-8 px-2.5 uppercase",
              })}
            >
              {language}
            </Link>
          );
        })}
      </div>
    </div>
  );
}