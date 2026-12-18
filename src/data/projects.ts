import { siteConfig } from "@/config/site";
import type {
    ProjectCatalogItem,
    ProjectCategory,
} from "@/types/project";

function portfolioLink(
    category: ProjectCategory,
    slug: string,
) {
    return `${siteConfig.links.portfolio}/tree/main/projects/${category}/${slug}`;
}

export const projects: ProjectCatalogItem[] = [
    {
        id: "mapscar",
        slug: "mapscar",
        name: "MapsCar",

        category: "personal",

        description: {
            en: "Fuel station discovery, community reviews and vehicle information management platform.",
            es: "Plataforma de consulta de gasolineras, reseñas comunitarias y gestión de información vehicular.",
        },

        role: {
            en: "Functional Architecture Lead & Full Stack Developer",
            es: "Líder de arquitectura funcional y desarrollador Full Stack",
        },

        technologies: [
            "React",
            "TypeScript",
            "Express",
            "Prisma",
            "MySQL",
        ],

        featured: true,

        links: {
            portfolio: portfolioLink("personal", "mapscar"),
        },
    },

    {
        id: "dosetrack",
        slug: "dosetrack",
        name: "DoseTrack",

        category: "personal",

        description: {
            en: "Web and mobile platform for prescription management, medication reminders and treatment adherence.",
            es: "Plataforma web y móvil para la gestión de recetas, recordatorios de medicamentos y adherencia a tratamientos.",
        },

        role: {
            en: "Full Stack & Mobile Developer",
            es: "Desarrollador Full Stack y móvil",
        },

        technologies: [
            "Next.js",
            "NestJS",
            "MongoDB",
            "Flutter",
            "Dart",
        ],

        featured: true,

        links: {
            portfolio: portfolioLink("personal", "dosetrack"),
        },
    },

    {
        id: "despega",
        slug: "despega",
        name: "Despega",

        category: "personal",

        description: {
            en: "AI-powered job interview preparation platform with interview simulations, feedback and progress tracking.",
            es: "Plataforma de preparación para entrevistas laborales mediante inteligencia artificial, simulaciones, retroalimentación y seguimiento del progreso.",
        },

        role: {
            en: "Full Stack & AI Integration Developer",
            es: "Desarrollador Full Stack e integración de IA",
        },

        technologies: [
            "React",
            "Vite",
            "Python",
            "FastAPI",
            "SQLite",
            "SQLAlchemy",
            "Google Gemini API",
            "Web Speech API",
        ],

        featured: true,

        links: {
            portfolio: portfolioLink("personal", "despega"),
        },
    },

    {
        id: "uver",
        slug: "uver",
        name: "Uver (RouteMate)",

        category: "personal",

        description: {
            en: "Shared mobility platform for passengers and drivers, including ride publishing, reservations and administrative management.",
            es: "Plataforma de movilidad compartida para pasajeros y conductores, con publicación de viajes, reservaciones y gestión administrativa.",
        },

        role: {
            en: "Full Stack & Mobile Developer",
            es: "Desarrollador Full Stack y móvil",
        },

        technologies: [
            "Flutter",
            "Dart",
            "Node.js",
            "JavaScript",
            "Redis",
            "Flutter Map",
            "Vercel",
        ],

        featured: false,

        links: {
            portfolio: portfolioLink("personal", "uver"),
        },
    },

    {
        id: "nacional-deportivo-tecnm",
        slug: "nacional-deportivo-tecnm",
        name: "Nacional Deportivo TecNM 2026",

        category: "institutional",

        description: {
            en: "Information and administration platform for a national sporting event, including tourism services, live broadcasts and real-time transport tracking.",
            es: "Plataforma informativa y administrativa para un evento deportivo nacional, con servicios turísticos, transmisiones en vivo y rastreo de transporte en tiempo real.",
        },

        role: {
            en: "Collaborative Full Stack Development & Author of the Geolocation Module",
            es: "Desarrollo Full Stack colaborativo y autor del módulo de geolocalización",
        },

        technologies: [
            "Next.js",
            "NestJS",
            "MongoDB",
            "Google Maps API",
        ],

        featured: true,

        links: {
            portfolio: portfolioLink(
                "institutional",
                "nacional-deportivo-tecnm",
            ),
        },
    },

    {
        id: "nacional-deportivo-tecnm-medical",
        slug: "nacional-deportivo-tecnm-medical",
        name: "Nacional Deportivo TecNM — Medical Incident Management",

        category: "institutional",

        description: {
            en: "Progressive web application for medical incident registration, statistical monitoring and emergency response coordination.",
            es: "Aplicación web progresiva para el registro de incidencias médicas, monitoreo estadístico y coordinación de atención a emergencias.",
        },

        role: {
            en: "Collaborative Full Stack & PWA Developer",
            es: "Desarrollador colaborativo Full Stack y PWA",
        },

        technologies: [
            "Next.js",
            "NestJS",
            "MongoDB",
            "PWA",
            "WebSockets",
            "Leaflet",
            "SMTP",
        ],

        featured: false,

        links: {
            portfolio: portfolioLink(
                "institutional",
                "nacional-deportivo-tecnm-medical",
            ),
        },
    },

    {
        id: "ayuntamiento-comala",
        slug: "ayuntamiento-comala",
        name: "Ayuntamiento de Comala",

        category: "institutional",

        description: {
            en: "Municipal government website redevelopment, including database implementation, content management and visual modernization.",
            es: "Rediseño y desarrollo del sitio web municipal, incluyendo implementación de base de datos, gestión de contenido y modernización visual.",
        },

        role: {
            en: "Collaborative Full Stack Web Developer",
            es: "Desarrollador web Full Stack en colaboración",
        },

        technologies: [
            "React",
            "PHP",
            "MySQL",
            "JavaScript",
            "CSS",
        ],

        featured: false,

        links: {
            portfolio: portfolioLink(
                "institutional",
                "ayuntamiento-comala",
            ),
        },
    },
];