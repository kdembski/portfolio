import { SPRITE_PX } from "@/features/mascot/engine/poses";
import type { View } from "@/features/mascot/engine/types";
import { ARM_LENGTH, SIGN } from "@/features/mascot/sign/frames";
import { useNeonFlicker } from "@/features/mascot/sign/use-neon-flicker";
import signSprite from "@/features/mascot/sprites/sign.svg";
import { useLocale } from "@/shared/i18n/use-locale";
import { prefersReducedMotion } from "@/shared/reduced-motion";

const backToTop = { en: "Back to top", pl: "Wróć na górę" };

/** Rows of sign.svg that hold the open sign. The button is that tall, but ends one row above the screen edge when the post sinks below it. */
const SIGN_TOP_ROW = 2;
const SIGN_ROWS = 24;

const FRAME_GLOW = "drop-shadow-[0_0_5px_var(--sign-frame)]";

/** Groups of sign.svg, bottom to top: the board and the post cover the glow of the frame. Neon is lit only on the open sign. */
const SIGN_LAYERS = [
  { id: "frame-top", neon: true, lit: FRAME_GLOW, unlit: "brightness-40" },
  { id: "frame-right", neon: true, lit: FRAME_GLOW, unlit: "brightness-40" },
  { id: "frame-bottom", neon: true, lit: FRAME_GLOW, unlit: "brightness-40" },
  { id: "frame-left", neon: true, lit: FRAME_GLOW, unlit: "brightness-40" },
  { id: "board", neon: false, lit: "", unlit: "brightness-40" },
  { id: "arrow", neon: true, lit: "", unlit: "brightness-40" },
  { id: "post", neon: false, lit: "", unlit: "" },
];

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "instant" : "smooth" });
}

/** The sign in the mascot's hand or next to it: a button that leads back to the top of the page. */
export default function Sign({ sign, arm }: Pick<View, "sign" | "arm">) {
  const locale = useLocale();
  const drop = sign?.drop ?? 0;
  const lit = sign?.column === SIGN.open;
  const ref = useNeonFlicker<HTMLButtonElement>(lit);

  return (
    <button
      ref={ref}
      type="button"
      onClick={scrollToTop}
      aria-label={backToTop[locale]}
      className={`pointer-events-auto absolute -top-5.25 -left-6.75 w-10.5 cursor-pointer ${sign ? "" : "invisible"}`}
      style={{
        height: (SIGN_ROWS - Math.max(0, drop - 1)) * SPRITE_PX,
        translate: `${(ARM_LENGTH - (sign?.at ?? arm)) * SPRITE_PX}px ${drop * SPRITE_PX}px`,
      }}
    >
      {/* <use> instead of an image: the file's fills read the CSS variables of the page. */}
      {SIGN_LAYERS.map((layer) => (
        <span
          key={layer.id}
          aria-hidden
          data-neon={layer.neon || undefined}
          className={`absolute inset-x-0 top-0 h-18 overflow-hidden ${lit ? layer.lit : layer.unlit}`}
        >
          <svg width={336} height={87} viewBox="0 0 112 29" style={{ translate: `${(sign?.column ?? 0) * -14 * SPRITE_PX}px ${-SIGN_TOP_ROW * SPRITE_PX}px` }}>
            <use href={`${signSprite.src}#${layer.id}`} />
          </svg>
        </span>
      ))}
    </button>
  );
}
