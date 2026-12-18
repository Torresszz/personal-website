"use client";

import { useId, useState, useRef } from "react";
import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";

import { navigation } from "@/config/navigation";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

import { IconButton } from "@/components/ui/icon-button";
import { Separator } from "@/components/ui/separator";
import { LanguageSwitcher } from "@/components/shared/language-switcher";
import { ThemeSwitcher } from "@/components/shared/theme-switcher";

export function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false);

  const menuId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  const pathname = usePathname();
  const t = useTranslations("Navigation");

  return (
    <div
      className="xl:hidden"
      onKeyDown={(event) => {
        if (event.key === "Escape" && isOpen) {
          setIsOpen(false);
          buttonRef.current?.focus();
        }
      }}
    >
      <IconButton
        ref={buttonRef}
        variant="outline"
        aria-label={isOpen ? t("closeMenu") : t("openMenu")}
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X /> : <Menu />}
      </IconButton>

      <div
        id={menuId}
        hidden={!isOpen}
        className={cn(
          "absolute inset-x-0 top-full",
          "max-h-[calc(100dvh-4rem)] overflow-y-auto",
          "border-b border-border",
          "bg-background shadow-lg",
        )}
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-4 p-4">

          <nav
            aria-label={t("mainNavigation")}
            className="flex flex-col gap-1"
          >
            {navigation.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "rounded-md px-4 py-3",
                    "text-sm font-medium transition-colors",

                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-surface-hover",
                  )}
                >
                  {t(item.labelKey)}
                </Link>
              );
            })}
          </nav>

          <Separator />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <LanguageSwitcher />
            <ThemeSwitcher />
          </div>

        </div>
      </div>
    </div>
  );
}