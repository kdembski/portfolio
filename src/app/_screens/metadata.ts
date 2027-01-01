import type { Metadata } from "next";
import { getProject } from "@/features/projects/data";
import { getLocalePath, type Locale } from "@/shared/i18n/locale";

const descriptions = {
  en: "Software Engineer from Wrocław building web applications in TypeScript.",
  pl: "Software Engineer z Wrocławia, tworzy aplikacje webowe w TypeScripcie.",
};

// The home page has no title of its own and uses the default of the root layout.
const titles = {
  "/": { en: {}, pl: {} },
  "/about": { en: { title: "About" }, pl: { title: "O mnie" } },
  "/contact": { en: { title: "Contact" }, pl: { title: "Kontakt" } },
  "/projects": { en: { title: "Projects" }, pl: { title: "Projekty" } },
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

export function getPageMetadata(locale: Locale, path: keyof typeof titles): Metadata {
  return { ...titles[path][locale], alternates: getAlternates(locale, path) };
}

export function getProjectMetadata(locale: Locale, slug: string): Metadata {
  const { title, summary } = getProject(slug);

  return {
    title: title[locale],
    description: summary[locale],
    alternates: getAlternates(locale, `/projects/${slug}`),
  };
}
