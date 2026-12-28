import { expect, test } from "bun:test";
import { compile } from "tailwindcss";
import { compileClass } from "../src/index.ts";
import {
  DYNAMIC_CLASSES,
  STATIC_CLASSES,
} from "../src/intellisense/classes.ts";
import { tailwindConfig } from "../src/intellisense/index.ts";

/** The CSS Tailwind generates for a class, which is what editors show on hover. */
async function hover(className: string) {
  const compiler = await compile(
    '@config "tailwind.config.js"; @tailwind utilities;',
    {
      loadModule: () =>
        Promise.resolve({ path: "", base: "", module: tailwindConfig }),
    },
  );
  return compiler.build([className]);
}

test("only suggests classes that work", () => {
  const classes = [
    ...STATIC_CLASSES,
    ...Object.entries(DYNAMIC_CLASSES).flatMap(([name, values]) =>
      values.map((value) => `${name}-${value}`),
    ),
  ];
  for (const className of classes)
    expect(() => compileClass(className)).not.toThrow();
});

test.each([
  ["flex-col", '/* flexDirection: "column" */'],
  ["text-red-bright", 'color: #ef2929 /* color: "redBright" */'],
  ["grow", "/* flexGrow: 1 */"],
  ["w-1/2", '/* width: "50%" */'],
  ["basis-full", '/* flexBasis: "100%" */'],
  ["min-w-5", "/* minWidth: 5 */"],
  ["-ml-1", "/* marginLeft: -1 */"],
  ["border-t-[#f00]", 'color: #f00 /* borderTopColor: "#f00" */'],
  ["gap-x-[200]", "/* columnGap: 200 */"],
])("shows the Ink props of %s", async (className, docs) => {
  expect(await hover(className)).toContain(docs);
});
