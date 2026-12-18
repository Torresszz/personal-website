import { useTranslations } from "next-intl";

import {
  Code,
  Building2,
  ArrowRight,
} from "lucide-react";

import { Link } from "@/i18n/navigation";

import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Card } from "@/components/ui/card";
import { buttonStyles } from "@/components/ui/button";

export function DevelopmentExperience() {
  const t = useTranslations("AboutPage");

  return (
    <section className="bg-background py-16 sm:py-20">
      <Container size="wide">

        <SectionHeading
          title={t("experienceTitle")}
          className="mb-8"
        />

        <div className="grid gap-4 md:grid-cols-2">

          {/* Personal projects */}

          <Card className="flex flex-col items-start gap-4 p-6">

            <div className="rounded-lg bg-primary/10 p-3 text-primary">
              <Code
                className="size-6"
                aria-hidden="true"
              />
            </div>

            <h3 className="text-xl font-semibold text-foreground">
              {t("personalTitle")}
            </h3>

            <p className="leading-relaxed text-muted-foreground">
              {t("personalDescription")}
            </p>

            <Link
              href="/projects"
              className={buttonStyles({
                variant: "ghost",
                className: "mt-auto -ml-4 text-primary",
              })}
            >
              {t("viewProjects")}
              <ArrowRight aria-hidden="true" />
            </Link>

          </Card>

          {/* Institutional projects */}

          <Card className="flex flex-col items-start gap-4 p-6">

            <div className="rounded-lg bg-primary/10 p-3 text-primary">
              <Building2
                className="size-6"
                aria-hidden="true"
              />
            </div>

            <h3 className="text-xl font-semibold text-foreground">
              {t("institutionalTitle")}
            </h3>

            <p className="leading-relaxed text-muted-foreground">
              {t("institutionalDescription")}
            </p>

            <Link
              href="/experience"
              className={buttonStyles({
                variant: "ghost",
                className: "mt-auto -ml-4 text-primary",
              })}
            >
              {t("viewExperience")}
              <ArrowRight aria-hidden="true" />
            </Link>

          </Card>

        </div>

      </Container>
    </section>
  );
}