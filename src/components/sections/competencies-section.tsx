import { useTranslations } from "next-intl";

import {
  Code,
  Layers,
  Database,
  Workflow,
  Cloud,
  Smartphone,
  ShieldCheck,
  BrainCircuit,
} from "lucide-react";

import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Card } from "@/components/ui/card";

const competencies = [
  {
    key: "fullStack",
    icon: Code,
  },
  {
    key: "architecture",
    icon: Layers,
  },
  {
    key: "databases",
    icon: Database,
  },
  {
    key: "devops",
    icon: Workflow,
  },
  {
    key: "cloud",
    icon: Cloud,
  },
  {
    key: "mobile",
    icon: Smartphone,
  },
  {
    key: "security",
    icon: ShieldCheck,
  },
  {
    key: "ai",
    icon: BrainCircuit,
  },
] as const;

export function CompetenciesSection() {
  const t = useTranslations("Competencies");

  return (
    <section className="bg-background py-16 sm:py-20">
      <Container size="wide">

        <SectionHeading
          title={t("title")}
          description={t("description")}
          className="mb-10"
        />

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

          {competencies.map(({ key, icon: Icon }) => (
            <Card
              key={key}
              className="flex h-full flex-col gap-4 p-6 transition-colors duration-200 hover:border-primary/40"
            >

              <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon
                  className="size-6"
                  aria-hidden="true"
                />
              </div>

              <h3 className="text-lg font-semibold text-foreground">
                {t(`${key}.title`)}
              </h3>

              <p className="text-sm leading-relaxed text-muted-foreground">
                {t(`${key}.description`)}
              </p>

            </Card>
          ))}

        </div>

      </Container>
    </section>
  );
}