import type { Contact } from "@/features/contact/data";

export default function ContactLink({ contact }: { contact: Contact }) {
  const { href, label, icon: Icon } = contact;

  return (
    <a href={href} className="inline-flex items-center gap-2 underline">
      <Icon size={16} aria-hidden />
      {label}
    </a>
  );
}
