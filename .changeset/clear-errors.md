---
"classy-ink": patch
---

Every invalid class now throws the same kind of error, with the class and the string it is in: `Invalid class "foo" in "border foo p-1"`. This includes some that got through before, like `overflow-x-foo`, `w-foo[3]` and `toString`.
