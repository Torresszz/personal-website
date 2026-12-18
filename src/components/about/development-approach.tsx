import { useTranslations } from "next-intl";

import {
  Layers,
  ShieldCheck,
  Users,
  Wrench,
} from "lucide-react";

import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";

const principles = [
  {
    key: "architecture",
    icon: Layers,
  },
  {
    key: "security",
    icon: ShieldCheck,
  },
  {
    key: "collaboration",
    icon: Users,
  },
  {
    key: "maintainability",
    icon: Wrench,
  },
] as const;

export function DevelopmentApproach() {
  const t = useTranslations("AboutPage");

  return (
    <section className="border-y border-border bg-surface py-16 sm:py-20">
      <Container size="wide">

        <SectionHeading
          title={t("approachTitle")}
          description={t("approachDescription")}
          className="mb-10"
        />

        <div className="grid gap-8 sm:grid-cols-2">

          {principles.map(({ key, icon: Icon }) => (
            <div
              key={key}
              className="flex items-start gap-4"
            >

              <div className="shrink-0 rounded-lg bg-primary/10 p-3 text-primary">
                <Icon
                  className="size-5"
                  aria-hidden="true"
                />
              </div>

              <div className="flex flex-col gap-2">

                <h3 className="text-lg font-semibold text-foreground">
                  {t(`${key}.title`)}
                </h3>

                <p className="text-sm leading-relaxed text-muted-foreground">
                  {t(`${key}.description`)}
                </p>

              </div>

            </div>
          ))}

        </div>

      </Container>
    </section>
  );
}