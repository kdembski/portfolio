import type { Metadata } from "next";
import Availability from "@/shared/Availability";
import CopyEmailButton from "@/features/contact/CopyEmailButton";
import { contacts, EMAIL } from "@/features/contact/data";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <>
      <h1 className="text-3xl font-semibold">Contact</h1>
      <p className="mt-6 text-base">The easiest way to reach me is by phone.</p>
      <Availability />
      <ul className="mt-6 space-y-3">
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
    </>
  );
}
