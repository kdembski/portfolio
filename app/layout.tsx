import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { LuContact, LuFolderOpen, LuHouse, LuMail } from "react-icons/lu";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import Mascot from "./components/Mascot";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: "Karol Dembski — Software Engineer", template: "%s — Karol Dembski" },
  description: "Software Engineer from Wrocław building web applications in TypeScript.",
};

const nav = [
  ["/", "Home", LuHouse],
  ["/projects", "Projects", LuFolderOpen],
  ["/about", "About", LuContact],
] as const;

// Lucide set (lu) has no brand logos, so GitHub/LinkedIn come from Font Awesome (fa6).
const contact = [
  ["mailto:krldembski@gmail.com", "krldembski@gmail.com", LuMail],
  ["https://github.com/kdembski", "GitHub", FaGithub],
  ["https://www.linkedin.com/in/karol-dembski", "LinkedIn", FaLinkedin],
] as const;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <Mascot />
        <header className="mx-auto flex w-full max-w-3xl items-center justify-between px-6 py-6">
          <Link href="/" className="font-semibold">Karol Dembski</Link>
          <nav className="flex gap-5 text-sm">
            {nav.map(([href, label, Icon]) => (
              <Link key={href} href={href} className="inline-flex items-center gap-1.5 hover:underline">
                <Icon size={16} aria-hidden />
                {label}
              </Link>
            ))}
          </nav>
        </header>
        <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-8">{children}</main>
        <footer id="contact" className="mx-auto w-full max-w-3xl border-t border-zinc-200 px-6 py-10 dark:border-zinc-800">
          <h2 className="text-xl font-semibold">Contact</h2>
          <div className="mt-3 flex flex-wrap gap-5 text-sm">
            {contact.map(([href, label, Icon]) => (
              <a key={href} href={href} className="inline-flex items-center gap-1.5 underline">
                <Icon size={16} aria-hidden />
                {label}
              </a>
            ))}
          </div>
        </footer>
      </body>
    </html>
  );
}
