---
"classy-ink": major
---

`min-w-1/2`, `min-w-full` and other percentages in `min-w` now throw an error that explains why. Ink does not support them: it measured them against the whole terminal instead of the parent box. Use a whole number, like `min-w-20`, or work out the number yourself, for example with `useWindowSize()` from Ink.
