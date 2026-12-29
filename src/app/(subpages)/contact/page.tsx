import type { Metadata } from "next";
import Availability from "@/shared/Availability";
import CopyEmailButton from "@/features/contact/CopyEmailButton";
import { contacts, EMAIL } from "@/features/contact/data";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <section>
      <h1>Contact</h1>
      <Availability />
      <p>
        I&apos;m looking for a Frontend, Fullstack or Design System Engineer role, preferably on a B2B contract.
      </p>
      <ul className="flex flex-col gap-3">
        {contacts.map(({ href, label, icon: Icon }) => (
          <li key={href} className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <a href={href} className="inline-flex items-center gap-2 underline">
              <Icon size={16} aria-hidden />
              {label}
            </a>
            {label === EMAIL && <CopyEmailButton />}
          </li>
        ))}
      </ul>
    </section>
  );
}
