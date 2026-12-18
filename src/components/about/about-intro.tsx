import { useLocale, useTranslations } from "next-intl";

import { profile } from "@/data/profile";

import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";

export function AboutIntro() {
  const currentLocale = useLocale();
  const locale = currentLocale === "es" ? "es" : "en";

  const t = useTranslations("AboutPage");

  return (
    <section className="bg-background py-16 sm:py-24">
      <Container size="wide">

        <div className="grid gap-8 lg:grid-cols-[1fr_2fr]">

          <div className="flex flex-col items-start gap-4">

            <p className="text-sm font-medium text-primary">
              {profile.headline[locale]}
            </p>

            <SectionHeading
              as="h1"
              title={t("title")}
            />

            <p className="text-lg font-semibold text-foreground">
              {profile.fullName}
            </p>

            <p className="text-sm text-muted-foreground">
              {profile.location[locale]}
            </p>

          </div>

          <div className="flex flex-col gap-5">

            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              {t("introOne")}
            </p>

            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              {t("introTwo")}
            </p>

          </div>

        </div>

      </Container>
    </section>
  );
}