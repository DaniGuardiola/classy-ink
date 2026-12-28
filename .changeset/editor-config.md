---
"classy-ink": patch
---

Fix the editor config in `classy-ink/intellisense`:

- The export now works in every tool. It used a format that some of them do not understand.
- Editors now suggest `min-w-*` and `min-h-*`, and no longer report conflicts between unrelated classes.
- The README explains how to set it up with Tailwind 4.
- With Tailwind 3, it needs 3.3 or later. Older versions can't load the config from the README.
