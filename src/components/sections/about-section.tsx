import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";

import { Link } from "@/i18n/navigation";

import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { buttonStyles } from "@/components/ui/button";

export function AboutSection() {
  const t = useTranslations("AboutSummary");

  return (
    <section className="border-y border-border bg-surface py-16 sm:py-20">
      <Container size="wide">

        <div className="grid gap-8 lg:grid-cols-[1fr_2fr]">

          <SectionHeading title={t("title")} />

          <div className="flex flex-col items-start gap-5">

            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              {t("paragraphOne")}
            </p>

            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              {t("paragraphTwo")}
            </p>

            <Link
              href="/about"
              className={buttonStyles({
                variant: "ghost",
                className: "-ml-4 text-primary",
              })}
            >
              {t("action")}
              <ArrowRight aria-hidden="true" />
            </Link>

          </div>

        </div>

      </Container>
    </section>
  );
}