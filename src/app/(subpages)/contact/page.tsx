import type { Metadata } from "next";
import { contacts } from "@/features/contact/data";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <>
      <h1 className="text-3xl font-semibold">Contact</h1>
      <p className="mt-6 text-base">
        I&apos;m open to work in Wrocław or remotely. Email is the best way to reach me.
      </p>
      <ul className="mt-8 grid gap-4">
        {contacts.map(({ href, label, value, icon: Icon }) => (
          <li key={href}>
            <a
              href={href}
              className="flex items-center gap-4 border border-border p-6 hover:bg-accent hover:text-accent-foreground"
            >
              <Icon size={24} aria-hidden className="shrink-0" />
              <span className="min-w-0">
                <span className="block font-semibold">{label}</span>
                <span className="block break-words text-muted-foreground">{value}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
