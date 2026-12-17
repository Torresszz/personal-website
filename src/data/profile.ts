
import { siteConfig } from "@/config/site";
import type { ProfessionalProfile } from "@/types/profile";

export const profile: ProfessionalProfile = {
  fullName: siteConfig.name,

  username: siteConfig.username,

  headline: {
    en: "Full Stack Developer",
    es: "Desarrollador Full Stack",
  },

  degree: {
    en: "Computer Systems Engineering Graduate",
    es: "Egresado de Ingeniería en Sistemas Computacionales",
  },

  institution: "Tecnológico Nacional de México",

  location: {
    en: "Colima, Mexico",
    es: "Colima, México",
  },

  professionalInterests: [
    {
      en: "Software Architecture",
      es: "Arquitectura de Software",
    },
    {
      en: "DevOps",
      es: "DevOps",
    },
    {
      en: "Cloud Management",
      es: "Gestión de Infraestructura en la Nube",
    },
    {
      en: "Application Security",
      es: "Seguridad de Aplicaciones",
    },
    {
      en: "Artificial Intelligence Integration",
      es: "Integración de Inteligencia Artificial",
    },
  ],

  links: {
    github: siteConfig.links.github,
    portfolio: siteConfig.links.portfolio,
    linkedin: siteConfig.links.linkedin,
    email: siteConfig.email,
  },
};
