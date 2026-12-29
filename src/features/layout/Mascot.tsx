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

/** Columns of sign.svg: the sign opening like an umbrella, then the steps that trail behind the hand on its way back. */
const SIGN = { shortPost: 0, folded: 1, halfOpen: 2, open: 3, leaningFolded: 4, leaningPost: 5 };

/** Arm length with the hand fully out, in sprite pixels. */
const ARM_LENGTH = 14;

interface Frame {
  pose: typeof IDLE;
  /** Arm length in sprite pixels, measured from inside the body; the first 9 stay hidden behind it. */
  arm: number;
  /** Column of sign.svg. No sign: the hand is empty. */
  sign?: number;
  /** How far the sign is above its held position, in sprite pixels. */
  lift?: number;
  ms: number;
}

/** A still crouch, then the arm and the sign shoot out one pixel too far and settle back. */
const OPENING_FRAMES: Frame[] = [
  { pose: IDLE, arm: 0, ms: 20 },
  { pose: SQUASH, arm: 0, ms: 80 },
  { pose: SQUASH, arm: ARM_LENGTH, sign: SIGN.shortPost, ms: 30 },
  { pose: STRETCH, arm: ARM_LENGTH + 1, sign: SIGN.folded, ms: 30 },
  { pose: STRETCH, arm: ARM_LENGTH + 1, sign: SIGN.halfOpen, lift: 1, ms: 35 },
  { pose: STRETCH, arm: ARM_LENGTH + 1, sign: SIGN.open, lift: 1, ms: 60 },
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
  const { pose, arm, sign: signColumn, lift = 0 } = useSignFrame(scrolled);

  return (
    // -bottom-0.75 skips the sprite's empty bottom row (3px at 72px), so the feet touch the screen edge.
    // left: 100px off the content (half of max-w-3xl) with the sign out, on narrow screens 4px off the screen edge.
    <div className="pointer-events-none fixed -bottom-0.75 left-[min(50%+508px,100%-76px)] z-50 size-18">
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        className={`pointer-events-auto absolute top-0 -left-6 h-18 w-9 cursor-pointer overflow-hidden hover:brightness-110 ${signColumn === undefined ? "invisible" : ""}`}
        style={{ translate: `${(ARM_LENGTH - arm) * SPRITE_PX}px ${-lift * SPRITE_PX}px` }}
      >
        <Image
          src={sign}
          alt=""
          width={216}
          height={72}
          loading="eager"
          draggable={false}
          className="max-w-none"
          style={{ translate: `${(signColumn ?? SIGN.shortPost) * -12 * SPRITE_PX}px` }}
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
