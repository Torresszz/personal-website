<div align="center">

# Personal Website

### Ramón Torres Barajas — Full Stack Developer

A bilingual professional website built with Next.js, focused on accessibility, performance, technical SEO and maintainable software architecture.

[![Live Website](https://img.shields.io/badge/Live_Website-1B396A?style=for-the-badge&logo=googlechrome&logoColor=white)](https://ramontorres.up.railway.app/)
[![Professional Portfolio](https://img.shields.io/badge/Professional_Portfolio-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Torresszz/professional-portfolio)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge)](https://www.linkedin.com/in/ramontorresbarajas)

**English** | [Español](./README.es.md)

</div>

---

## Project Overview

This website serves as my professional profile and a central access point for my projects, technical competencies, academic background, professional experience, credentials and technical blog.

Developed in December 2026, the project demonstrates my ability to design, implement, optimize and deploy a complete web application, from its initial architecture to production.

The detailed documentation and supporting evidence for my individual and collaborative projects are maintained in a separate [Professional Portfolio repository](https://github.com/Torresszz/professional-portfolio).

## Key Features

- Bilingual navigation and content in English and Spanish.
- Responsive layout with desktop and mobile navigation.
- Light, dark and system theme preferences.
- Professional profile, competencies and technical stack.
- Project catalog with interactive filters and links to project documentation.
- Professional and institutional experience, credentials and technical blog.
- Accessible keyboard navigation, focus indicators and skip-to-content link.
- Page-specific metadata and localized social sharing previews.

## Technical Stack

![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Railway](https://img.shields.io/badge/Railway-131415?style=flat-square&logo=railway&logoColor=white)

| Area | Technologies |
| :--- | :--- |
| Framework & UI | Next.js (App Router), React, TypeScript |
| Styling | Tailwind CSS, CSS custom properties, clsx, Tailwind Merge |
| Internationalization | next-intl |
| Theme management | next-themes |
| Iconography | Lucide React, Simple Icons |
| Code quality | ESLint, TypeScript |
| Version control & deployment | Git, GitHub, Railway (Railpack) |

## Software Architecture

The application uses the Next.js App Router with locale-based routing, reusable components and a separation between presentation, configuration, structured content and utilities.

Server Components handle non-interactive content, while Client Components are used for functionality such as navigation, themes, language selection and project filtering. Cache Components and partial prefetching are enabled.

```text
personal-website/
├── messages/              # English and Spanish translations
├── public/                # Public assets and social preview image
├── src/
│   ├── app/               # App Router, localized pages and metadata routes
│   ├── components/        # Layout, sections, shared components and UI
│   ├── config/            # Site and navigation configuration
│   ├── data/              # Profile, projects and blog content
│   ├── i18n/              # Localization configuration
│   ├── lib/               # Utilities, SEO metadata and structured data
│   ├── providers/         # Theme provider
│   ├── types/             # TypeScript domain types
│   └── proxy.ts           # Locale routing and request handling
├── next.config.ts
└── package.json
```

## Internationalization

English is the default language. Both languages use explicit URL prefixes, with routes such as `/en/projects` and `/es/projects`.

The localization implementation includes language-specific translations, localized page metadata, document language attributes, language switching and reciprocal hreflang annotations.

- [English version](https://ramontorres.up.railway.app/en)
- [Spanish version](https://ramontorres.up.railway.app/es)

## Accessibility & Performance

Accessibility considerations include semantic headings and landmarks, keyboard-accessible controls, visible focus indicators, a localized skip link, color contrast review and reduced-motion preferences.

Lighthouse audits were performed on local production builds during development. Two final audit captures reported the following results:

| Category | Final recorded score |
| :--- | :---: |
| Performance | 100 |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 100 |

Earlier baseline performance scores were 93 on desktop and 89 on mobile. The final captures show all four scores but do not identify the device mode. These laboratory results are not production monitoring data or a formal WCAG certification; scores may vary by device, network, page and test conditions.

### Lighthouse Audit Evidence

The following screenshots document two successful Lighthouse audits performed on local production builds.

<div align="center">

<table>
  <tr>
    <td align="center">
      <strong>Lighthouse Audit 01</strong>
    </td>
    <td align="center">
      <strong>Lighthouse Audit 02</strong>
    </td>
  </tr>
  <tr>
    <td>
      <img src="./docs/evidence/lighthouse/01-lighthouse-audit.png" width="420" alt="First Lighthouse audit with 100 points in all four categories">
    </td>
    <td>
      <img src="./docs/evidence/lighthouse/02-lighthouse-audit.png" width="420" alt="Second Lighthouse audit with 100 points in all four categories">
    </td>
  </tr>
</table>

</div>

## Technical SEO

- Dynamic, localized page titles and descriptions.
- Metadata base, canonical URLs and hreflang alternatives.
- Open Graph and large-image Twitter Cards.
- Generated multilingual sitemap and robots.txt.
- JSON-LD structured data using `Person`, `WebSite` and `ProfilePage`.
- Google Search Console property verification.

The profile-page structured data was validated with Schema Markup Validator and Google Rich Results Test. Search Console setup supports discovery and indexing but does not guarantee inclusion or ranking in search results.

[Sitemap](https://ramontorres.up.railway.app/sitemap.xml) · [Robots.txt](https://ramontorres.up.railway.app/robots.txt)

## Deployment

The application is deployed on Railway using a GitHub-connected service with Railpack.

| Configuration | Value |
| :--- | :--- |
| Source branch | `main` |
| Build command | `npm run build` |
| Start command | `npm run start` |
| Deployment | Automatic on updates to the connected branch |
| Healthcheck | `/en` |
| Public access | HTTPS via Railway |

The application uses the platform-provided runtime port. Public URLs and professional links are maintained in `src/config/site.ts`.

## Local Development

### Prerequisites

- A Node.js version compatible with the dependencies declared in `package.json`.
- npm and Git.

### Installation

```bash
git clone https://github.com/Torresszz/personal-website.git
cd personal-website
npm ci
npm run dev
```

Open <http://localhost:3000/en> in your browser.

### Validation and production build

```bash
npx next typegen
npx tsc --noEmit
npm run lint
npm run build
npm run start
```

To customize the deployment URL or public profile links, update `src/config/site.ts`. Local development does not require a database.

## Author & Contributions

**Ramón Torres Barajas** — Computer Systems Engineering Graduate, Tecnológico Nacional de México.

Role: Full Stack Developer responsible for the implementation, technical configuration, accessibility and SEO improvements, documentation and deployment of this personal website.

- [Personal Website](https://ramontorres.up.railway.app/en)
- [GitHub](https://github.com/Torresszz)
- [LinkedIn](https://www.linkedin.com/in/ramontorresbarajas)
- [Professional Portfolio](https://github.com/Torresszz/professional-portfolio)

---

<div align="center">

*Building software solutions for real-world challenges.*

</div>
