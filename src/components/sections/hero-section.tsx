import { useTranslations } from "next-intl";

import {
  ArrowRight,
  GraduationCap,
  MapPin,
  Layers,
} from "lucide-react";

import { siteConfig } from "@/config/site";
import { Link } from "@/i18n/navigation";

import { Container } from "@/components/shared/container";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { buttonStyles } from "@/components/ui/button";

export function HeroSection() {
  const t = useTranslations("Home");
  const common = useTranslations("Common");

  return (
    <section
      aria-labelledby="hero-heading"
      className="py-16 sm:py-24 lg:py-28"
    >
      <Container size="wide">

        <div className="grid items-center gap-12 lg:grid-cols-[1.4fr_1fr]">

          {/* Professional introduction */}

          <div className="flex flex-col items-start">

            <p className="mb-4 text-base font-medium text-primary sm:text-lg">
              {t("headline")}
            </p>

            <h1
              id="hero-heading"
              className="text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl xl:text-7xl"
            >
              {siteConfig.name}
              <span className="text-primary">.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {t("description")}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">

              <Link
                href="/projects"
                className={buttonStyles({
                  variant: "primary",
                  size: "lg",
                })}
              >
                {t("exploreProjects")}
                <ArrowRight aria-hidden="true" />
              </Link>

              <Link
                href="/contact"
                className={buttonStyles({
                  variant: "outline",
                  size: "lg",
                })}
              >
                {common("contactMe")}
              </Link>

            </div>
          </div>

          {/* Professional profile */}

          <Card className="flex flex-col gap-6 p-6 sm:p-8">

            <div className="flex items-start gap-4">

              <div className="rounded-lg bg-primary/10 p-3 text-primary">
                <GraduationCap
                  className="size-6"
                  aria-hidden="true"
                />
              </div>

              <div className="flex flex-col gap-1">

                <p className="text-sm text-muted-foreground">
                  {t("educationLabel")}
                </p>

                <p className="font-semibold text-foreground">
                  Tecnológico Nacional de México
                </p>

                <p className="text-sm leading-relaxed text-muted-foreground">
                  {t("degree")}
                </p>

              </div>
            </div>

            <Separator />

            <div className="flex items-start gap-4">

              <div className="rounded-lg bg-primary/10 p-3 text-primary">
                <Layers
                  className="size-6"
                  aria-hidden="true"
                />
              </div>

              <div className="flex flex-col gap-2">

                <p className="text-sm text-muted-foreground">
                  {t("focusLabel")}
                </p>

                <p className="font-medium leading-relaxed text-foreground">
                  {t("interests")}
                </p>

              </div>
            </div>

            <Separator />

            <div className="flex items-start gap-4">

              <div className="rounded-lg bg-primary/10 p-3 text-primary">
                <MapPin
                  className="size-6"
                  aria-hidden="true"
                />
              </div>

              <div className="flex flex-col gap-1">

                <p className="text-sm text-muted-foreground">
                  {t("locationLabel")}
                </p>

                <p className="font-medium text-foreground">
                  {siteConfig.location}
                </p>

              </div>
            </div>

          </Card>

        </div>
      </Container>
    </section>
  );
}