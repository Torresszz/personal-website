
import { defineRouting } from "next-intl/routing";
import { siteConfig } from "@/config/site";

export const routing = defineRouting({
  locales: siteConfig.localization.locales,

  defaultLocale: siteConfig.localization.defaultLocale,

  localePrefix: "always",

  localeDetection: false,
});

export type Locale = (typeof routing.locales)[number];
