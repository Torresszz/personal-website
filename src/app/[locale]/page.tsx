import { HeroSection } from "@/components/sections/hero-section";
import { AboutSection } from "@/components/sections/about-section";
import { CompetenciesSection } from "@/components/sections/competencies-section";
import { TechnicalStackSection } from "@/components/sections/technical-stack-section";
import { FeaturedProjectsSection } from "@/components/sections/featured-projects-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { ContactSection } from "@/components/sections/contact-section";

export default function Home() {
  return (
    <main className="flex-1">

      <HeroSection />

      <AboutSection />

      <CompetenciesSection />

      <TechnicalStackSection />

      <FeaturedProjectsSection />

      <ExperienceSection />

      <ContactSection />

    </main>
  );
}