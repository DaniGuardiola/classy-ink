---
"classy-ink": major
---

Numbers in classes must now be whole numbers up to 99999, written with digits only. `w-0x20`, `w-1e1` and `m-[-100000]` used to work and now throw an error, like `w-1.5` always did.

Negative padding, like `p-[-1]`, throws an error too. It acted like `p-0`. Negative margins still work.
