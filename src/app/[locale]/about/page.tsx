import { AboutIntro } from "@/components/about/about-intro";
import { AcademicBackground } from "@/components/about/academic-background";
import { DevelopmentExperience } from "@/components/about/development-experience";
import { DevelopmentApproach } from "@/components/about/development-approach";
import { ProfessionalInterests } from "@/components/about/professional-interests";
import { createPageMetadata } from "@/lib/metadata";

export const generateMetadata =
  createPageMetadata("about");

export default function AboutPage() {
  return (
    <main className="flex-1">

      <AboutIntro />

      <AcademicBackground />

      <DevelopmentExperience />

      <DevelopmentApproach />

      <ProfessionalInterests />

    </main>
  );
}