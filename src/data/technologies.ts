import {
  siReact,
  siNextdotjs,
  siTypescript,
  siJavascript,
  siTailwindcss,
  siVite,

  siNodedotjs,
  siExpress,
  siNestjs,
  siPhp,
  siMongoose,
  siPython,
  siFastapi,
  siGooglegemini,

  siMysql,
  siMongodb,
  siPrisma,
  siRedis,
  siPostgresql,
  siSqlite,
  siSqlalchemy,

  siFlutter,
  siDart,
  siCapacitor,

  siGit,
  siGithub,
  siDocker,
  siTrello,

  siVercel,
  siRender,
  siRailway,
  siNetlify,
} from "simple-icons";

export const technologyGroups = [
  {
    id: "frontend",

    technologies: [
      { name: "React", icon: siReact },
      { name: "React Native", icon: siReact },
      { name: "Next.js", icon: siNextdotjs },
      { name: "TypeScript", icon: siTypescript },
      { name: "JavaScript", icon: siJavascript },
      { name: "Tailwind CSS", icon: siTailwindcss },
      { name: "Vite", icon: siVite },
    ],
  },

  {
    id: "backend",

    technologies: [
      { name: "Node.js", icon: siNodedotjs },
      { name: "Express", icon: siExpress },
      { name: "NestJS", icon: siNestjs },
      { name: "PHP", icon: siPhp },
      { name: "Mongoose", icon: siMongoose },
      { name: "Python", icon: siPython },
      { name: "FastAPI", icon: siFastapi },
      { name: "Google Gemini API", icon: siGooglegemini },
    ],
  },

  {
    id: "databases",

    technologies: [
      { name: "MySQL", icon: siMysql },
      { name: "MongoDB", icon: siMongodb },
      { name: "PostgreSQL", icon: siPostgresql },
      { name: "SQLite", icon: siSqlite },
      { name: "Prisma", icon: siPrisma },
      { name: "SQLAlchemy", icon: siSqlalchemy },
      { name: "Redis", icon: siRedis },
    ],
  },

  {
    id: "mobile",

    technologies: [
      { name: "Flutter", icon: siFlutter },
      { name: "Dart", icon: siDart },
      { name: "Capacitor", icon: siCapacitor },
    ],
  },

  {
    id: "devops",

    technologies: [
      { name: "Git", icon: siGit },
      { name: "GitHub", icon: siGithub },
      { name: "Docker", icon: siDocker },
      { name: "Trello", icon: siTrello },
    ],
  },

  {
    id: "cloud",

    technologies: [
      { name: "AWS", icon: null },
      { name: "Vercel", icon: siVercel },
      { name: "Render", icon: siRender },
      { name: "Railway", icon: siRailway },
      { name: "Netlify", icon: siNetlify },
      { name: "MongoDB Atlas", icon: siMongodb },
    ],
  },
] as const;