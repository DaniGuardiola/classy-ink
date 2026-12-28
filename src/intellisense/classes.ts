import {
  ALIGN_ITEMS_VALUES,
  ALIGN_SELF_VALUES,
  BORDER_SIDES,
  BOX_STYLES,
  COLORS,
  FLEX_DIRECTION_VALUES,
  FLEX_WRAP_VALUES,
  JUSTIFY_CONTENT_VALUES,
  OVERFLOW_VALUES,
  SPATIAL_VALUES,
  TEXT_TRUNCATE_VALUES,
  TEXT_WHITESPACE_VALUES,
} from "../data/index.ts";

function suffix(name: string, values: readonly string[]): string[] {
  return values.map((value) => `${name}-${value}`);
}

const BORDERS = ["border", ...suffix("border", Object.keys(BORDER_SIDES))];

/** Classes that take no value, or only a value from a fixed list. */
export const STATIC_CLASSES: readonly string[] = [
  "flex",
  "hidden",
  "absolute",
  "relative",
  "static",
  ...["overflow", "overflow-x", "overflow-y"].flatMap((name) =>
    suffix(name, OVERFLOW_VALUES),
  ),

  ...BORDERS,
  ...suffix("border", BOX_STYLES),
  ...BORDERS.flatMap((name) => suffix(name, [...COLORS, "dim"])),

  ...suffix("flex", FLEX_DIRECTION_VALUES),
  ...suffix("flex", FLEX_WRAP_VALUES),
  "grow",
  "shrink",
  ...suffix("items", ALIGN_ITEMS_VALUES),
  ...suffix("self", ALIGN_SELF_VALUES),
  ...suffix("justify", JUSTIFY_CONTENT_VALUES),

  ...suffix("text", [...COLORS, "dim"]),
  ...suffix("bg", COLORS),
  ...suffix("whitespace", TEXT_WHITESPACE_VALUES),
  "truncate",
  ...suffix("truncate", TEXT_TRUNCATE_VALUES),
  "font-bold",
  "italic",
  "underline",
  "strike",
  "inverse",
];

function numbersUpTo(max: number): string[] {
  return Array.from({ length: max + 1 }, (_, i) => String(i));
}

const NUMBERS = numbersUpTo(128);
const SMALL_NUMBERS = numbersUpTo(12);
const NUMBERS_AND_FRACTIONS = [
  ...NUMBERS,
  ...[2, 3, 4, 5, 6, 12].flatMap((denominator) =>
    Array.from(
      { length: denominator - 1 },
      (_, i) => `${i + 1}/${denominator}`,
    ),
  ),
  "full",
];

/** Classes that take an open-ended value, with the values to suggest for each. */
export const DYNAMIC_CLASSES: Readonly<Record<string, readonly string[]>> = {
  ...Object.fromEntries(
    ["m", "p"]
      .flatMap((name) => [name, ...SPATIAL_VALUES.map((value) => name + value)])
      .map((name) => [name, NUMBERS]),
  ),
  gap: NUMBERS,
  "gap-x": NUMBERS,
  "gap-y": NUMBERS,
  w: NUMBERS_AND_FRACTIONS,
  h: NUMBERS_AND_FRACTIONS,
  "min-w": NUMBERS,
  "min-h": NUMBERS_AND_FRACTIONS,
  "max-w": NUMBERS,
  "max-h": NUMBERS_AND_FRACTIONS,
  basis: NUMBERS_AND_FRACTIONS,
  grow: SMALL_NUMBERS,
  shrink: SMALL_NUMBERS,
  ...Object.fromEntries([...BORDERS, "text", "bg"].map((name) => [name, []])), // hex colors
};
