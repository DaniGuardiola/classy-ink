---
"classy-ink": major
---

When two classes set the same prop, the last one now wins. Before, they were sorted alphabetically, so both `"text-red text-blue"` and `"text-blue text-red"` were red.

If your app has classes that contradict each other, check which one comes last. For example, `"hidden flex"` was hidden and is now visible. Specific classes still win over general ones in any order, like `mt-0` over `m-2`. Sorting classes with Prettier can change their order, so don't keep two for the same prop in one string.
