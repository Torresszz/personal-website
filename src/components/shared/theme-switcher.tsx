
"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useTranslations } from "next-intl";

export function ThemeSwitcher() {
  const { setTheme } = useTheme();
  const t = useTranslations("Theme");

  const themes = [
    {
      value: "light",
      label: t("light"),
      icon: Sun,
    },
    {
      value: "dark",
      label: t("dark"),
      icon: Moon,
    },
    {
      value: "system",
      label: t("system"),
      icon: Monitor,
    },
  ] as const;

  return (
    <div
      className="flex flex-wrap justify-center gap-3"
      role="group"
      aria-label={t("changeTheme")}
    >
      {themes.map(({ value, label, icon: Icon }) => (
        <button
          key={value}
          type="button"
          onClick={() => setTheme(value)}
          className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm transition-colors hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
        >
          <Icon size={16} />
          {label}
        </button>
      ))}
    </div>
  );
}
