import type { Metadata } from "next";

import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";

import {
  routing,
  type Locale,
} from "@/i18n/routing";

export type SeoPage =
  | "home"
  | "about"
  | "experience"
  | "projects"
  | "certifications"
  | "blog"
  | "contact";

interface MetadataProps {
  params: Promise<{
    locale: string;
  }>;
}

export function createLocalizedAlternates(
  locale: Locale,
  pathname = "",
): NonNullable<Metadata["alternates"]> {
  return {
    canonical: `/${locale}${pathname}`,

    languages: {
      ...Object.fromEntries(
        routing.locales.map((supportedLocale) => [
          supportedLocale,
          `/${supportedLocale}${pathname}`,
        ])
      ),

      "x-default": `/${routing.defaultLocale}${pathname}`,
    },
  };
}

export function createPageMetadata(page: SeoPage) {
  return async function generateMetadata({
    params,
  }: MetadataProps): Promise<Metadata> {
    const { locale } = await params;

    if (!hasLocale(routing.locales, locale)) {
      notFound();
    }

    const pathname = page === "home" ? "" : `/${page}`;

    const alternates = createLocalizedAlternates(
      locale,
      pathname,
    );

    if (page === "home") {
      return {
        alternates,
      };
    }

    const t = await getTranslations({
      locale,
      namespace: "SEO",
    });

    return {
      title: t(`${page}.title`),

      description: t(`${page}.description`),

      alternates,
    };
  };
}