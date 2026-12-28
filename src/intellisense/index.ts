import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin.js";

import { COLORS } from "../data/index.ts";
import { compileClass } from "../lib/compile-class.ts";
import { kebabCaseToCamelCase } from "../shared.ts";
import { DYNAMIC_CLASSES, STATIC_CLASSES } from "./classes.ts";

// based on https://github.com/mbadolato/iTerm2-Color-Schemes/blob/master/windowsterminal/Ubuntu.json
const COLOR_MAP: Record<(typeof COLORS)[number], string> = {
  black: "#2e3436",
  red: "#cc0000",
  green: "#4e9a06",
  yellow: "#c4a000",
  blue: "#3465a4",
  magenta: "#75507b",
  cyan: "#06989a",
  white: "#d3d7cf",
  "black-bright": "#555753",
  gray: "#555753", // alias for black-bright
  grey: "#555753", // alias for black-bright
  "red-bright": "#ef2929",
  "green-bright": "#8ae234",
  "yellow-bright": "#fce94f",
  "blue-bright": "#729fcf",
  "magenta-bright": "#ad7fa8",
  "cyan-bright": "#34e2e2",
  "white-bright": "#eeeeec",
};
const HEX_BY_INK_COLOR = new Map(
  COLORS.map((color) => [
    kebabCaseToCamelCase(color) as string,
    COLOR_MAP[color],
  ]),
);

const ZERO_WIDTH_SPACE = "\u200b";

/** Describes the Ink props of a class as CSS, which is what editors show on hover. */
function toDocs(className: string): Record<string, string> {
  const docs: Record<string, string> = {};
  Object.entries(compileClass(className)).forEach(([prop, value], index) => {
    const comment = `/* ${prop}: ${JSON.stringify(value)} */`;
    const color =
      typeof value === "string" &&
      (value.startsWith("#") ? value : HEX_BY_INK_COLOR.get(value));
    // A real color property gets a color preview. Anything else needs an
    // invisible property name: with an empty one, editors show nothing.
    if (color) docs.color = `${color} ${comment}`;
    else docs[ZERO_WIDTH_SPACE.repeat(index + 1)] = comment;
  });
  return docs;
}

const config = {
  content: [],
  plugins: [
    plugin((api) => {
      api.addUtilities(
        Object.fromEntries(
          STATIC_CLASSES.map((className) => [
            `.${className}`,
            toDocs(className),
          ]),
        ),
      );
      for (const [name, values] of Object.entries(DYNAMIC_CLASSES)) {
        api.matchUtilities(
          {
            [name]: (value) => {
              // Tailwind 4 turns `-m-1` into `calc(1 * -1)`, and 3 into `-1`.
              const number = value.replace(/^calc\((.+) \* -1\)$/, "-$1");
              try {
                return toDocs(`${name}-[${number}]`);
              } catch {
                return { "": "invalid" }; // hides it
              }
            },
          },
          {
            values: Object.fromEntries(values.map((value) => [value, value])),
            supportsNegativeValues: /^m[a-z]?$/.test(name), // margins
          },
        );
      }
    }),
  ],
  corePlugins: [], // only Tailwind 3 has this
};

export const tailwindConfig: Config = config;
