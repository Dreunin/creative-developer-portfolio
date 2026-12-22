/** `box`, `lid`, `ribbon` and `knot` are the four fills of the wrapped-gift drawing. */
export const giftColors = {
  red: { label: "Rød", box: "#f8312f", lid: "#ca0b4a", ribbon: "#fcd53f", knot: "#ffb02e" },
  gold: { label: "Guld", box: "#fcd53f", lid: "#ffb02e", ribbon: "#f8312f", knot: "#ca0b4a" },
  green: { label: "Grøn", box: "#00a65a", lid: "#008463", ribbon: "#f8312f", knot: "#ca0b4a" },
  blue: { label: "Blå", box: "#3f8ff7", lid: "#0067cf", ribbon: "#fcd53f", knot: "#ffb02e" },
  purple: { label: "Lilla", box: "#9a6fd8", lid: "#7345b6", ribbon: "#fcd53f", knot: "#ffb02e" },
  pink: { label: "Lyserød", box: "#ff8dc6", lid: "#f0509a", ribbon: "#9a6fd8", knot: "#7345b6" },
  silver: { label: "Sølv", box: "#d5dbe3", lid: "#aeb8c5", ribbon: "#f8312f", knot: "#ca0b4a" },
  kraft: { label: "Brunt papir", box: "#cf9562", lid: "#a86f45", ribbon: "#00a65a", knot: "#008463" },
} as const;

export type GiftColor = keyof typeof giftColors;
export const giftColorIds = Object.keys(giftColors) as [GiftColor, ...GiftColor[]];

export const giftSizes = {
  small: { label: "Lille", px: 40 },
  medium: { label: "Mellem", px: 58 },
  large: { label: "Stor", px: 80 },
} as const;

export type GiftSize = keyof typeof giftSizes;
export const giftSizeIds = Object.keys(giftSizes) as [GiftSize, ...GiftSize[]];

export type Wrapping = { color: GiftColor; size: GiftSize };
/** CSS width of a gift. `--gift-scale` makes gifts bigger on large screens. */
export const giftWidth = (size: GiftSize, scale = 1) => `calc(${giftSizes[size].px * scale}px * var(--gift-scale))`;

/** What is chosen in the wrapping bar. "mixed" picks a new random value for every gift. */
export type WrappingChoice = { color: GiftColor | "mixed"; size: GiftSize | "mixed" };

function pick<T>(items: readonly [T, ...T[]], not?: T): T {
  const pool = items.filter(item => item !== not);
  return pool[Math.floor(Math.random() * pool.length)] ?? items[0];
}

export function wrap(choice: WrappingChoice, previous?: Wrapping): Wrapping {
  return {
    color: choice.color === "mixed" ? pick(giftColorIds, previous?.color) : choice.color,
    size: choice.size === "mixed" ? pick(giftSizeIds) : choice.size,
  };
}

export function describeGift({ color, size }: Wrapping) {
  return `${giftSizes[size].label} gave, ${giftColors[color].label.toLowerCase()}`;
}
