import type { ReactNode } from "react";
import { LuContact, LuFolderOpen, LuMail } from "react-icons/lu";
import LanguageSwitch from "@/features/layout/LanguageSwitch";
import MobileMenu from "@/features/layout/MobileMenu";
import ThemeToggle from "@/features/layout/ThemeToggle";
import Link from "@/shared/Link";
import { getLocalePath, type Locale } from "@/shared/i18n/locale";

const nav = [
  ["/projects", { en: "Projects", pl: "Projekty" }, LuFolderOpen],
  ["/about", { en: "About", pl: "O mnie" }, LuContact],
  ["/contact", { en: "Contact", pl: "Kontakt" }, LuMail],
] as const;

export default function SubpagesLayout({ locale, children }: { locale: Locale; children: ReactNode }) {
  const links = nav.map(([href, label, Icon]) => (
    <Link key={href} variant="plain" href={getLocalePath(locale, href)}>
      <Icon size={16} aria-hidden />
      {label[locale]}
    </Link>
  ));

  return (
    <>
      <header className="mx-auto flex w-full max-w-3xl items-center justify-between gap-6 px-3 sm:px-6 py-4 sm:py-6">
        <Link variant="plain" href={getLocalePath(locale, "/")}>
          <span className="font-semibold">Karol Dembski</span>
        </Link>
        <div className="flex items-center gap-4 text-sm">
          <nav className="hidden gap-4 sm:flex">{links}</nav>
          <span aria-hidden className="hidden h-4 w-px bg-border-strong sm:block" />
          <LanguageSwitch />
          <ThemeToggle />
          <MobileMenu>{links}</MobileMenu>
        </div>
      </header>
      {/* Each direct child of main is one section; headings and spacing are styled here. */}
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-10 px-3 sm:px-6 py-4 sm:py-8 *:flex *:flex-col *:gap-4 [&_h1]:text-3xl [&_h1]:font-semibold [&_h2]:text-xl [&_h2]:font-semibold">
        {children}
      </main>
    </>
  );
}
