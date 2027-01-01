import type { Metadata } from "next";
import RootDocument from "@/app/_screens/RootDocument";

export const metadata: Metadata = { title: "404: This page could not be found." };

export default function GlobalNotFound() {
  return (
    <RootDocument locale="en">
      <main className="flex flex-1 flex-col items-center justify-center gap-4 px-3 py-16">
        <h1 className="text-3xl font-semibold">404</h1>
        <p>This page could not be found.</p>
      </main>
    </RootDocument>
  );
}
