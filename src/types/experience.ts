import type { LocalizedText } from "@/types/profile";

export type Experience = {
  id: string;

  organization: LocalizedText;
  role: LocalizedText;
  description: LocalizedText;

  period: {
    start: string;
    end: string;
  };

  technologies: string[];

  projectSlugs: string[];
};