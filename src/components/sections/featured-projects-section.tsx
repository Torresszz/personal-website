import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";

import { projects } from "@/data/projects";
import { Link } from "@/i18n/navigation";

import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { ProjectCard } from "@/components/projects/project-card";
import { buttonStyles } from "@/components/ui/button";

export function FeaturedProjectsSection() {
  const t = useTranslations("Projects");

  const featuredProjects = projects.filter(
    (project) => project.featured,
  );

  return (
    <section className="bg-background py-16 sm:py-20">
      <Container size="wide">

        <SectionHeading
          title={t("featuredTitle")}
          description={t("featuredDescription")}
          className="mb-10"
        />

        <div className="grid gap-4 md:grid-cols-2">

          {featuredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}

        </div>

        <div className="mt-10 flex justify-center">

          <Link
            href="/projects"
            className={buttonStyles({
              variant: "outline",
              size: "lg",
            })}
          >
            {t("viewAll")}

            <ArrowRight aria-hidden="true" />
          </Link>

        </div>

      </Container>
    </section>
  );
}