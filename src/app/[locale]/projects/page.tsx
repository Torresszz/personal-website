import { useTranslations } from "next-intl";

import { projects } from "@/data/projects";

import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { ProjectCatalog } from "@/components/projects/project-catalog";
import { createPageMetadata } from "@/lib/metadata";

export const generateMetadata =
  createPageMetadata("projects");

export default function ProjectsPage() {
  const t = useTranslations("Projects");

  return (
    <main className="flex-1 bg-background py-16 sm:py-20">

      <Container size="wide">

        <SectionHeading
          as="h1"
          title={t("title")}
          description={t("description")}
          className="mb-10"
        />

        <ProjectCatalog projects={projects} />

      </Container>

    </main>
  );
}