import { siteConfig } from "@/config/site";
import { profile } from "@/data/profile";
import type { Locale } from "@/i18n/routing";

export function createHomeStructuredData(locale: Locale) {
  const baseUrl = siteConfig.links.website;

  const personId = `${baseUrl}/#person`;

  const websiteId = `${baseUrl}/#website`;

  const pageUrl = `${baseUrl}/${locale}`;

  const sameAs = [
    siteConfig.links.github,
    siteConfig.links.linkedin,
  ].filter(Boolean);

  return {
    "@context": "https://schema.org",

    "@graph": [
      {
        "@type": "Person",

        "@id": personId,

        name: profile.fullName,

        url: baseUrl,

        jobTitle: profile.headline[locale],

        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: profile.institution,
        },

        knowsAbout: [
          "Full Stack Development",
          "Web Application Development",
          "Database Management",
          "Mobile Application Development",
          "Software Architecture",
          "DevOps",
          "Cloud Management",
          "Artificial Intelligence Integration",
        ],

        sameAs,
      },

      {
        "@type": "WebSite",

        "@id": websiteId,

        url: baseUrl,

        name: siteConfig.name,

        alternateName: "Torresszz",

        inLanguage: [...siteConfig.localization.locales],

        author: {
          "@id": personId,
        },

        publisher: {
          "@id": personId,
        },
      },

      {
        "@type": "ProfilePage",

        "@id": `${pageUrl}#profile-page`,

        url: pageUrl,

        name: profile.fullName,

        inLanguage: locale,

        isPartOf: {
          "@id": websiteId,
        },

        mainEntity: {
          "@id": personId,
        },
      },
    ],
  };
}