# classy-ink

## 2.0.0

### Major Changes

- When two classes set the same prop, the last one now wins. Before, they were sorted alphabetically, so both `"text-red text-blue"` and `"text-blue text-red"` were red.
  
  If your app has classes that contradict each other, check which one comes last. For example, `"hidden flex"` was hidden and is now visible. Specific classes still win over general ones in any order, like `mt-0` over `m-2`. Sorting classes with Prettier can change their order, so don't keep two for the same prop in one string.
- `min-w-1/2`, `min-w-full` and other percentages in `min-w` now throw an error that explains why. Ink does not support them: it measured them against the whole terminal instead of the parent box. Use a whole number, like `min-w-20`, or work out the number yourself, for example with `useWindowSize()` from Ink.
- Classy Ink now needs Ink 7, React 19.2 and Node.js 22.12, or later. If you use older versions, stay on Classy Ink 1.
  
  `ink` and `react` are now peer dependencies, so Classy Ink always uses the same copies as your app. Your project should already have both. If it does not, run `npm install ink react`.
- Compiled classes are now cached without any setup. The README used to ask for a `ClassyInkProvider`, but no version ever exported it, so you can forget about it.
  
  Components now share the cached props, so the object that `useClassyInk` returns is frozen. If you changed it, make a copy instead: `{ ...useClassyInk(className), paddingX: 5 }`.
- With Tailwind 3, the editor config now needs 3.3 or later. Older versions can't load the config from the README, and npm may refuse to install Classy Ink next to them. To update, run `npm install -D tailwindcss@3`. If your project doesn't use Tailwind, nothing changes.
- Numbers in classes must now be whole numbers up to 99999, written with digits only. `w-0x20`, `w-1e1` and `m-[-100000]` used to work and now throw an error, like `w-1.5` always did.
  
  Negative padding, like `p-[-1]`, throws an error too. It acted like `p-0`. Negative margins still work.

### Minor Changes

- New classes:
  
  - `border-x`, `border-y`, and both with a color or `dim`, like `border-x-red`.
  - Negative margins, like `-ml-1`.
  - Fractions and percentages in `basis`, like `basis-1/2`, `basis-full` and `basis-[33.3%]`.
  - `max-w-<n>` and `max-h-<n>`. `max-h` also takes fractions and percentages.
  - `justify-evenly`, `items-baseline`, `self-stretch`, `self-baseline`, `static` and `truncate-end`.
  - Hex colors, like `text-[#ff8800]`, `bg-[#ff8800]` and `border-[#ff8800]`.

### Patch Changes

- Fix class strings with line breaks or tabs, and percentages with decimals like `w-[33.3%]`. Both threw an error.
- Every invalid class now throws the same kind of error, with the class and the string it is in: `Invalid class "foo" in "border foo p-1"`. This includes some that got through before, like `overflow-x-foo`, `w-foo[3]` and `toString`.
- Fix the editor config in `classy-ink/intellisense`:
  
  - The export now works in every tool. It used a format that some of them do not understand.
  - Editors now suggest `min-w-*` and `min-h-*`, and no longer report conflicts between unrelated classes.
  - The README explains how to set it up with Tailwind 4.

## 1.1.0

### Minor Changes

- 614b8c1: Make the useClassyInk hook public for advanced use cases

### Patch Changes

- 5b91ae2: Fix: gitignore changed tshy path

## 1.0.3

### Patch Changes

- 1da5e5e: Fix: remove redundant ref prop from Box props type

## 1.0.2

### Patch Changes

- 4127a09: Added React hooks lint rules and fixed memoization issue

## 1.0.1

### Patch Changes

- fb83ea8: Fixed missing types

## 1.0.0

### Major Changes

- 4f96954: Initial release
