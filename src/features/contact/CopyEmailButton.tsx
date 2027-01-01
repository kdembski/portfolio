"use client";

import { useState } from "react";
import { LuCheck, LuCopy } from "react-icons/lu";
import { EMAIL } from "@/features/contact/data";
import { useLocale } from "@/shared/i18n/use-locale";

const COPIED_ICON_MS = 2000;

const labels = {
  en: { copyEmail: "Copy email", copied: "Copied" },
  pl: { copyEmail: "Skopiuj e-mail", copied: "Skopiowano" },
};

export default function CopyEmailButton() {
  const [copied, setCopied] = useState(false);
  const label = labels[useLocale()];

  const copy = async () => {
    await navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), COPIED_ICON_MS);
  };

  const Icon = copied ? LuCheck : LuCopy;

  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label={label.copyEmail}
        title={label.copyEmail}
        className="cursor-pointer text-muted-foreground hover:opacity-70"
      >
        <Icon size={16} aria-hidden />
      </button>
      <span role="status" className="sr-only">{copied && label.copied}</span>
    </>
  );
}
