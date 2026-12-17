"use client";

import { useSyncExternalStore } from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useTranslations } from "next-intl";

import { IconButton } from "@/components/ui/icon-button";

const themes = [
  {
    value: "light",
    icon: Sun,
  },
  {
    value: "dark",
    icon: Moon,
  },
  {
    value: "system",
    icon: Monitor,
  },
] as const;

function subscribe() {
  return () => {};
}

function getSnapshot() {
  return true;
}

function getServerSnapshot() {
  return false;
}

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const t = useTranslations("Theme");

  const mounted = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  return (
    <div
      role="group"
      aria-label={t("changeTheme")}
      className="inline-flex items-center gap-1 rounded-lg border border-border p-1"
    >
      {themes.map(({ value, icon: Icon }) => {
        const isActive = mounted && theme === value;

        return (
          <IconButton
            key={value}
            variant={isActive ? "primary" : "ghost"}
            aria-label={t(value)}
            aria-pressed={isActive}
            title={t(value)}
            disabled={!mounted}
            className="size-8"
            onClick={() => setTheme(value)}
          >
            <Icon
              className="size-4"
              aria-hidden="true"
            />
          </IconButton>
        );
      })}
    </div>
  );
}