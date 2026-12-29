import { expect, test } from "bun:test";
import { type DOMElement, renderToString } from "ink";
import type { JSX } from "react";
import { BasicDemo } from "../src/demo/components/BasicDemo.tsx";
import { BorderDemo } from "../src/demo/components/BorderDemo.tsx";
import { FlexDemo } from "../src/demo/components/FlexDemo.tsx";
import { FlexDemo2 } from "../src/demo/components/FlexDemo2.tsx";
import { TextDemo } from "../src/demo/components/TextDemo.tsx";
import { Box, Text, useClassyInk } from "../src/index.ts";

test("styles boxes and text", () => {
  expect(
    renderToString(
      <Box class="border border-round px-2 w-10">
        <Text class="truncate">Hello world</Text>
      </Box>,
    ),
  ).toBe(["╭────────╮", "│  Hel…  │", "╰────────╯"].join("\n"));
});

test("props win over classes", () => {
  expect(
    renderToString(
      <Box class="flex-col" flexDirection="row">
        <Text>a</Text>
        <Text>b</Text>
      </Box>,
    ),
  ).toBe("ab");
});

test("passes the ref to Ink", () => {
  const refs: (DOMElement | null)[] = [];
  renderToString(<Box ref={(element) => void refs.push(element)} />);
  expect(refs[0]?.nodeName).toBe("ink-box");
});

test("compiles a class string only once", () => {
  function Boxes() {
    expect(useClassyInk("p-1 flex-col")).toBe(useClassyInk("p-1 flex-col"));
    return null;
  }
  renderToString(<Boxes />);
  expect.assertions(1);
});

test("components can't change the cached props", () => {
  function render() {
    return renderToString(
      <Box class="px-1">
        <Text>x</Text>
      </Box>,
    );
  }
  function Override() {
    const props = useClassyInk("px-1");
    // @ts-expect-error: the props are read-only
    expect(() => (props.paddingX = 5)).toThrow(TypeError);
    return <Box {...props} paddingX={5} />;
  }
  expect(render()).toBe(" x");
  renderToString(<Override />);
  expect(render()).toBe(" x");
  expect.assertions(3);
});

test("Text returns an element, not just any node", () => {
  const element: JSX.Element = Text({ children: "x" });
  expect(element.props).toEqual({ children: "x" });
});

test.each([BasicDemo, FlexDemo, FlexDemo2, TextDemo, BorderDemo])(
  "renders the demo page %p",
  (Page) => {
    expect(renderToString(<Page />)).not.toBeEmpty();
  },
);
