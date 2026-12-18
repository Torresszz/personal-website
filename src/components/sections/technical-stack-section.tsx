import { useTranslations } from "next-intl";

import { technologyGroups } from "@/data/technologies";

import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { BrandIcon } from "@/components/shared/brand-icons";
import { Cloud } from "lucide-react";
import { Card } from "@/components/ui/card";

export function TechnicalStackSection() {
  const t = useTranslations("TechnicalStack");

  return (
    <section className="border-y border-border bg-surface py-16 sm:py-20">
      <Container size="wide">

        <SectionHeading
          title={t("title")}
          description={t("description")}
          className="mb-10"
        />

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">

          {technologyGroups.map((group) => (
            <Card
              key={group.id}
              className="flex h-full flex-col gap-5 bg-background p-6"
            >

              <h3 className="text-base font-semibold text-foreground">
                {t(group.id)}
              </h3>

              <div className="flex flex-wrap gap-2">

                {group.technologies.map((technology) => (
                  <div
                    key={technology.name}
                    className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-3 py-2"
                  >

                    {technology.icon ? (
                      <BrandIcon
                        icon={technology.icon}
                        className="size-4 text-muted-foreground"
                      />
                    ) : (
                      <Cloud
                        className="size-4 text-muted-foreground"
                        aria-hidden="true"
                      />
                    )}

                    <span className="text-xs font-medium text-foreground sm:text-sm">
                      {technology.name}
                    </span>

                  </div>
                ))}

              </div>

            </Card>
          ))}

        </div>

      </Container>
    </section>
  );
}