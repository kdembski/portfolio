"use client";

import { usePathname } from "next/navigation";
import { getLocale, getTranslatedPath } from "@/shared/i18n/locale";
import Link from "@/shared/Link";

// Each label is in the language it leads to.
const targets = {
  en: { locale: "pl", code: "PL", label: "PL - wersja polska" },
  pl: { locale: "en", code: "EN", label: "EN - English version" },
} as const;

/**
 * Link to the same page in the other language;
 * a click replaces the history entry and saves the choice for locale-script.ts.
 */
export default function LanguageSwitch() {
  const pathname = usePathname();
  const { locale, code, label } = targets[getLocale(pathname)];

  return (
    <Link
      variant="plain"
      size="sm"
      href={getTranslatedPath(locale, pathname)}
      replace
      hrefLang={locale}
      lang={locale}
      aria-label={label}
      onClick={() => {
        localStorage.locale = locale;
      }}
    >
      {code}
    </Link>
  );
}
