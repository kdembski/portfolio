import Availability from "@/shared/Availability";
import ContactLink from "@/features/contact/ContactLink";
import CopyEmailButton from "@/features/contact/CopyEmailButton";
import { contacts, EMAIL } from "@/features/contact/data";
import type { Locale } from "@/shared/i18n/locale";

const labels = {
  en: {
    title: "Contact",
    role: "I'm looking for a Frontend, Fullstack or Design System Engineer role, preferably as a contractor (B2B). I can start immediately.",
  },
  pl: {
    title: "Kontakt",
    role: "Szukam pracy na stanowisku Frontend, Fullstack lub Design System Engineer, najchętniej na kontrakcie B2B. Mogę zacząć od zaraz.",
  },
};

export default function Contact({ locale }: { locale: Locale }) {
  const { title, role } = labels[locale];

  return (
    <section>
      <h1>{title}</h1>
      <Availability locale={locale} />
      <p>{role}</p>
      <ul className="flex flex-col gap-3">
        {contacts.map((contact) => (
          <li key={contact.href} className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <ContactLink contact={contact} />
            {contact.label === EMAIL && <CopyEmailButton />}
          </li>
        ))}
      </ul>
    </section>
  );
}
