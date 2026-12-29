// truncate
export const TEXT_TRUNCATE_VALUES = ["start", "middle", "end"] as const;
export type TextTruncateValue = (typeof TEXT_TRUNCATE_VALUES)[number];
export function isTextTruncateValue(
  value?: unknown,
): value is TextTruncateValue {
  return (TEXT_TRUNCATE_VALUES as readonly unknown[]).includes(value);
}

// whitespace
export const TEXT_WHITESPACE_VALUES = ["wrap", "nowrap"] as const;
export type TextWhitespaceValue = (typeof TEXT_WHITESPACE_VALUES)[number];
export function isTextWhitespaceValue(
  value?: unknown,
): value is TextWhitespaceValue {
  return (TEXT_WHITESPACE_VALUES as readonly unknown[]).includes(value);
}
export const TEXT_WHITESPACE_MAP = {
  wrap: "wrap",
  nowrap: "truncate",
} as const;
