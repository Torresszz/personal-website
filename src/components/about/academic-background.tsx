import { useLocale, useTranslations } from "next-intl";
import { GraduationCap } from "lucide-react";

import { profile } from "@/data/profile";

import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Card } from "@/components/ui/card";

export function AcademicBackground() {
  const currentLocale = useLocale();
  const locale = currentLocale === "es" ? "es" : "en";

  const t = useTranslations("AboutPage");

  return (
    <section className="border-y border-border bg-surface py-16 sm:py-20">
      <Container size="wide">

        <SectionHeading
          title={t("educationTitle")}
          className="mb-8"
        />

        <Card className="bg-background p-6 sm:p-8">

          <div className="flex flex-col items-start gap-5 sm:flex-row">

            <div className="flex size-14 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">

              <GraduationCap
                className="size-7"
                aria-hidden="true"
              />

            </div>

            <div className="flex flex-col gap-3">

              <h3 className="text-xl font-semibold text-foreground sm:text-2xl">
                {profile.institution}
              </h3>

              <p className="font-medium text-primary">
                {profile.degree[locale]}
              </p>

              <p className="text-sm text-muted-foreground">
                {profile.location[locale]}
              </p>

              <p className="max-w-3xl text-base leading-relaxed text-muted-foreground">
                {t("educationDescription")}
              </p>

            </div>

          </div>

        </Card>

      </Container>
    </section>
  );
}