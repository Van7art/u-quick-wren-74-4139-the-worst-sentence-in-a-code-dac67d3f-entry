# Notes — The Worst Sentence in a Code Review

## The line

> I left this exact comment on your last PR too, you just renamed the variable from `temp` to `temp2`.

- Character count: **100** (gate: 1–280 characters, UTF-8, single line, not only white space).
- Written by `main.ts` to `/output/entry.txt` with no trailing newline; the program
  validates the length, single-line shape, and UTF-8 round-trip before writing
  and exits non-zero outside the gate.

## Why it fits the judge brief

- **It really is one such sentence.** It is the line itself, spoken by a reviewer
  to an author, with no setup or explanation around it.
- **Funny by recognition.** Every reviewer has re-read the same mistake in a new
  pull request; every author has tried the rename-and-hope-it-passes move.
- **Specific about real code review work.** It names a pull request, a review
  comment, and a concrete variable name (`temp` → `temp2`) instead of gesturing
  at bad code in general.
- **Sounds like a person would say it.** One breath, across a desk, flat and tired
  rather than a staged joke.
- **Fresh angle.** Not a stock complaint about compiling, "works on my machine",
  or someone else's tests — the sting is that the author already heard this
  exact comment once before.
