import type { Locale } from "@/shared/i18n/locale";

const labels = { en: "Open to work · Wrocław / Hybrid / Remote", pl: "Open to work · Wrocław / hybrydowo / zdalnie" };

export default function Availability({ locale }: { locale: Locale }) {
  return (
    <p className="flex items-center gap-2 text-sm text-muted-foreground">
      <span className="size-2 rounded-full bg-green-500" aria-hidden />
      {labels[locale]}
    </p>
  );
}
