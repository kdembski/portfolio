import type { ReactNode } from "react";
import LanguageSwitch from "@/features/layout/LanguageSwitch";
import MobileMenu from "@/features/layout/MobileMenu";
import ThemeToggle from "@/features/layout/ThemeToggle";
import Link from "@/shared/Link";
import { getLocalePath, type Locale } from "@/shared/i18n/locale";

interface HeaderProps {
  locale: Locale;
  /** Page navigation; without it the header has only the language and theme switches. */
  links?: ReactNode;
}

export default function Header({ locale, links }: HeaderProps) {
  return (
    <header className="mx-auto flex h-15 w-full max-w-3xl items-center gap-6 px-3 sm:h-19 sm:px-6">
      {links && (
        <Link variant="plain" href={getLocalePath(locale, "/")}>
          <span className="font-semibold">Karol Dembski</span>
        </Link>
      )}
      <div className="ml-auto flex items-center gap-4 text-sm">
        {links && (
          <>
            <nav className="hidden gap-4 sm:flex">{links}</nav>
            <span aria-hidden className="hidden h-4 w-px bg-border-strong sm:block" />
          </>
        )}
        <LanguageSwitch />
        <ThemeToggle />
        {links && <MobileMenu>{links}</MobileMenu>}
      </div>
    </header>
  );
}
