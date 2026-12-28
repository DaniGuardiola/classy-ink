import { expect, test } from "bun:test";
import { compileClass } from "../src/index.ts";

test("turns classes into Ink props", () => {
  expect(compileClass("flex-col w-1/2 px-2 text-red-bright")).toEqual({
    flexDirection: "column",
    width: "50%",
    paddingX: 2,
    color: "redBright",
  });
});

test("accepts any whitespace between classes", () => {
  expect(compileClass("\n  flex-col\n\tp-2  gap-1\n")).toEqual({
    flexDirection: "column",
    padding: 2,
    gap: 1,
  });
});

test.each([
  ["w-[33.3%]", "33.3%"],
  ["w-[39.655172%]", "39.655172%"],
  ["w-23/58", "39.655172%"],
  ["w-[50%]", "50%"],
  ["w-full", "100%"],
])("accepts the percentage in %s", (className, width) => {
  expect(compileClass(className)).toEqual({ width });
});

test.each([
  "foo",
  "Foo",
  "w-",
  "w-foo",
  "w-foo[3]",
  "italic-foo",
  "border-1",
  "border-t-foo",
  "gap-x",
  "overflow-x",
  "overflow-x-foo",
  "constructor",
  "toString",
  "valueOf",
])("says which class is invalid: %s", (className) => {
  expect(() => compileClass(`flex ${className}\np-1`)).toThrow(
    `Invalid class "${className}" in "flex ${className}\\np-1"`,
  );
});
