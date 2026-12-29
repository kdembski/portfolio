"use client";

import Image from "next/image";
import { useSyncExternalStore } from "react";
import mascot from "@/features/layout/mascot.svg";
import sign from "@/features/layout/sign.svg";

const SIGN_SCROLL_PX = 300;

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

function scrollToTop() {
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reducedMotion ? "instant" : "smooth" });
}

export default function Mascot() {
  const signShown = useSyncExternalStore(subscribeToScroll, () => window.scrollY > SIGN_SCROLL_PX, () => false);

  return (
    // Sprite's bottom row of 24 is empty: -bottom-0.75 (3px at 72px) puts the feet on the screen edge.
    <div className="pointer-events-none fixed -bottom-0.75 right-16 z-50 hidden size-18 md:block">
      {/* Put away, the board fits exactly behind the body (14 sprite pixels left, 10 down). */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        className={`pointer-events-auto absolute top-0 left-15 h-18 w-9 cursor-pointer transition-[translate,visibility] duration-500 ease-sign hover:brightness-110 motion-reduce:transition-none ${signShown ? "" : "invisible -translate-x-10.5 translate-y-7.5"}`}
      >
        <Image src={sign} alt="" width={36} height={72} loading="eager" draggable={false} />
      </button>
      {/* Arm: same timing as the sign and 14 sprite pixels long, so the hand stays on the post. */}
      <div
        className={`absolute top-12 left-9.75 h-1.5 w-10.5 origin-left bg-primary transition-[scale] duration-500 ease-sign motion-reduce:transition-none ${signShown ? "" : "scale-x-0"}`}
      />
      <Image src={mascot} alt="" width={72} height={72} loading="eager" draggable={false} className="relative" />
      {/* Eyelids over the eye pixels (cols 6-7 and 16-17, rows 12-13 of the 24px sprite). */}
      <svg aria-hidden viewBox="0 0 24 24" shapeRendering="crispEdges" className="absolute inset-0 size-full">
        <g className="fill-primary motion-safe:animate-blink" style={{ transformBox: "fill-box", transformOrigin: "top" }}>
          <rect x="6" y="12" width="2" height="2" />
          <rect x="16" y="12" width="2" height="2" />
        </g>
      </svg>
    </div>
  );
}
