import type { Contact } from "@/features/contact/data";
import Link from "@/shared/Link";

export default function ContactLink({ contact }: { contact: Contact }) {
  const { href, label, icon: Icon } = contact;

  return (
    <Link href={href}>
      <Icon size={16} aria-hidden />
      {label}
    </Link>
  );
}
