import type { ReactNode } from "react";
import { LuArrowRight } from "react-icons/lu";
import Link from "@/shared/Link";

interface HomeSectionProps {
  title: string;
  href: string;
  linkLabel: string;
  children: ReactNode;
}

export default function HomeSection({ title, href, linkLabel, children }: HomeSectionProps) {
  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-sm">
        <h2 className="font-mono text-muted-foreground">{title}</h2>
        <Link href={href}>
          {linkLabel} <LuArrowRight size={16} aria-hidden />
        </Link>
      </div>
      {children}
    </section>
  );
}
