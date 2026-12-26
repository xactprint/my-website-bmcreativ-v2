import type { Lang } from "../i18n/utils";
import type { FormationsContent } from "../i18n/formations";
import type { CoachingContent } from "../i18n/coaching";

export const SITE_URL = "https://www.bmcreativ.com";

export function organizationSchema() {
  return {
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#organization`,
    name: "BMCreativ",
    alternateName: "BMCreativ — Bureau d'études digitales",
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/images/logo_bmcreativ.jpg`,
    image: `${SITE_URL}/images/og-bmcreativ.jpg`,
    description:
      "BMCreativ accompagne les entreprises et les professionnels dans leur transformation digitale : développement web, logiciels, design, motion design et formation professionnelle.",
    email: "contact@bmcreativ.com",
    telephone: "+213661547273",
    founder: {
      "@type": "Person",
      name: "Bennamane Mourad",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Alger",
      addressCountry: "DZ",
    },
    areaServed: {
      "@type": "Country",
      name: "Algérie",
    },
    knowsLanguage: ["fr", "ar", "en"],
    sameAs: [
      "https://www.linkedin.com/in/mourad-bennamane/",
      "https://www.instagram.com/bennamane_mourad/",
      "https://github.com/xactprint",
    ],
  };
}

export function webSiteSchema() {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: "BMCreativ",
    inLanguage: ["fr", "ar", "en"],
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

export function breadcrumbSchema(
  lang: Lang,
  items: { name: string; path: string }[],
) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${SITE_URL}${items[items.length - 1]?.path ?? `/${lang}/`}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function courseCatalogSchema(lang: Lang, c: FormationsContent) {
  const url = `${SITE_URL}/${lang}/formations/`;
  return {
    "@type": "OfferCatalog",
    "@id": `${url}#catalog`,
    name: `${c.hero.title} — BMCreativ`,
    description: c.metaDescription,
    url,
    inLanguage: lang,
    provider: { "@id": `${SITE_URL}/#organization` },
    itemListElement: c.catalog.poles.map((pole) => ({
      "@type": "Course",
      name: `${c.hero.title} — ${pole.title}`,
      description: `${c.metaDescription} ${pole.title} : ${pole.items
        .map((item) => `${item.name} (${item.objective})`)
        .join(" ")}`,
      inLanguage: lang,
      provider: { "@id": `${SITE_URL}/#organization` },
      url,
      hasCourseInstance: {
        "@type": "CourseInstance",
        courseMode: ["Onsite", "Blended"],
        location: {
          "@type": "Place",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Alger",
            addressCountry: "DZ",
          },
        },
      },
    })),
  };
}

export function coachingServiceSchema(lang: Lang, c: CoachingContent) {
  const url = `${SITE_URL}/${lang}/coaching-mentorat/`;
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name: c.hero.title,
    serviceType: c.services.items.map((item) => item.title),
    description: c.metaDescription,
    url,
    inLanguage: lang,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: {
      "@type": "Country",
      name: "Algérie",
    },
  };
}
