"use client";

import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";
import mascot from "@/features/layout/mascot.svg";
import sign from "@/features/layout/sign.svg";

const SIGN_SCROLL_PX = 300;

/** Screen pixels per sprite pixel; all movement stays on this grid. */
const SPRITE_PX = 3;

/** Body of every pose, drawn inline so it follows the primary color; mascot.svg holds only the faces. */
const BODY_PATH =
  "M5 7h10v1h-10zM4 8h12v1h-12zM3 9h14v1h-14zM3 10h14v1h-14zM2 11h16v1h-16zM2 12h16v1h-16zM2 13h16v1h-16zM2 14h16v1h-16zM3 15h14v1h-14zM3 16h14v1h-14zM4 17h3v2h-3zM13 17h3v2h-3zM24 9h12v1h-12zM23 10h14v1h-14zM22 11h16v1h-16zM21 12h18v1h-18zM21 13h18v1h-18zM21 14h18v1h-18zM22 15h16v1h-16zM23 16h14v1h-14zM24 17h3v2h-3zM33 17h3v2h-3zM46 5h8v1h-8zM45 6h10v1h-10zM44 7h12v1h-12zM43 8h14v1h-14zM43 9h14v1h-14zM43 10h14v1h-14zM43 11h14v1h-14zM43 12h14v1h-14zM43 13h14v1h-14zM43 14h14v1h-14zM43 15h14v1h-14zM44 16h12v1h-12zM44 17h3v2h-3zM53 17h3v2h-3z";

/** Poses in mascot.svg and BODY_PATH, left to right; faceY is how far the face sits from its idle row. */
const IDLE = { column: 0, faceY: 0 };
const SQUASH = { column: 1, faceY: 2 };
const STRETCH = { column: 2, faceY: -2 };

/** Columns of sign.svg: the sign opening like an umbrella, then the steps that trail behind the hand on its way back. */
const SIGN = { shortPost: 0, post: 1, folded: 2, halfOpen: 3, open: 4, leaningFolded: 5, leaningPost: 6 };

/** Arm length with the hand fully out, in sprite pixels. */
const ARM_LENGTH = 14;

interface Frame {
  pose: typeof IDLE;
  /** Arm length in sprite pixels, measured from inside the body; the first 9 stay hidden behind it. */
  arm: number;
  /** Column of sign.svg. No sign: the hand is empty. */
  sign?: number;
  ms: number;
}

/** The body crouches and springs up while the arm reaches out and the sign opens: slow start, fast middle, short hold. */
const OPENING_FRAMES: Frame[] = [
  { pose: IDLE, arm: 0, ms: 20 },
  { pose: SQUASH, arm: 11, ms: 90 },
  { pose: SQUASH, arm: ARM_LENGTH, sign: SIGN.shortPost, ms: 45 },
  { pose: SQUASH, arm: ARM_LENGTH, sign: SIGN.post, ms: 25 },
  { pose: STRETCH, arm: ARM_LENGTH, sign: SIGN.folded, ms: 25 },
  { pose: STRETCH, arm: ARM_LENGTH, sign: SIGN.halfOpen, ms: 55 },
  { pose: IDLE, arm: ARM_LENGTH, sign: SIGN.open, ms: 35 },
];

/** Played from last to first, one per opening frame: the hand swings out a little, then snaps back faster and faster. */
const CLOSING_FRAMES: Frame[] = [
  { pose: IDLE, arm: 0, ms: 20 },
  { pose: SQUASH, arm: 0, ms: 50 },
  { pose: SQUASH, arm: 0, ms: 40 },
  { pose: SQUASH, arm: 11, sign: SIGN.leaningPost, ms: 30 },
  { pose: STRETCH, arm: ARM_LENGTH, sign: SIGN.leaningFolded, ms: 35 },
  { pose: STRETCH, arm: ARM_LENGTH + 1, sign: SIGN.halfOpen, ms: 70 },
  { pose: IDLE, arm: ARM_LENGTH, sign: SIGN.open, ms: 35 },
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
  const frames = shown ? OPENING_FRAMES : CLOSING_FRAMES;
  const target = shown ? frames.length - 1 : 0;

  useEffect(() => {
    if (index === target) return;

    const next = prefersReducedMotion() ? target : index + Math.sign(target - index);
    const timer = setTimeout(() => setIndex(next), frames[index].ms);

    return () => clearTimeout(timer);
  }, [index, target, frames]);

  return frames[index];
}

export default function Mascot() {
  const scrolled = useSyncExternalStore(subscribeToScroll, () => window.scrollY > SIGN_SCROLL_PX, () => false);
  const { pose, arm, sign: signColumn } = useSignFrame(scrolled);

  return (
    // -bottom-0.75 skips the sprite's empty bottom row (3px at 60px), so the feet touch the screen edge.
    // left: 100px off the content (half of max-w-3xl) with the sign out, on narrow screens 4px off the screen edge.
    <div className="pointer-events-none fixed -bottom-0.75 left-[min(50%+508px,100%-64px)] z-50 size-15">
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        className={`pointer-events-auto absolute bottom-0 -left-6 h-18 w-9 cursor-pointer overflow-hidden ${signColumn === undefined ? "invisible" : ""}`}
        style={{ translate: `${(ARM_LENGTH - arm) * SPRITE_PX}px` }}
      >
        <Image
          src={sign}
          alt=""
          width={252}
          height={72}
          loading="eager"
          draggable={false}
          className="max-w-none dark:brightness-125"
          style={{ translate: `${(signColumn ?? SIGN.shortPost) * -12 * SPRITE_PX}px` }}
        />
      </button>
      {/* Arm: over the post, behind the body. */}
      <div className="absolute top-9.75 right-6.75 h-1.5 bg-primary" style={{ width: arm * SPRITE_PX }} />
      <div className="relative size-15 overflow-hidden">
        <div className="relative h-15 w-45" style={{ translate: `${pose.column * -20 * SPRITE_PX}px` }}>
          <svg aria-hidden viewBox="0 0 60 20" shapeRendering="crispEdges" className="absolute inset-0 size-full fill-primary">
            <path d={BODY_PATH} />
          </svg>
          <Image src={mascot} alt="" width={180} height={60} loading="eager" draggable={false} className="relative max-w-none" />
        </div>
      </div>
      {/* Eyelids over the eye pixels (cols 5-6 and 13-14, rows 10-11 of the 20px sprite). */}
      <svg
        aria-hidden
        viewBox="0 0 20 20"
        shapeRendering="crispEdges"
        className="absolute inset-0 size-full"
        style={{ translate: `0 ${pose.faceY * SPRITE_PX}px` }}
      >
        <g className="fill-primary motion-safe:animate-blink" style={{ transformBox: "fill-box", transformOrigin: "top" }}>
          <rect x="5" y="10" width="2" height="2" />
          <rect x="13" y="10" width="2" height="2" />
        </g>
      </svg>
    </div>
  );
}
