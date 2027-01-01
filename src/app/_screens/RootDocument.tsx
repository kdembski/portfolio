import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import Footer from "@/features/contact/Footer";
import { getLocaleScript } from "@/features/layout/locale-script";
import Mascot from "@/features/mascot/Mascot";
import type { Locale } from "@/shared/i18n/locale";
import "@/app/globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "latin-ext"],
});

// Runs in <head> before paint: saved choice, else system preference. Avoids a flash of the wrong theme.
const themeScript = `document.documentElement.classList.toggle("dark",localStorage.theme==="dark"||(!("theme" in localStorage)&&matchMedia("(prefers-color-scheme: dark)").matches))`;

export default function RootDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html
      lang={locale}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      // themeScript adds .dark before hydration.
      suppressHydrationWarning
    >
      <head>
        {locale === "en" && (
          <script dangerouslySetInnerHTML={{ __html: getLocaleScript(process.env.PAGES_BASE_PATH ?? "") }} />
        )}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col font-sans text-base">
        <Mascot />
        {children}
        <Footer />
      </body>
    </html>
  );
}
