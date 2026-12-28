---
"classy-ink": major
---

Compiled classes are now cached without any setup. The README used to ask for a `ClassyInkProvider`, but no version ever exported it, so you can forget about it.

Components now share the cached props, so the object that `useClassyInk` returns is frozen. If you changed it, make a copy instead: `{ ...useClassyInk(className), paddingX: 5 }`.
