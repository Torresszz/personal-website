import type { Metadata } from "next";

import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { siteConfig } from "@/config/site";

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

export function createSocialMetadata({
  locale,
  pathname,
  title,
  description,
  publishedTime,
}: {
  locale: Locale;
  pathname: string;
  title: string;
  description: string;
  publishedTime?: string;
}): Pick<Metadata, "openGraph" | "twitter"> {
  const url = `/${locale}${pathname}`;

  const socialLocale =
    locale === "es" ? "es_MX" : "en_US";

  const alternateLocale =
    locale === "es" ? "en_US" : "es_MX";

  const image = {
    url: "/og-image.png",
    alt:
      locale === "es"
        ? "Portafolio profesional de Ramón Torres Barajas"
        : "Ramón Torres Barajas professional portfolio",
  };

  const sharedOpenGraph = {
    title,
    description,
    url,
    siteName: siteConfig.name,
    locale: socialLocale,
    alternateLocale: [alternateLocale],
    images: [image],
  };

  return {
    openGraph: publishedTime
      ? {
        ...sharedOpenGraph,
        type: "article",
        publishedTime,
      }
      : {
        ...sharedOpenGraph,
        type: "website",
      },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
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

    const pathname =
      page === "home" ? "" : `/${page}`;

    const alternates = createLocalizedAlternates(
      locale,
      pathname,
    );

    if (page === "home") {
      const t = await getTranslations({
        locale,
        namespace: "Metadata",
      });

      return {
        alternates,

        ...createSocialMetadata({
          locale,
          pathname,
          title: t("title"),
          description: t("description"),
        }),
      };
    }

    const t = await getTranslations({
      locale,
      namespace: "SEO",
    });

    const title = t(`${page}.title`);
    const description = t(`${page}.description`);

    return {
      title,
      description,
      alternates,

      ...createSocialMetadata({
        locale,
        pathname,
        title,
        description,
      }),
    };
  };
}