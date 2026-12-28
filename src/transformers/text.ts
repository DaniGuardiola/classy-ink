import {
  isTextTruncateValue,
  isTextWhitespaceValue,
  TEXT_WHITESPACE_MAP,
} from "../data/index.ts";
import { parseColor, type UtilityTransformers } from "../shared.ts";

export const TEXT_TRANSFORMER_MAP: UtilityTransformers = {
  // wrapping
  whitespace: (value) => {
    if (isTextWhitespaceValue(value))
      return { wrap: TEXT_WHITESPACE_MAP[value] };
    return false;
  },
  truncate: (value) => {
    if (!value) return { wrap: "truncate" };
    if (isTextTruncateValue(value)) return { wrap: `truncate-${value}` };
    return false;
  },

  // color
  text: (value) => {
    if (value === "dim") return { dimColor: true };
    const color = parseColor(value);
    return color && { color };
  },

  // background color
  bg: (value) => {
    const backgroundColor = parseColor(value);
    return backgroundColor && { backgroundColor };
  },

  // format
  font: (value) => {
    if (value === "bold") return { bold: true };
    return false;
  },
  italic: { italic: true },
  underline: { underline: true },
  strike: { strikethrough: true },
  inverse: { inverse: true },
};
