import { HeroSection } from "@/components/sections/hero-section";
import { AboutSection } from "@/components/sections/about-section";
import { CompetenciesSection } from "@/components/sections/competencies-section";
import { TechnicalStackSection } from "@/components/sections/technical-stack-section";
import { FeaturedProjectsSection } from "@/components/sections/featured-projects-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { ContactSection } from "@/components/sections/contact-section";
import { createPageMetadata } from "@/lib/metadata";
import { useLocale, hasLocale } from "next-intl";
import { notFound } from "next/navigation";

import { routing } from "@/i18n/routing";
import { JsonLd } from "@/components/shared/json-ld";

import {
  createHomeStructuredData,
} from "@/lib/structured-data";

export const generateMetadata = createPageMetadata("home");

export default function Home() {
  const locale = useLocale();

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return (
    <>
      <JsonLd
        data={createHomeStructuredData(locale)}
      />

      <div className="flex-1">
        <HeroSection />

        <AboutSection />

        <CompetenciesSection />

        <TechnicalStackSection />

        <FeaturedProjectsSection />

        <ExperienceSection />

        <ContactSection />
      </div>
    </>
  );
}