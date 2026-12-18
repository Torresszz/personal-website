import type { Metadata } from "next";

import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";

import { routing } from "@/i18n/routing";

export type SeoPage =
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

export function createPageMetadata(page: SeoPage) {
  return async function generateMetadata({
    params,
  }: MetadataProps): Promise<Metadata> {

    const { locale } = await params;

    if (!hasLocale(routing.locales, locale)) {
      notFound();
    }

    const t = await getTranslations({
      locale,
      namespace: "SEO",
    });

    return {
      title: t(`${page}.title`),
      description: t(`${page}.description`),
    };
  };
}