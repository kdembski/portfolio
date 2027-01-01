export type Locale = "en" | "pl";

export type Localized<T = string> = Record<Locale, T>;

const PL_PREFIX = "/pl";

/** Locale of a path without the base path: Polish under /pl, English everywhere else. */
export function getLocale(pathname: string): Locale {
  return pathname === PL_PREFIX || pathname.startsWith(`${PL_PREFIX}/`) ? "pl" : "en";
}

/** Adds the locale prefix to an English path such as "/about". */
export function getLocalePath(locale: Locale, path: string): string {
  if (locale === "en") return path;

  return path === "/" ? PL_PREFIX : `${PL_PREFIX}${path}`;
}

/** The same page in the given locale, for a path in any locale. */
export function getTranslatedPath(locale: Locale, pathname: string): string {
  const path = getLocale(pathname) === "pl" ? pathname.slice(PL_PREFIX.length) || "/" : pathname;

  return getLocalePath(locale, path);
}
