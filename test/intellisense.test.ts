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
  ["border-t-[#f00]", 'border-top-color: #f00 /* borderTopColor: "#f00" */'],
  ["border-x-red", 'border-left-color: #cc0000 /* borderLeftColor: "red" */'],
  ["border-x-red", 'border-right-color: #cc0000 /* borderRightColor: "red" */'],
  ["gap-x-[200]", "/* columnGap: 200 */"],
])("shows the Ink props of %s", async (className, docs) => {
  expect(await hover(className)).toContain(docs);
});

/** What editors compare to find classes that conflict. */
async function propertyNames(className: string) {
  const matches = (await hover(className)).matchAll(/^\s*(\S+): .*\/\*/gm);
  return [...matches].map(([, name]) => name).join();
}

test("classes for the same prop look like a conflict", async () => {
  expect(await propertyNames("w-5")).toBe(await propertyNames("w-6"));
  expect(await propertyNames("w-5")).not.toBe(await propertyNames("m-5"));
});

test("classes that work together don't look like a conflict", async () => {
  const lastClasses = new Map<string, string>();
  for (const className of STATIC_CLASSES) {
    const names = await propertyNames(className);
    const previous = lastClasses.get(names);
    if (previous)
      expect(compileClass(`${previous} ${className}`)).toEqual(
        compileClass(className),
      );
    lastClasses.set(names, className);
  }
});
