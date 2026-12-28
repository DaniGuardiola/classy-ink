<p align="center">
  <img alt="The Classy Ink logo" src="https://github.com/DaniGuardiola/classy-ink/raw/main/logo.png">
</p>

Style [Ink](https://term.ink/) apps with [Tailwind](https://tailwindcss.com)-like classes. Classy Ink gives you drop-in replacements for Ink's `Box` and `Text` that take a `class` prop:

```tsx
import { Box, Text } from "classy-ink";

<Box class="border border-round border-cyan px-2">
  <Text class="text-cyan font-bold">Hello!</Text>
</Box>;
```

Try the demo in your terminal:

```sh
npx classy-ink
```

## Install

```sh
npm install classy-ink ink react
```

It needs Ink 7 or later, React 19.2 or later, and Node.js 22.12 or later. It is ESM only.

## Example

<p align="center">
  <img alt="A screenshot of the example code below" src="https://github.com/DaniGuardiola/classy-ink/raw/main/example.png">
</p>

```tsx
import { render, useInput } from "ink";
import { Box, Text } from "classy-ink";

function Divider() {
  return <Box class="border-t border-gray my-1" />;
}

function Button({ label }: { label: string }) {
  return (
    <Box class="border border-round px-1">
      <Text class="text-white font-bold">{label}</Text>
    </Box>
  );
}

function InputField({ label }: { label: string }) {
  return (
    <Box class="items-center">
      <Text>{label}:</Text>
      <Box class="border border-round border-cyan px-2">
        <Text class="text-cyan">_____________</Text>
      </Box>
    </Box>
  );
}

function App() {
  useInput(() => {}); // keeps the app open
  return (
    <Box class="border border-round border-green flex-col px-2 py-1">
      <Box class="justify-between">
        <Text class="text-magenta font-bold">The Matrix CLI</Text>
        <Text class="text-gray">(Ctrl+C to quit)</Text>
      </Box>
      <Divider />
      <Box class="flex-col gap-1">
        <Text class="text-red font-bold">Access credentials</Text>
        <Box class="gap-4">
          <InputField label="Username" />
          <InputField label="Password" />
        </Box>
      </Box>
      <Divider />
      <Box class="gap-1">
        <Button label="Enter" />
        <Button label="Cancel" />
      </Box>
    </Box>
  );
}

render(<App />);
```

## How classes work

- They are compiled while your app runs, so unlike in Tailwind, you can build them from variables: ``class={`border-${color}-bright`}``.
- When two classes set the same thing, the last one wins: `"text-blue text-red"` is red.
- Specific classes win over general ones in any order: `"mt-0 m-2"` has no top margin.
- Ink's own props still work, and win over classes: `<Box class="flex-col" flexDirection="row" />` is a row.
- A class that doesn't exist throws an error that names it.

## Classes for `Box`

In the tables, `<n>` and the other placeholders stand for [these values](#values).

| Class                                                                                                   | Ink prop                                                                                        |
| ------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `flex`, `hidden`                                                                                        | `display`                                                                                       |
| `absolute`, `relative`, `static`                                                                        | `position`                                                                                      |
| `flex-row`, `flex-col`, `flex-row-reverse`, `flex-col-reverse`                                          | `flexDirection`                                                                                 |
| `flex-wrap`, `flex-nowrap`, `flex-wrap-reverse`                                                         | `flexWrap`                                                                                      |
| `grow`, `grow-<n>`                                                                                      | `flexGrow`                                                                                      |
| `shrink`, `shrink-<n>`                                                                                  | `flexShrink`                                                                                    |
| `basis-<size>`                                                                                          | `flexBasis`                                                                                     |
| `items-start`, `items-center`, `items-end`, `items-stretch`, `items-baseline`                           | `alignItems`                                                                                    |
| `self-auto`, `self-start`, `self-center`, `self-end`, `self-stretch`, `self-baseline`                   | `alignSelf`                                                                                     |
| `justify-start`, `justify-center`, `justify-end`, `justify-between`, `justify-around`, `justify-evenly` | `justifyContent`                                                                                |
| `gap-<n>`, `gap-x-<n>`, `gap-y-<n>`                                                                     | `gap`, `columnGap`, `rowGap`                                                                    |
| `m-<n>`, `mx-<n>`, `my-<n>`, `mt-<n>`, `mr-<n>`, `mb-<n>`, `ml-<n>`                                     | `margin`, `marginX`, `marginY`, `marginTop`, `marginRight`, `marginBottom`, `marginLeft`        |
| `-m-<n>`, `-mx-<n>`, `-my-<n>`, `-mt-<n>`, `-mr-<n>`, `-mb-<n>`, `-ml-<n>`                              | `margin`, `marginX`, `marginY`, `marginTop`, `marginRight`, `marginBottom`, `marginLeft`        |
| `p-<n>`, `px-<n>`, `py-<n>`, `pt-<n>`, `pr-<n>`, `pb-<n>`, `pl-<n>`                                     | `padding`, `paddingX`, `paddingY`, `paddingTop`, `paddingRight`, `paddingBottom`, `paddingLeft` |
| `w-<size>`, `h-<size>`                                                                                  | `width`, `height`                                                                               |
| `min-w-<n>`, `min-h-<size>`                                                                             | `minWidth`, `minHeight`                                                                         |
| `max-w-<n>`, `max-h-<size>`                                                                             | `maxWidth`, `maxHeight`                                                                         |
| `overflow-visible`, `overflow-hidden`                                                                   | `overflow`                                                                                      |
| `overflow-x-visible`, `overflow-x-hidden`, `overflow-y-visible`, `overflow-y-hidden`                    | `overflowX`, `overflowY`                                                                        |
| `border`, `border-<side>`                                                                               | `borderStyle`, `borderTop`, `borderRight`, `borderBottom`, `borderLeft`                         |
| `border-<style>`                                                                                        | `borderStyle`                                                                                   |
| `border-<color>`                                                                                        | `borderColor`                                                                                   |
| `border-<side>-<color>`                                                                                 | `borderTopColor`, `borderRightColor`, `borderBottomColor`, `borderLeftColor`                    |
| `border-dim`                                                                                            | `borderDimColor`                                                                                |
| `border-<side>-dim`                                                                                     | `borderTopDimColor`, `borderRightDimColor`, `borderBottomDimColor`, `borderLeftDimColor`        |
| `bg-<color>`                                                                                            | `backgroundColor`                                                                               |

`border-t` and the like show only the sides you name, so `border-t border-b` draws two lines. `border` shows all four. The line is `single` unless you add a style, like in `border border-round`.

Props that aren't in the table, like `alignContent` or `borderBackgroundColor`, have no class. Pass them as props.

## Classes for `Text`

| Class                                                           | Ink prop          |
| --------------------------------------------------------------- | ----------------- |
| `text-<color>`                                                  | `color`           |
| `bg-<color>`                                                    | `backgroundColor` |
| `text-dim`                                                      | `dimColor`        |
| `font-bold`                                                     | `bold`            |
| `italic`                                                        | `italic`          |
| `underline`                                                     | `underline`       |
| `strike`                                                        | `strikethrough`   |
| `inverse`                                                       | `inverse`         |
| `whitespace-wrap`, `whitespace-nowrap`                          | `wrap`            |
| `truncate`, `truncate-start`, `truncate-middle`, `truncate-end` | `wrap`            |

Ink's `Text` has no margin, padding or size. Put it in a `Box` for that.

## Values

| Placeholder | Values                                                                                                                                                                                                                                                                      |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `<n>`       | A whole number: `4` or `[4]`                                                                                                                                                                                                                                                |
| `<size>`    | A whole number, a fraction or a percentage: `4`, `1/2`, `full`, `[33.3%]`                                                                                                                                                                                                   |
| `<side>`    | `t`, `r`, `b`, `l`, `x` (left and right), `y` (top and bottom)                                                                                                                                                                                                              |
| `<style>`   | `single`, `double`, `round`, `bold`, `single-double`, `double-single`, `classic`, `arrow`                                                                                                                                                                                   |
| `<color>`   | `black`, `red`, `green`, `yellow`, `blue`, `magenta`, `cyan`, `white`, `gray` or `grey`, a hex color like `[#ff8800]`, or a brighter version: `black-bright`, `red-bright`, `green-bright`, `yellow-bright`, `blue-bright`, `magenta-bright`, `cyan-bright`, `white-bright` |

`min-w` and `max-w` only take whole numbers, because Ink doesn't support percentages there.

## Editor setup

The Tailwind CSS extension for [VS Code and other editors](https://tailwindcss.com/docs/editor-setup) can suggest these classes and show the Ink props they set. Your app doesn't need Tailwind to run, only the extension does:

```sh
npm install -D tailwindcss
```

Create `tailwind.config.js`:

```js
import { tailwindConfig } from "classy-ink/intellisense";

export default tailwindConfig;
```

With Tailwind 3 (3.3 or later), that's it. With Tailwind 4, the extension looks for a CSS file, so create `tailwind.css` next to it:

```css
@config "./tailwind.config.js";
```

Tailwind 4 shows the Ink props from 4.1.18 on. It has no way to turn off its own classes, so some that Classy Ink doesn't have, like `grid`, are suggested too. Don't add `@import "tailwindcss"`: it brings in thousands more.

To sort classes, use the [Prettier plugin](https://github.com/tailwindlabs/prettier-plugin-tailwindcss). With Tailwind 4, set its `tailwindStylesheet` option to `"./tailwind.css"`. If a string has two classes for the same thing, sorting can change which one wins, so keep only one.

## Use it with other components

`useClassyInk` turns a class string into Ink props, so your own components can take classes too:

```tsx
import { type BoxProps, useClassyInk } from "classy-ink";
import { Box } from "ink";

function Card({ class: className, ...props }: BoxProps) {
  return <Box borderStyle="round" {...useClassyInk(className)} {...props} />;
}
```

It remembers the classes it has already compiled, so the props it returns are frozen. To change one, make a copy: `{ ...useClassyInk(className), paddingX: 5 }`. `compileClass` returns new props every time, and works outside of React.

## Contributing

Contributions are welcome. Install [Bun](https://bun.com) and run `bun install`, then `bun demo:watch` to work on the demo, and `bun test` to run the tests.

## Author

Classy Ink was built by [Dani Guardiola](https://dio.la/). It is not affiliated with Tailwind CSS, Tailwind Labs Inc. or the Ink project.
