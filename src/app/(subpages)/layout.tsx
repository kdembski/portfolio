import Link from "next/link";
import { LuContact, LuFolderOpen, LuMail } from "react-icons/lu";
import ThemeToggle from "@/features/layout/ThemeToggle";

const nav = [
  ["/projects", "Projects", LuFolderOpen],
  ["/about", "About", LuContact],
  ["/contact", "Contact", LuMail],
] as const;

export default function SubpagesLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <header className="mx-auto flex w-full max-w-3xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-3 sm:px-6 py-6">
        <Link href="/" className="font-semibold">Karol Dembski</Link>
        <nav className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
          {nav.map(([href, label, Icon]) => (
            <Link key={href} href={href} className="inline-flex items-center gap-2 hover:underline">
              <Icon size={16} aria-hidden />
              {label}
            </Link>
          ))}
          <ThemeToggle />
        </nav>
      </header>
      {/* Each direct child of main is one section; headings and spacing are styled here. */}
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-10 px-3 sm:px-6 py-8 *:flex *:flex-col *:gap-4 [&_h1]:text-3xl [&_h1]:font-semibold [&_h2]:text-xl [&_h2]:font-semibold">
        {children}
      </main>
    </>
  );
}
