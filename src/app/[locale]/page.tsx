
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/config/site";

import { ThemeSwitcher } from "@/components/shared/theme-switcher";

export default function HomePage() {
  const t = useTranslations("Home");
  const language = useTranslations("Language");

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 py-16 text-center">
      <div className="w-full max-w-3xl space-y-8">
        <div className="space-y-3">
          <p className="text-sm font-medium tracking-wide text-slate-500 dark:text-slate-400">
            {t("degree")}
          </p>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            {siteConfig.name}
          </h1>

          <h2 className="text-2xl font-medium">
            {t("headline")}
          </h2>

          <p className="text-slate-600 dark:text-slate-400">
            {t("interests")}
          </p>
        </div>

        <p className="mx-auto max-w-xl text-base leading-relaxed">
          {t("description")}
        </p>

        <div className="flex justify-center gap-4">
          <Link
            href="/"
            locale="en"
            className="rounded-lg border border-slate-300 px-5 py-2 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
          >
            {language("english")}
          </Link>

          <Link
            href="/"
            locale="es"
            className="rounded-lg border border-slate-300 px-5 py-2 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
          >
            {language("spanish")}
          </Link>
        </div>

        <ThemeSwitcher />
      </div>
    </main>
  );
}
