const WIDE = "inset-y-0 left-1/2 w-0.75 -translate-x-1/2 bg-[repeating-linear-gradient(var(--portal-ring)_0_12px,transparent_12px_24px)]";
const NARROW = "max-sm:inset-x-0 max-sm:top-2/3 max-sm:bottom-auto max-sm:h-0.75 max-sm:w-auto max-sm:translate-x-0 max-sm:bg-[repeating-linear-gradient(to_right,var(--portal-ring)_0_12px,transparent_12px_24px)]";

/** A dashed line past which the mascot can be neither carried nor caught: down the middle of the window, in a narrow one across it at 2/3 of the height. */
export default function ThrowLine({ visible }: { visible: boolean }) {
  return (
    <div
      aria-hidden
      className={`portal pointer-events-none fixed z-40 ${WIDE} ${NARROW} transition-opacity duration-300 starting:opacity-0 ${visible ? "opacity-60" : "opacity-0"}`}
    />
  );
}
