import { useLocale, useTranslations } from "next-intl";

import {
  ArrowRight,
  ArrowUpRight,
  Building2,
} from "lucide-react";

import { experiences } from "@/data/experiences";
import { projects } from "@/data/projects";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { buttonStyles } from "@/components/ui/button";

interface ExperienceSectionProps {
  fullPage?: boolean;
}

export function ExperienceSection({
  fullPage = false,
}: ExperienceSectionProps) {
  const currentLocale = useLocale();

  const locale = currentLocale === "es" ? "es" : "en";

  const t = useTranslations("Experience");

  const dateFormatter = new Intl.DateTimeFormat(
    locale === "es" ? "es-MX" : "en-US",
    {
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    },
  );

  function formatDate(date: string) {
    return dateFormatter.format(
      new Date(`${date}T00:00:00Z`),
    );
  }

  return (
    <section
      className={cn(
        "py-16 sm:py-20",
        fullPage
          ? "bg-background"
          : "border-y border-border bg-surface",
      )}
    >
      <Container size="wide">

        <SectionHeading
          as={fullPage ? "h1" : "h2"}
          title={t("title")}
          description={t("description")}
          className="mb-12"
        />

        <ol className="relative ml-2 border-l border-border">

          {experiences.map((experience) => {
            const relatedProjects = projects.filter(
              (project) =>
                experience.projectSlugs.includes(project.slug),
            );

            return (
              <li
                key={experience.id}
                className="relative ml-8 pb-12 last:pb-0"
              >

                {/* Timeline indicator */}

                <div
                  className={cn(
                    "absolute -left-[53px] top-0",
                    "flex size-10 items-center justify-center",
                    "rounded-full border border-border",
                    "bg-background text-primary",
                  )}
                >
                  <Building2
                    className="size-5"
                    aria-hidden="true"
                  />
                </div>

                {/* Experience period */}

                <p className="mb-2 text-sm font-medium text-primary">
                  {formatDate(experience.period.start)}
                  {" — "}
                  {formatDate(experience.period.end)}
                </p>

                {/* Organization */}

                <h3 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                  {experience.organization[locale]}
                </h3>

                <p className="mt-2 text-base font-medium text-foreground">
                  {experience.role[locale]}
                </p>

                {/* Description */}

                <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {experience.description[locale]}
                </p>

                {/* Technologies */}

                <div className="mt-4 flex flex-wrap gap-2">

                  {experience.technologies.map((technology) => (
                    <Badge
                      key={technology}
                      variant="outline"
                    >
                      {technology}
                    </Badge>
                  ))}

                </div>

                {/* Related projects */}

                {relatedProjects.length > 0 && (
                  <div className="mt-5 flex flex-col gap-2">

                    <p className="text-xs font-medium text-muted-foreground">
                      {t("relatedProjects")}
                    </p>

                    {relatedProjects.map((project) => (
                      <a
                        key={project.id}
                        href={project.links.portfolio}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-fit items-center gap-2 text-sm text-primary hover:text-primary-hover"
                      >
                        {project.name}

                        <ArrowUpRight
                          className="size-4 shrink-0"
                          aria-hidden="true"
                        />
                      </a>
                    ))}

                  </div>
                )}

              </li>
            );
          })}

        </ol>

        {!fullPage && (
          <div className="mt-10 flex justify-center">

            <Link
              href="/experience"
              className={buttonStyles({
                variant: "outline",
                size: "lg",
              })}
            >
              {t("viewAll")}

              <ArrowRight aria-hidden="true" />
            </Link>

          </div>
        )}

      </Container>
    </section>
  );
}