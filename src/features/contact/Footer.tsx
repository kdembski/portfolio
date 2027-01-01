"use client";

import { usePathname } from "next/navigation";
import { contacts } from "@/features/contact/data";
import { getTranslatedPath } from "@/shared/i18n/locale";

/** Contact links under every page except the contact page, which lists them itself. */
export default function Footer() {
  if (getTranslatedPath("en", usePathname()) === "/contact") return null;

  return (
    // Both pr-16 together leave room for the mascot and its sign on narrow screens.
    <footer className="mx-auto w-full max-w-3xl border-t border-border py-10 pr-16 pl-3 sm:pl-6">
      <div className="flex flex-wrap gap-4 pr-16 text-sm">
        {contacts.map(({ href, label, icon: Icon }) => (
          <a key={href} href={href} className="inline-flex items-center gap-2 underline">
            <Icon size={16} aria-hidden />
            {label}
          </a>
        ))}
      </div>
    </footer>
  );
}
