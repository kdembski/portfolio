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

/** Columns of sign.svg: the sign tilted around the hand, as if the board lagged behind the pull. */
const TILT = { left2: 0, left1: 1, none: 2, right1: 3, right2: 4 };

/** Size of one sign.svg column in sprite pixels; the upright sign starts at SIGN_INSET in it. */
const SIGN_CELL = 28;
const SIGN_INSET = { x: 8, y: 4 };

interface Frame {
  pose: typeof IDLE;
  /** Offset from the held position, in sprite pixels. No sign: it is put away. */
  sign?: { x: number; y: number; tilt: number };
  ms: number;
}

/** Pulling the sign out; played backwards to put it away. */
const FRAMES: Frame[] = [
  { pose: IDLE, ms: 50 },
  { pose: SQUASH, ms: 120 },
  { pose: STRETCH, sign: { x: -11, y: 7, tilt: TILT.left1 }, ms: 50 },
  { pose: STRETCH, sign: { x: -7, y: 3, tilt: TILT.left2 }, ms: 50 },
  { pose: STRETCH, sign: { x: -3, y: 0, tilt: TILT.left2 }, ms: 60 },
  { pose: STRETCH, sign: { x: 0, y: -2, tilt: TILT.left1 }, ms: 50 },
  { pose: STRETCH, sign: { x: 0, y: -1, tilt: TILT.right1 }, ms: 50 },
  { pose: SQUASH, sign: { x: 0, y: 1, tilt: TILT.right2 }, ms: 110 },
  { pose: SQUASH, sign: { x: 0, y: 1, tilt: TILT.right1 }, ms: 60 },
  { pose: IDLE, sign: { x: 0, y: 0, tilt: TILT.left1 }, ms: 110 },
  { pose: IDLE, sign: { x: 0, y: 0, tilt: TILT.none }, ms: 50 },
];

/** Arm length with the sign held, in sprite pixels. */
const ARM_LENGTH = 14;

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
  const { pose, sign: signOffset } = useSignFrame(scrolled);

  return (
    // Sprite's bottom row of 24 is empty: -bottom-0.75 (3px at 72px) puts the feet on the screen edge.
    <div className="pointer-events-none fixed -bottom-0.75 right-16 z-50 hidden size-18 md:block">
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        className={`pointer-events-auto absolute top-0 left-15 h-18 w-9 cursor-pointer hover:brightness-110 ${signOffset ? "" : "invisible"}`}
        style={signOffset && { translate: `${signOffset.x * SPRITE_PX}px ${signOffset.y * SPRITE_PX}px` }}
      >
        <div
          className="absolute overflow-hidden"
          style={{
            left: -SIGN_INSET.x * SPRITE_PX,
            top: -SIGN_INSET.y * SPRITE_PX,
            width: SIGN_CELL * SPRITE_PX,
            height: SIGN_CELL * SPRITE_PX,
          }}
        >
          <Image
            src={sign}
            alt=""
            width={420}
            height={84}
            loading="eager"
            draggable={false}
            className="max-w-none"
            style={{ translate: `${(signOffset?.tilt ?? TILT.none) * -SIGN_CELL * SPRITE_PX}px` }}
          />
        </div>
      </button>
      {/* Arm: starts inside the body and always ends at the post. */}
      {signOffset && (
        <div
          className="absolute top-12 left-9.75 h-1.5 bg-primary"
          style={{ width: (ARM_LENGTH + signOffset.x) * SPRITE_PX }}
        />
      )}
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
