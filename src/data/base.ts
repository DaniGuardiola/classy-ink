// size dimentions
export const SIZE_DIMENTIONS = ["w", "h"] as const;
export type SizeDimention = (typeof SIZE_DIMENTIONS)[number];
export function isSizeDimention(
  dimention?: unknown,
): dimention is SizeDimention {
  return (SIZE_DIMENTIONS as readonly unknown[]).includes(dimention);
}
export const SIZE_DIMENTIONS_MAP = {
  w: "Width",
  h: "Height",
} as const;

// overflow values
export const OVERFLOW_VALUES = ["visible", "hidden"] as const;
export type OverflowValue = (typeof OVERFLOW_VALUES)[number];
export function isOverflowValue(value?: unknown): value is OverflowValue {
  return (OVERFLOW_VALUES as readonly unknown[]).includes(value);
}

// overflow dimentions
export const OVERFLOW_DIMENTIONS = ["x", "y"] as const;
export type OverflowDimention = (typeof OVERFLOW_DIMENTIONS)[number];
export function isOverflowDimention(
  dimention?: unknown,
): dimention is OverflowDimention {
  return (OVERFLOW_DIMENTIONS as readonly unknown[]).includes(dimention);
}
export const OVERFLOW_DIMENTIONS_MAP = {
  x: "X",
  y: "Y",
} as const;
