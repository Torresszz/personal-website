import { siteConfig } from "@/config/site";
import type { Credential } from "@/types/credential";

const evidenceBaseUrl =
  `${siteConfig.links.portfolio}/blob/main/projects`;

export const credentials: Credential[] = [
  {
    id: "innovatec-2026",

    title: {
      en: "InnovaTecNM Project Participation Recognition",
      es: "Reconocimiento de participación en InnovaTecNM",
    },

    organization: {
      en: "InnovaTecNM 2026",
      es: "InnovaTecNM 2026",
    },

    description: {
      en: "Recognition of participation and presentation of DoseTrack, a web and mobile software project focused on medication management and treatment adherence.",
      es: "Reconocimiento de participación y presentación de DoseTrack, proyecto de software web y móvil enfocado en la gestión de medicamentos y adherencia a tratamientos.",
    },

    type: "recognition",
    category: "academic",

    evidenceUrl:
      `${evidenceBaseUrl}/personal/dosetrack/assets/documentation/innovatec-2026-recognition.jpeg`,
  },

  {
    id: "comala-municipal-recognition",

    title: {
      en: "Municipal Project Participation Recognition",
      es: "Constancia de participación en proyecto municipal",
    },

    organization: {
      en: "Comala Municipal Government",
      es: "H. Ayuntamiento de Comala",
    },

    description: {
      en: "Institutional recognition of participation in the collaborative redevelopment and modernization of the municipal government website.",
      es: "Constancia institucional que acredita la participación en el desarrollo colaborativo y modernización del sitio web municipal.",
    },

    type: "recognition",
    category: "institutional",

    evidenceUrl:
      `${evidenceBaseUrl}/institutional/ayuntamiento-comala/assets/documentation/municipal-government-recognition.jpeg`,
  },

  {
    id: "academic-performance-recognition",

    title: {
      en: "Academic Performance Recognition",
      es: "Reconocimiento de desempeño académico",
    },

    organization: {
      en: "Tecnológico Nacional de México",
      es: "Tecnológico Nacional de México",
    },

    description: {
      en: "Recognition issued by the academic institution acknowledging excellent performance in the evaluated reports associated with the municipal website development project.",
      es: "Constancia emitida por la institución académica que acredita un desempeño excelente en las evaluaciones de los reportes correspondientes al proyecto de desarrollo del sitio web municipal.",
    },

    type: "recognition",
    category: "academic",

    evidenceUrl:
      `${evidenceBaseUrl}/institutional/ayuntamiento-comala/assets/documentation/academic-performance-recognition.jpeg`,
  },
];