"use client";

import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";
import mascot from "@/features/layout/mascot.svg";
import sign from "@/features/layout/sign.svg";

const SIGN_SCROLL_PX = 300;

/** Screen pixels per sprite pixel; all movement stays on this grid. */
const SPRITE_PX = 3;

/** Poses in mascot.svg, left to right; faceY is how far the face sits from its idle row. */
const IDLE = { column: 0, faceY: 0 };
const SQUASH = { column: 1, faceY: 2 };
const STRETCH = { column: 2, faceY: -2 };

/** Columns of sign.svg: the sign opening out of the hand like an umbrella. */
const SIGN = { shortPost: 0, post: 1, folded: 2, halfOpen: 3, open: 4 };

interface Frame {
  pose: typeof IDLE;
  /** Arm length in sprite pixels, measured from inside the body; the first 9 stay hidden behind it. */
  arm: number;
  /** Column of sign.svg. No sign: the hand is empty. */
  sign?: number;
  ms: number;
}

/** The body crouches and springs up while the arm reaches out and the sign opens; played backwards to put it away. */
const FRAMES: Frame[] = [
  { pose: IDLE, arm: 0, ms: 20 },
  { pose: SQUASH, arm: 11, ms: 65 },
  { pose: SQUASH, arm: 14, sign: SIGN.shortPost, ms: 45 },
  { pose: SQUASH, arm: 14, sign: SIGN.post, ms: 45 },
  { pose: STRETCH, arm: 14, sign: SIGN.folded, ms: 45 },
  { pose: STRETCH, arm: 14, sign: SIGN.halfOpen, ms: 45 },
  { pose: IDLE, arm: 14, sign: SIGN.open, ms: 35 },
];

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

function prefersReducedMotion() {
  return matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "instant" : "smooth" });
}

/** Steps one frame at a time towards the shown or put away end, also when interrupted midway. */
function useSignFrame(shown: boolean): Frame {
  const [index, setIndex] = useState(0);
  const target = shown ? FRAMES.length - 1 : 0;

  useEffect(() => {
    if (index === target) return;

    const next = prefersReducedMotion() ? target : index + Math.sign(target - index);
    const timer = setTimeout(() => setIndex(next), FRAMES[index].ms);

    return () => clearTimeout(timer);
  }, [index, target]);

  return FRAMES[index];
}

export default function Mascot() {
  const scrolled = useSyncExternalStore(subscribeToScroll, () => window.scrollY > SIGN_SCROLL_PX, () => false);
  const { pose, arm, sign: signColumn } = useSignFrame(scrolled);

  return (
    // -bottom-0.75 skips the sprite's empty bottom row (3px at 72px), so the feet touch the screen edge.
    // left: 100px off the content (half of max-w-3xl) with the sign out, on narrow screens 4px off the screen edge.
    <div className="pointer-events-none fixed -bottom-0.75 left-[min(50%+514px,100%-76px)] z-50 size-18">
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        className={`pointer-events-auto absolute -top-3 -left-7.5 h-18.75 w-12 cursor-pointer overflow-hidden hover:brightness-110 ${signColumn === undefined ? "invisible" : ""}`}
      >
        <Image
          src={sign}
          alt=""
          width={240}
          height={75}
          loading="eager"
          draggable={false}
          className="max-w-none"
          style={{ translate: `${(signColumn ?? SIGN.shortPost) * -16 * SPRITE_PX}px` }}
        />
      </button>
      {/* Arm: over the post, behind the body. */}
      <div className="absolute top-12 right-9.75 h-1.5 bg-primary" style={{ width: arm * SPRITE_PX }} />
      <div className="relative size-18 overflow-hidden">
        <Image
          src={mascot}
          alt=""
          width={216}
          height={72}
          loading="eager"
          draggable={false}
          className="max-w-none"
          style={{ translate: `${pose.column * -24 * SPRITE_PX}px` }}
        />
      </div>
      {/* Eyelids over the eye pixels (cols 6-7 and 16-17, rows 12-13 of the 24px sprite). */}
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        shapeRendering="crispEdges"
        className="absolute inset-0 size-full"
        style={{ translate: `0 ${pose.faceY * SPRITE_PX}px` }}
      >
        <g className="fill-primary motion-safe:animate-blink" style={{ transformBox: "fill-box", transformOrigin: "top" }}>
          <rect x="6" y="12" width="2" height="2" />
          <rect x="16" y="12" width="2" height="2" />
        </g>
      </svg>
    </div>
  );
}
