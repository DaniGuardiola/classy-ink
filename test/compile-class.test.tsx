import { expect, test } from "bun:test";
import { renderToString } from "ink";
import { Box, compileClass, Text } from "../src/index.ts";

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

test("supports the horizontal and vertical borders", () => {
  expect(compileClass("border-x")).toEqual({
    borderStyle: "single",
    borderTop: false,
    borderRight: true,
    borderBottom: false,
    borderLeft: true,
  });
  expect(compileClass("border-t border-y")).toMatchObject({
    borderTop: true,
    borderBottom: true,
  });
  expect(compileClass("border-y-red border-x-dim")).toEqual({
    borderTopColor: "red",
    borderBottomColor: "red",
    borderLeftDimColor: true,
    borderRightDimColor: true,
  });
});

test("supports negative margins", () => {
  expect(compileClass("-m-1 -mx-2 -mt-[3] -ml-0 mb-[-4]")).toEqual({
    margin: -1,
    marginX: -2,
    marginTop: -3,
    marginLeft: 0,
    marginBottom: -4,
  });
});

test("accepts whole numbers up to 99999", () => {
  expect(compileClass("w-99999 m-[-99999] -mt-99999")).toEqual({
    width: 99999,
    margin: -99999,
    marginTop: -99999,
  });
});

test.each<[string, ReturnType<typeof compileClass>]>([
  ["static", { position: "static" }],
  ["max-w-20", { maxWidth: 20 }],
  ["max-h-5", { maxHeight: 5 }],
  ["max-h-1/2", { maxHeight: "50%" }],
  ["justify-evenly", { justifyContent: "space-evenly" }],
  ["items-baseline", { alignItems: "baseline" }],
  ["self-stretch", { alignSelf: "stretch" }],
  ["self-baseline", { alignSelf: "baseline" }],
  ["truncate-end", { wrap: "truncate-end" }],
  ["text-[#f00]", { color: "#f00" }],
  ["bg-[#FF8800]", { backgroundColor: "#FF8800" }],
  ["border-[#f00]", { borderColor: "#f00" }],
  ["border-y-[#f00]", { borderTopColor: "#f00", borderBottomColor: "#f00" }],
])("supports %s", (className, props) => {
  expect(compileClass(className)).toEqual(props);
});

test("supports percentages in basis", () => {
  expect(compileClass("basis-1/2")).toEqual({ flexBasis: "50%" });
  expect(compileClass("basis-full")).toEqual({ flexBasis: "100%" });
  expect(compileClass("basis-[33.3%]")).toEqual({ flexBasis: "33.3%" });
});

test.each<[string, ReturnType<typeof compileClass>]>([
  ["text-red text-blue", { color: "blue" }],
  ["text-blue text-red", { color: "red" }],
  ["w-10 w-9", { width: 9 }],
  ["w-9 w-10", { width: 10 }],
  ["flex hidden", { display: "none" }],
  ["hidden flex", { display: "flex" }],
  ["m-1 mt-2 m-3", { margin: 3, marginTop: 2 }],
])("the last class wins in %s", (className, props) => {
  expect(compileClass(className)).toEqual(props);
});

test.each([
  ["p-1 px-2 pt-0"],
  ["gap-1 gap-x-3"],
  ["border border-t"],
  ["border-t border-b border-round"],
  ["border-red border-t border-t-blue border-dim"],
  ["border-x border-t"],
  ["border-x-red border-l-blue"],
])("specific classes win over general ones in any order: %s", (className) => {
  function render(className: string) {
    return renderToString(
      <Box class={`flex-wrap w-9 ${className}`}>
        <Text>one</Text>
        <Text>two</Text>
        <Text>three</Text>
      </Box>,
    );
  }
  const reversed = className.split(" ").reverse().join(" ");
  expect(compileClass(reversed)).toEqual(compileClass(className));
  expect(render(reversed)).toBe(render(className));
});

test.each([
  ["min-w-1/2", "minWidth"],
  ["min-w-full", "minWidth"],
  ["min-w-[50%]", "minWidth"],
  ["max-w-1/2", "maxWidth"],
])("explains why %s is invalid", (className, prop) => {
  expect(() => compileClass(className)).toThrow(
    `Invalid class "${className}" in "${className}": Ink only supports numbers for ${prop}, not percentages`,
  );
});

test.each([
  "foo",
  "Foo",
  "w-",
  "w-foo",
  "min-w-foo",
  "w-foo[3]",
  "italic-foo",
  "border-1",
  "border-t-foo",
  "border-x-round",
  "gap-x",
  "-ml",
  "-ml-[-1]",
  "-p-1",
  "p--1",
  "p-[-1]",
  "m-100000",
  "-m-100000",
  "m-[-100000]",
  "w-0x20",
  "w-1e1",
  "w-[1.0]",
  "-m-1e-999",
  "overflow-x",
  "overflow-x-foo",
  "text-[#ff]",
  "text-[red]",
  "constructor",
  "toString",
  "valueOf",
])("says which class is invalid: %s", (className) => {
  expect(() => compileClass(`flex ${className}\np-1`)).toThrow(
    `Invalid class "${className}" in "flex ${className}\\np-1"`,
  );
});
