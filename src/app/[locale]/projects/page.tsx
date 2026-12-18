import { useTranslations } from "next-intl";

import { projects } from "@/data/projects";

import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { ProjectCard } from "@/components/projects/project-card";

export default function ProjectsPage() {
  const t = useTranslations("Projects");

  return (
    <main className="flex-1 py-16 sm:py-20">
      <Container size="wide">

        <SectionHeading
          as="h1"
          title={t("title")}
          description={t("description")}
          className="mb-10"
        />

        <div className="grid gap-4 md:grid-cols-2">

          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}

        </div>

      </Container>
    </main>
  );
}