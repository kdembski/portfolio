import type { Metadata } from "next";
import RootDocument from "@/app/_screens/RootDocument";
import Link from "@/shared/Link";

export const metadata: Metadata = { title: "404: This page could not be found." };

export default function GlobalNotFound() {
  return (
    <RootDocument locale="en">
      <main className="flex flex-1 flex-col items-center justify-center gap-4 px-3 py-16">
        <h1 className="text-3xl font-semibold">404</h1>
        <p>This page could not be found.</p>
        <Link href="/">Go to the home page</Link>
        <div lang="pl" className="flex flex-col items-center gap-4 pt-4">
          <p>Nie znaleziono tej strony.</p>
          <Link href="/pl" hrefLang="pl">Przejdź do strony głównej</Link>
        </div>
      </main>
    </RootDocument>
  );
}
