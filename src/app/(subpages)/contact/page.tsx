import type { Metadata } from "next";
import { contacts } from "@/features/contact/data";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <>
      <h1 className="text-3xl font-semibold">Contact</h1>
      <p className="mt-6 text-base">The easiest way to reach me is by email.</p>
      <ul className="mt-6 space-y-3">
        {contacts.map(({ href, label, icon: Icon }) => (
          <li key={href}>
            <a href={href} className="inline-flex items-center gap-2 underline">
              <Icon size={16} aria-hidden />
              {label}
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
