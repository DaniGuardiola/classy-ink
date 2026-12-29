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

const invisibleNames = new Map<string, string>();

/** A property name that can't be seen, and is different for each prop. */
function invisibleName(prop: string) {
  const name =
    invisibleNames.get(prop) ?? "\u200b".repeat(invisibleNames.size + 1);
  invisibleNames.set(prop, name);
  return name;
}

/**
 * Describes the Ink props of a class as CSS, which is what editors show on
 * hover. They use the property names to find conflicting classes, and preview
 * the values that are colors.
 */
function toDocs(className: string): Record<string, string> {
  const docs: Record<string, string> = {};
  for (const [prop, value] of Object.entries(compileClass(className))) {
    if (value === false) continue; // `border-t` leaves the other sides as they are
    const comment = `/* ${prop}: ${JSON.stringify(value)} */`;
    const color =
      typeof value === "string" &&
      (value.startsWith("#") ? value : HEX_BY_INK_COLOR.get(value));
    if (color) docs[prop] = `${color} ${comment}`;
    else docs[invisibleName(prop)] = comment;
  }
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
