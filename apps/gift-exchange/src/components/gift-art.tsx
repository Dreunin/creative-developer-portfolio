import type { ComponentProps } from "react";
import { type GiftColor, giftColors } from "~/lib/gifts";

/** "Wrapped gift" from Microsoft's Fluent Emoji (MIT), with its four fills replaced by the chosen colours. */
export function GiftArt({ color, ...props }: ComponentProps<"svg"> & { color: GiftColor }) {
  const { box, lid, ribbon, knot } = giftColors[color];
  return (
    <svg viewBox="2 1.5 28 28.5" aria-hidden="true" {...props}>
      <path
        fill={box}
        d="M24.888 30H7.112A2.093 2.093 0 0 1 5 27.914V15l10.877-3.06L27 15v12.914C27 29.06 26.06 30 24.888 30"
      />
      <path
        fill={ribbon}
        d="M27 5.847c0-3.384-4.045-5.106-6.466-2.763L16 7.479l-4.533-4.395C9.045.73 5 2.463 5 5.847C5 7.04 5.957 8 7.142 8L16 10.17L24.858 8A2.157 2.157 0 0 0 27 5.847"
      />
      <path
        fill={lid}
        d="M27.662 8H4.337C3.6 8 3 8.6 3 9.342v4.316C3 14.4 3.6 15 4.338 15h23.324C28.4 15 29 14.4 29 13.658V9.342C29 8.6 28.4 8 27.662 8"
      />
      <path fill={knot} d="M16.005 3C14.345 3 13 4.37 13 6.06V30h6V6.06C19.01 4.37 17.666 3 16.005 3" />
    </svg>
  );
}

/** The gift's number as a small tag on its corner. The parent must be `relative` and a `@container`. */
export function GiftNumber({ number }: { number: number }) {
  return (
    <span
      aria-hidden="true"
      className="absolute -right-1 -bottom-1 flex h-[1.6em] min-w-[1.6em] items-center justify-center rounded-full border border-heading bg-white px-[0.3em] font-bold text-[clamp(10px,24cqw,18px)] text-heading leading-none tabular-nums"
    >
      {number}
    </span>
  );
}
