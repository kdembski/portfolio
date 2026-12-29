"use client";

import { usePathname } from "next/navigation";
import { contacts } from "@/features/contact/data";

/** Contact links under every page except /contact, which lists them itself. */
export default function Footer() {
  if (usePathname() === "/contact") return null;

  return (
    <footer className="mx-auto w-full max-w-3xl border-t border-border px-6 py-10">
      <h2 className="text-xl font-semibold">Contact</h2>
      <div className="mt-3 flex flex-wrap gap-4 text-sm">
        {contacts.map(({ href, label, value, icon: Icon }) => (
          <a key={href} href={href} className="inline-flex items-center gap-2 underline">
            <Icon size={16} aria-hidden />
            {label === "Email" ? value : label}
          </a>
        ))}
      </div>
    </footer>
  );
}
