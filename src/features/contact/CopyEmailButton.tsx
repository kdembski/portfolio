"use client";

import { useState } from "react";
import { EMAIL } from "@/features/contact/data";

const COPIED_LABEL_MS = 2000;

export default function CopyEmailButton() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), COPIED_LABEL_MS);
  };

  return (
    <button type="button" onClick={copy} className="cursor-pointer text-sm text-muted-foreground underline">
      <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
    </button>
  );
}
