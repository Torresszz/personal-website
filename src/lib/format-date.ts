import type { LocalizedText } from "@/types/profile";

export function formatDate(
  date: string,
  locale: keyof LocalizedText,
) {
  const formatter = new Intl.DateTimeFormat(
    locale === "es" ? "es-MX" : "en-US",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    },
  );

  return formatter.format(
    new Date(`${date}T00:00:00Z`),
  );
}