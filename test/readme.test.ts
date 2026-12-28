import { expect, test } from "bun:test";
import * as classyInk from "../src/index.ts";
import {
  DYNAMIC_CLASSES,
  STATIC_CLASSES,
} from "../src/intellisense/classes.ts";

const readme = await Bun.file(new URL("../README.md", import.meta.url)).text();

function codeSpans(text: string) {
  return [...text.matchAll(/`([^`]+)`/g)].map(([, code = ""]) => code);
}

/** The rows of the table under a heading, as the code in their first and second columns. */
function tableRows(heading: string) {
  const section = readme.split(`\n## ${heading}\n`)[1]?.split("\n## ")[0] ?? "";
  return section
    .split("\n")
    .filter((line) => line.startsWith("| `"))
    .map(
      (line) =>
        line.split("|").slice(1, 3).map(codeSpans) as [string[], string[]],
    );
}

const placeholders = tableRows("Values").map(
  ([[placeholder = ""], values]) => [placeholder, values] as const,
);

/** All the classes that something like `border-<side>-<color>` stands for. */
function expand(pattern: string): string[] {
  const found = placeholders.find(([placeholder]) =>
    pattern.includes(placeholder),
  );
  if (!found) return [pattern];
  const [placeholder, values] = found;
  return values.flatMap((value) => expand(pattern.replace(placeholder, value)));
}

const rows = [
  ...tableRows("Classes for `Box`"),
  ...tableRows("Classes for `Text`"),
];

test.each(rows)("documents the props of %p", (patterns, props) => {
  const compiled = patterns.flatMap(expand).map(classyInk.compileClass);
  expect([...new Set(compiled.flatMap(Object.keys))].toSorted()).toEqual(
    props.toSorted(),
  );
});

test("documents every class", () => {
  const documented = rows.flatMap(([patterns]) => patterns.flatMap(expand));
  const dynamicClasses = Object.entries(DYNAMIC_CLASSES).flatMap(
    ([name, values]) => {
      if (values.includes("full")) return [`${name}-4`, `${name}-1/2`];
      return values.length > 0 ? `${name}-4` : `${name}-[#ff8800]`;
    },
  );
  const missing = [...STATIC_CLASSES, ...dynamicClasses].filter(
    (className) => !documented.includes(className),
  );
  expect(missing).toEqual([]);
});

test("only uses classes and imports that exist in the examples", () => {
  const classes = [...readme.matchAll(/class="([^"]+)"/g)].map(
    ([, value = ""]) => value,
  );
  expect(classes).not.toBeEmpty();
  for (const value of classes)
    expect(() => classyInk.compileClass(value)).not.toThrow();

  const imports = [...readme.matchAll(/import \{([^}]+)\} from "classy-ink"/g)];
  for (const [, names = ""] of imports)
    for (const name of names.split(","))
      if (!name.includes("type "))
        expect(classyInk).toHaveProperty(name.trim());
});
