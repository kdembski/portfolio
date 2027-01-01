"use client";

import { usePathname } from "next/navigation";
import { getLocale, type Locale } from "@/shared/i18n/locale";

/** For client components; server components get the locale as a prop. */
export function useLocale(): Locale {
  return getLocale(usePathname());
}
