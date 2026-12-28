// sides of each border utility
export const BORDER_SIDES = {
  x: ["Left", "Right"],
  y: ["Top", "Bottom"],
  t: ["Top"],
  r: ["Right"],
  b: ["Bottom"],
  l: ["Left"],
} as const;
export type BorderSide = keyof typeof BORDER_SIDES;
export function isBorderSide(side: string): side is BorderSide {
  return Object.hasOwn(BORDER_SIDES, side);
}

// spatial
export const SPATIAL_VALUES = ["x", "y", "t", "b", "l", "r"] as const;
export const SPATIAL_VALUES_MAP = {
  x: "X",
  y: "Y",
  t: "Top",
  b: "Bottom",
  l: "Left",
  r: "Right",
} as const;
export type SpatialValueOutput =
  (typeof SPATIAL_VALUES_MAP)[keyof typeof SPATIAL_VALUES_MAP];
