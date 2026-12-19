<div align="center">

# Sitio Web Personal

### Ramón Torres Barajas — Desarrollador Full Stack

Sitio web profesional bilingüe desarrollado con Next.js, enfocado en la accesibilidad, el rendimiento, el SEO técnico y una arquitectura de software mantenible.

[![Sitio Web](https://img.shields.io/badge/Sitio_Web-1B396A?style=for-the-badge&logo=googlechrome&logoColor=white)](https://ramontorres.up.railway.app/es)
[![Portafolio Profesional](https://img.shields.io/badge/Portafolio_Profesional-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Torresszz/professional-portfolio)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge)](https://www.linkedin.com/in/ramontorresbarajas)

[English](./README.md) | **Español**

</div>

---

## Descripción General del Proyecto

Este sitio web funciona como mi perfil profesional y un punto de acceso central a mis proyectos, competencias técnicas, formación académica, experiencia profesional, credenciales y blog técnico.

Desarrollado en diciembre de 2026, el proyecto demuestra mi capacidad para diseñar, implementar, optimizar y desplegar una aplicación web completa, desde su arquitectura inicial hasta el entorno de producción.

La documentación detallada y las evidencias de mis proyectos individuales y colaborativos se mantienen en un [repositorio de portafolio profesional](https://github.com/Torresszz/professional-portfolio) independiente.

## Funcionalidades Principales

- Navegación y contenido bilingües en inglés y español.
- Diseño adaptable con navegación para escritorio y dispositivos móviles.
- Preferencias de tema claro, oscuro y del sistema.
- Perfil profesional, competencias y tecnologías utilizadas.
- Catálogo de proyectos con filtros interactivos y enlaces a su documentación.
- Experiencia profesional e institucional, credenciales y blog técnico.
- Navegación accesible mediante teclado, indicadores de enfoque y enlace para saltar al contenido principal.
- Metadatos individuales por página y vistas previas localizadas para compartir en redes sociales.

## Tecnologías Utilizadas

![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Railway](https://img.shields.io/badge/Railway-131415?style=flat-square&logo=railway&logoColor=white)

| Área | Tecnologías |
| :--- | :--- |
| Framework e interfaz | Next.js (App Router), React, TypeScript |
| Estilos | Tailwind CSS, variables CSS, clsx, Tailwind Merge |
| Internacionalización | next-intl |
| Gestión de temas | next-themes |
| Iconografía | Lucide React, Simple Icons |
| Calidad de código | ESLint, TypeScript |
| Control de versiones y despliegue | Git, GitHub, Railway (Railpack) |

## Arquitectura de Software

La aplicación utiliza Next.js App Router con enrutamiento por idioma, componentes reutilizables y separación entre presentación, configuración, contenido estructurado y utilidades.

Los Server Components gestionan el contenido no interactivo, mientras que los Client Components se utilizan para funcionalidades como navegación, temas, selección de idioma y filtrado de proyectos. Cache Components y la precarga parcial (Partial Prefetching) están habilitados.

```text
personal-website/
├── messages/              # Traducciones en inglés y español
├── public/                # Recursos públicos e imagen de vista previa social
├── src/
│   ├── app/               # App Router, páginas localizadas y rutas de metadatos
│   ├── components/        # Layout, secciones, componentes compartidos e interfaz
│   ├── config/            # Configuración del sitio y navegación
│   ├── data/              # Perfil, proyectos y contenido del blog
│   ├── i18n/              # Configuración de internacionalización
│   ├── lib/               # Utilidades, metadatos SEO y datos estructurados
│   ├── providers/         # Proveedor de temas
│   ├── types/             # Tipos de dominio de TypeScript
│   └── proxy.ts           # Enrutamiento por idioma y gestión de solicitudes
├── next.config.ts
└── package.json
```

## Internacionalización

El inglés es el idioma predeterminado. Ambos idiomas utilizan prefijos de URL explícitos, con rutas como `/en/projects` y `/es/projects`.

La implementación incluye traducciones específicas por idioma, metadatos localizados, atributos de idioma del documento, selección de idioma y anotaciones hreflang recíprocas.

- [Versión en inglés](https://ramontorres.up.railway.app/en)
- [Versión en español](https://ramontorres.up.railway.app/es)

## Accesibilidad y Rendimiento

Las consideraciones de accesibilidad incluyen encabezados y regiones semánticas, controles accesibles mediante teclado, indicadores de enfoque visibles, un enlace localizado para saltar al contenido principal, revisión del contraste de colores y preferencias de movimiento reducido.

Durante el desarrollo se realizaron auditorías con Lighthouse sobre compilaciones de producción ejecutadas localmente. Dos capturas finales registraron los siguientes resultados:

| Categoría | Puntuación final registrada |
| :--- | :---: |
| Rendimiento (Performance) | 100 |
| Accesibilidad (Accessibility) | 100 |
| Buenas prácticas (Best Practices) | 100 |
| SEO | 100 |

Las mediciones iniciales de rendimiento fueron de 93 en escritorio y 89 en móvil. Las capturas finales muestran las cuatro puntuaciones, pero no identifican el modo de dispositivo. Estos resultados de laboratorio no corresponden a mediciones de producción ni constituyen una certificación formal WCAG; las puntuaciones pueden variar según el dispositivo, la red, la página y las condiciones de prueba.

### Evidencias de Auditorías Lighthouse

Las siguientes capturas documentan dos auditorías satisfactorias de Lighthouse realizadas sobre compilaciones de producción ejecutadas localmente.

<div align="center">

<table>
  <tr>
    <td align="center"><strong>Auditoría Lighthouse 01</strong></td>
    <td align="center"><strong>Auditoría Lighthouse 02</strong></td>
  </tr>
  <tr>
    <td><img src="./docs/evidence/lighthouse/01-lighthouse-audit.png" width="420" alt="Primera auditoría Lighthouse con 100 puntos en las cuatro categorías"></td>
    <td><img src="./docs/evidence/lighthouse/02-lighthouse-audit.png" width="420" alt="Segunda auditoría Lighthouse con 100 puntos en las cuatro categorías"></td>
  </tr>
</table>

</div>

## SEO Técnico

- Títulos y descripciones dinámicos y localizados por página.
- URL base de metadatos, URLs canónicas y alternativas hreflang.
- Open Graph y Twitter Cards con imagen de presentación grande.
- Sitemap multilingüe y robots.txt generados automáticamente.
- Datos estructurados JSON-LD con las entidades `Person`, `WebSite` y `ProfilePage`.
- Verificación de propiedad en Google Search Console.

Los datos estructurados de la página de perfil fueron validados con Schema Markup Validator y Google Rich Results Test. La configuración de Search Console facilita el descubrimiento y la indexación, pero no garantiza la inclusión ni una posición determinada en los resultados de búsqueda.

[Sitemap](https://ramontorres.up.railway.app/sitemap.xml) · [Robots.txt](https://ramontorres.up.railway.app/robots.txt)

## Despliegue

La aplicación está desplegada en Railway mediante un servicio conectado a GitHub que utiliza Railpack.

| Configuración | Valor |
| :--- | :--- |
| Rama de origen | `main` |
| Comando de compilación | `npm run build` |
| Comando de inicio | `npm run start` |
| Despliegue | Automático al actualizar la rama conectada |
| Healthcheck | `/en` |
| Acceso público | HTTPS mediante Railway |

La aplicación utiliza el puerto de ejecución proporcionado por la plataforma. Las URLs públicas y los enlaces profesionales se mantienen en `src/config/site.ts`.

## Desarrollo Local

### Requisitos

- Una versión de Node.js compatible con las dependencias declaradas en `package.json`.
- npm y Git.

### Instalación

```bash
git clone https://github.com/Torresszz/personal-website.git
cd personal-website
npm ci
npm run dev
```

Abre <http://localhost:3000/en> en el navegador.

### Validación y compilación de producción

```bash
npx next typegen
npx tsc --noEmit
npm run lint
npm run build
npm run start
```

Para personalizar la URL de despliegue o los enlaces del perfil público, actualiza `src/config/site.ts`. El desarrollo local no requiere una base de datos.

## Autor y Contribuciones

**Ramón Torres Barajas** — Egresado de Ingeniería en Sistemas Computacionales del Tecnológico Nacional de México.

Rol: Desarrollador Full Stack responsable de la implementación, configuración técnica, mejoras de accesibilidad y SEO, documentación y despliegue de este sitio web personal.

- [Sitio Web Personal](https://ramontorres.up.railway.app/es)
- [GitHub](https://github.com/Torresszz)
- [LinkedIn](https://www.linkedin.com/in/ramontorresbarajas)
- [Portafolio Profesional](https://github.com/Torresszz/professional-portfolio)

---

<div align="center">

*Construyendo soluciones de software para desafíos del mundo real.*

</div>
