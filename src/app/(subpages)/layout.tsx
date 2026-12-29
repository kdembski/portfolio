import Link from "next/link";
import { LuContact, LuFolderOpen, LuHouse } from "react-icons/lu";
import ThemeToggle from "@/features/layout/ThemeToggle";

const nav = [
  ["/", "Home", LuHouse],
  ["/projects", "Projects", LuFolderOpen],
  ["/about", "About", LuContact],
] as const;

export default function SubpagesLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <header className="mx-auto flex w-full max-w-3xl items-center justify-between px-6 py-6">
        <Link href="/" className="font-semibold">Karol Dembski</Link>
        <nav className="flex gap-4 text-sm">
          {nav.map(([href, label, Icon]) => (
            <Link key={href} href={href} className="inline-flex items-center gap-2 hover:underline">
              <Icon size={16} aria-hidden />
              {label}
            </Link>
          ))}
          <ThemeToggle />
        </nav>
      </header>
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-8">{children}</main>
    </>
  );
}
