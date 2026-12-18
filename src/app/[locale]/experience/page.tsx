import { ExperienceSection } from "@/components/sections/experience-section";
import { createPageMetadata } from "@/lib/metadata";

export const generateMetadata =
  createPageMetadata("experience");

export default function ExperiencePage() {
  return (
    <div className="flex-1">
      <ExperienceSection fullPage />
    </div>
  );
}