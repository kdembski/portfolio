import type { Metadata } from "next";
import { getProject } from "@/features/projects/data";
import { getLocalePath, type Locale } from "@/shared/i18n/locale";

const descriptions = {
  en: "Software Engineer from Wrocław building web applications in TypeScript.",
  pl: "Software Engineer z Wrocławia, tworzy aplikacje webowe w TypeScripcie.",
};

// The home page has no title and description of its own and uses the defaults of the root layout.
const pages = {
  "/": { en: {}, pl: {} },
  "/about": {
    en: {
      title: "About",
      description: "Experience, skills and recommendations of Karol Dembski, a Software Engineer working with TypeScript, Vue and React.",
    },
    pl: {
      title: "O mnie",
      description: "Doświadczenie, umiejętności i rekomendacje: Karol Dembski, Software Engineer pracujący z TypeScriptem, Vue i Reactem.",
    },
  },
  "/contact": {
    en: {
      title: "Contact",
      description: "Contact Karol Dembski about Frontend, Fullstack or Design System Engineer roles, in Wrocław, hybrid or remote.",
    },
    pl: {
      title: "Kontakt",
      description: "Kontakt w sprawie pracy na stanowisku Frontend, Fullstack lub Design System Engineer, we Wrocławiu, hybrydowo lub zdalnie.",
    },
  },
  "/projects": {
    en: {
      title: "Projects",
      description: "Projects by Karol Dembski: a company-wide design system, an AI price monitor and Magento online stores.",
    },
    pl: {
      title: "Projekty",
      description: "Projekty Karola Dembskiego: firmowy design system, monitor cen z AI i sklepy internetowe na Magento.",
    },
  },
};

export function getRootMetadata(locale: Locale): Metadata {
  return {
    // Set by the Pages workflow; canonical and hreflang links have to be absolute.
    metadataBase: new URL(process.env.SITE_URL ?? "http://localhost:3000"),
    title: { default: "Karol Dembski - Software Engineer", template: "%s - Karol Dembski" },
    description: descriptions[locale],
  };
}

function getAlternates(locale: Locale, path: string): Metadata["alternates"] {
  return {
    canonical: getLocalePath(locale, path),
    languages: { en: path, pl: getLocalePath("pl", path), "x-default": path },
  };
}

export function getPageMetadata(locale: Locale, path: keyof typeof pages): Metadata {
  return { ...pages[path][locale], alternates: getAlternates(locale, path) };
}

export function getProjectMetadata(locale: Locale, slug: string): Metadata {
  const { title, summary } = getProject(slug);

  return {
    title: title[locale],
    description: summary[locale],
    alternates: getAlternates(locale, `/projects/${slug}`),
  };
}
