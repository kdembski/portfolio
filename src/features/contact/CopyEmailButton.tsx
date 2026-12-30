"use client";

import { useState } from "react";
import { LuCheck, LuCopy } from "react-icons/lu";
import { EMAIL } from "@/features/contact/data";

const COPIED_ICON_MS = 2000;

export default function CopyEmailButton() {
  const [copied, setCopied] = useState(false);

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
        aria-label="Copy email"
        title="Copy email"
        className="cursor-pointer text-muted-foreground hover:opacity-70"
      >
        <Icon size={16} aria-hidden />
      </button>
      <span role="status" className="sr-only">{copied && "Copied"}</span>
    </>
  );
}
