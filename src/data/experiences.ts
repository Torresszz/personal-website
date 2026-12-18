import type { Experience } from "@/types/experience";

export const experiences: Experience[] = [
  {
    id: "tecnm-2026",

    organization: {
      en: "Tecnológico Nacional de México",
      es: "Tecnológico Nacional de México",
    },

    role: {
      en: "Institutional Software Development",
      es: "Desarrollo de software institucional",
    },

    description: {
      en: "Collaborative development of information, administrative and medical incident management systems for the 2026 TecNM National Sports Event. Individual authorship of the real-time transportation geolocation module.",
      es: "Desarrollo colaborativo de sistemas informativos, administrativos y de gestión de incidencias médicas para el Evento Nacional Deportivo TecNM 2026. Autoría individual del módulo de geolocalización de transporte en tiempo real.",
    },

    period: {
      start: "2026-03-10",
      end: "2026-10-16",
    },

    technologies: [
      "Next.js",
      "NestJS",
      "MongoDB",
      "PWA",
      "WebSockets",
      "Google Maps API",
      "Leaflet",
    ],

    projectSlugs: [
      "nacional-deportivo-tecnm",
      "nacional-deportivo-tecnm-medical",
    ],
  },

  {
    id: "comala-2025-2026",

    organization: {
      en: "Comala Municipal Government",
      es: "H. Ayuntamiento de Comala",
    },

    role: {
      en: "Collaborative Full Stack Web Development",
      es: "Desarrollo web Full Stack colaborativo",
    },

    description: {
      en: "Collaborative redevelopment of the municipal government website, including database implementation, visual modernization, administrative content management and application security mechanisms. Participation recognized by the municipal government and the academic institution.",
      es: "Desarrollo colaborativo de la renovación del sitio web municipal, incluyendo implementación de base de datos, modernización visual, gestión administrativa de contenido y mecanismos de seguridad. Participación acreditada por el ayuntamiento y la institución académica.",
    },

    period: {
      start: "2025-08-25",
      end: "2026-02-25",
    },

    technologies: [
      "React",
      "PHP",
      "JavaScript",
      "CSS",
      "MySQL",
    ],

    projectSlugs: [
      "ayuntamiento-comala",
    ],
  },
];