import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import { siGithub } from "simple-icons";

import type { ProjectCatalogItem } from "@/types/project";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { BrandIcon } from "@/components/shared/brand-icons";

interface ProjectCardProps {
  project: ProjectCatalogItem;
}

export function ProjectCard({
  project,
}: ProjectCardProps) {
  const currentLocale = useLocale();
  const locale = currentLocale === "es" ? "es" : "en";

  const t = useTranslations("Projects");

  return (
    <Card className="flex h-full flex-col gap-5 p-6 transition-colors duration-200 hover:border-primary/40">

      {/* Project category */}

      <div className="flex items-center justify-between gap-3">

        <Badge
          variant={
            project.category === "institutional"
              ? "primary"
              : "outline"
          }
        >
          {t(project.category)}
        </Badge>

        <BrandIcon
          icon={siGithub}
          className="text-muted-foreground"
        />

      </div>

      {/* Project information */}

      <div className="flex flex-col gap-3">

        <h3 className="text-xl font-semibold tracking-tight text-foreground">
          {project.name}
        </h3>

        <p className="text-sm leading-relaxed text-muted-foreground">
          {project.description[locale]}
        </p>

      </div>

      {/* Professional contribution */}

      <div className="flex flex-col gap-1">

        <p className="text-xs font-medium text-muted-foreground">
          {t("participation")}
        </p>

        <p className="text-sm font-medium leading-relaxed text-foreground">
          {project.role[locale]}
        </p>

      </div>

      {/* Technology stack */}

      {project.technologies.length > 0 && (
        <div className="flex flex-wrap gap-2">

          {project.technologies.map((technology) => (
            <Badge
              key={technology}
              variant="outline"
            >
              {technology}
            </Badge>
          ))}

        </div>
      )}

      {/* GitHub portfolio access */}

      <div className="mt-auto flex flex-col gap-4">

        <Separator />

        <a
          href={project.links.portfolio}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t("viewProjectLabel", {
            project: project.name,
          })}
          className="inline-flex w-fit items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary-hover"
        >
          {t("viewPortfolio")}

          <ArrowUpRight
            className="size-4"
            aria-hidden="true"
          />
        </a>

      </div>

    </Card>
  );
}