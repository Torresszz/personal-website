import type { BlogPost } from "@/types/blog";

export const posts: BlogPost[] = [
  {
    slug: "building-a-maintainable-portfolio",

    title: {
      en: "Building a maintainable portfolio with Next.js",
      es: "Construyendo un portafolio mantenible con Next.js",
    },

    description: {
      en: "An overview of the architectural decisions behind my bilingual personal website, including modular components, centralized data and a reusable design system.",
      es: "Una descripción de las decisiones de arquitectura detrás de mi página personal bilingüe, incluyendo componentes modulares, datos centralizados y un sistema de diseño reutilizable.",
    },

    category: {
      en: "Software Architecture",
      es: "Arquitectura de Software",
    },

    publishedAt: "2026-12-17",

    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "next-intl",
      "Git",
    ],

    sections: [
      {
        title: {
          en: "Introduction",
          es: "Introducción",
        },

        paragraphs: [
          {
            en: "The objective of this project was to build a professional website that presents my software development experience while remaining easy to maintain and extend.",
            es: "El objetivo de este proyecto fue construir una página web profesional que presente mi experiencia en desarrollo de software y que, al mismo tiempo, sea fácil de mantener y ampliar.",
          },
          {
            en: "Rather than organizing the application as a collection of isolated pages, I structured the project around reusable components, centralized configuration and domain-specific data models.",
            es: "En lugar de organizar la aplicación como un conjunto de páginas aisladas, estructuré el proyecto mediante componentes reutilizables, configuraciones centralizadas y modelos de datos específicos para cada dominio.",
          },
        ],
      },

      {
        title: {
          en: "Centralized project data",
          es: "Datos de proyectos centralizados",
        },

        paragraphs: [
          {
            en: "Project information is maintained in a single typed data source. The homepage and the complete project catalog consume the same information, avoiding duplicated descriptions, technology lists and documentation links.",
            es: "La información de los proyectos se mantiene en una única fuente de datos tipada. La página de inicio y el catálogo completo utilizan la misma información, evitando duplicar descripciones, listas de tecnologías y enlaces de documentación.",
          },
          {
            en: "Featured projects can be selected through a simple property rather than creating a separate collection of project information.",
            es: "Los proyectos destacados pueden seleccionarse mediante una propiedad, sin necesidad de crear una colección independiente de información.",
          },
        ],

        code: `const featuredProjects = projects.filter(
  (project) => project.featured,
);`,
      },

      {
        title: {
          en: "Reusable components and design tokens",
          es: "Componentes reutilizables y Design Tokens",
        },

        paragraphs: [
          {
            en: "Buttons, cards, badges and shared layout components were created to provide visual consistency throughout the website.",
            es: "Se crearon botones, tarjetas, etiquetas y componentes de distribución compartidos para mantener la consistencia visual en todo el sitio.",
          },
          {
            en: "Semantic color variables allow components to respond to light and dark themes without defining independent color palettes for each component.",
            es: "Las variables semánticas de color permiten que los componentes respondan a los temas claro y oscuro sin definir paletas de colores independientes para cada componente.",
          },
        ],
      },

      {
        title: {
          en: "Internationalization",
          es: "Internacionalización",
        },

        paragraphs: [
          {
            en: "Internationalization was included from the beginning of the project. The application uses localized routes and separates interface translations from component implementation.",
            es: "La internacionalización se incorporó desde el inicio del proyecto. La aplicación utiliza rutas localizadas y separa las traducciones de la implementación de los componentes.",
          },
          {
            en: "This approach allows English and Spanish content to share the same architecture and visual design.",
            es: "Este enfoque permite que el contenido en inglés y español comparta la misma arquitectura e identidad visual.",
          },
        ],
      },

      {
        title: {
          en: "Conclusion",
          es: "Conclusión",
        },

        paragraphs: [
          {
            en: "Building a personal website represents an opportunity to apply software engineering principles beyond visual presentation. Centralized data, reusable components and modular architecture provide a foundation for future improvements.",
            es: "Construir una página personal representa una oportunidad para aplicar principios de ingeniería de software más allá de la presentación visual. Los datos centralizados, los componentes reutilizables y la arquitectura modular proporcionan una base para futuras mejoras.",
          },
        ],
      },
    ],
  },
];

export function getPostBySlug(slug: string) {
  return posts.find((post) => post.slug === slug);
}