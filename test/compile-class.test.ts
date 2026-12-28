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
