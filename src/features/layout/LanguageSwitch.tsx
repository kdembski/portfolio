"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getLocale, getTranslatedPath } from "@/shared/i18n/locale";

// Each label is in the language it leads to.
const targets = {
  en: { locale: "pl", code: "PL", label: "PL - wersja polska" },
  pl: { locale: "en", code: "EN", label: "EN - English version" },
} as const;

/** Link to the same page in the other language; a click saves the choice for the script from locale-script.ts. */
export default function LanguageSwitch() {
  const pathname = usePathname();
  const { locale, code, label } = targets[getLocale(pathname)];

  return (
    <Link
      href={getTranslatedPath(locale, pathname)}
      hrefLang={locale}
      lang={locale}
      aria-label={label}
      onClick={() => {
        localStorage.locale = locale;
      }}
      className="text-sm font-medium hover:underline"
    >
      {code}
    </Link>
  );
}
