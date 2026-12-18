import type { LocalizedText } from "@/types/profile";

export type BlogSection = {
  title: LocalizedText;
  paragraphs: LocalizedText[];
  code?: string;
};

export type BlogPost = {
  slug: string;

  title: LocalizedText;
  description: LocalizedText;
  category: LocalizedText;

  publishedAt: string;

  tags: string[];

  sections: BlogSection[];
};