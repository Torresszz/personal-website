import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { posts } from "@/data/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const { locales, defaultLocale } = siteConfig.localization;

  const baseUrl = siteConfig.links.website;

  const paths = [
    "",
    "/about",
    "/experience",
    "/projects",
    "/certifications",
    "/blog",
    "/contact",

    ...posts.map((post) => `/blog/${post.slug}`),
  ];

  return paths.flatMap((pathname) =>
    locales.map((locale) => ({
      url: `${baseUrl}/${locale}${pathname}`,

      alternates: {
        languages: {
          ...Object.fromEntries(
            locales.map((supportedLocale) => [
              supportedLocale,
              `${baseUrl}/${supportedLocale}${pathname}`,
            ])
          ),

          "x-default":
            `${baseUrl}/${defaultLocale}${pathname}`,
        },
      },
    }))
  );
}