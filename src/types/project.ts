
import type { LocalizedText } from "@/types/profile";

export type ProjectCategory =
  | "personal"
  | "institutional";

export type ProjectStatus =
  | "completed"
  | "in-progress"
  | "archived";

export type DeploymentStatus =
  | "active"
  | "previously-deployed"
  | "local"
  | "not-deployed";

export type ProjectDevelopmentType =
  | "individual"
  | "collaborative";

export type Project = {
  id: string;
  slug: string;
  name: string;

  tagline: LocalizedText;
  description: LocalizedText;

  category: ProjectCategory;
  sector: string;

  developmentType: ProjectDevelopmentType;
  status: ProjectStatus;
  deploymentStatus: DeploymentStatus;

  role: LocalizedText;

  period: {
    start: string;
    end?: string;
  };

  technologies: string[];

  featured: boolean;

  images?: {
    logo?: string;
    cover?: string;
    screenshots?: string[];
  };

  links: {
    repository?: string;
    demo?: string;
    portfolio: string;
  };
};

export type ProjectCatalogItem = Pick<
  Project,
  | "id"
  | "slug"
  | "name"
  | "description"
  | "category"
  | "role"
  | "technologies"
  | "featured"
  | "links"
>;
