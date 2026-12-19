
import type { Metadata } from "next";

import type { ReactNode } from "react";

import { siteConfig } from "@/config/site";

import { Geist, Geist_Mono } from "next/font/google";
import { notFound } from "next/navigation";

import {
  hasLocale,
  NextIntlClientProvider,
} from "next-intl";

import { getTranslations } from "next-intl/server";

import { routing } from "@/i18n/routing";
import { ThemeProvider } from "@/providers/theme-provider";

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

type LocaleLayoutProps = {
  children: ReactNode;

  params: Promise<{
    locale: string;
  }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({
    locale,
  }));
}

export async function generateMetadata({
  params,
}: Pick<LocaleLayoutProps, "params">): Promise<Metadata> {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const t = await getTranslations({
    locale,
    namespace: "Metadata",
  });

  return {
    metadataBase: new URL(siteConfig.links.website),

    title: {
      default: t("title"),
      template: `%s | ${siteConfig.name}`,
    },

    description: t("description"),

    applicationName: siteConfig.name,

    authors: [
      {
        name: siteConfig.name,
      },
    ],

    creator: siteConfig.name,

    icons: {
      icon: {
        url: "/favicon.svg",
        type: "image/svg+xml",
        sizes: "any",
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const t = await getTranslations({
    locale,
    namespace: "Accessibility",
  });

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <NextIntlClientProvider>
          <ThemeProvider>
            <a
              href="#main-content"
              className="skip-link"
            >
              {t("skipToContent")}
            </a>

            <Navbar />

            <main
              id="main-content"
              tabIndex={-1}
              className="flex flex-1 flex-col"
            >
              {children}
            </main>

            <Footer />
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
