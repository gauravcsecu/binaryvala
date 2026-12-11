# Binary Vala · coverage ledger

Har topic id ke liye: kab add hua, kaun se subtopics cover hain, kitne PYQs, aur kya baaki hai.
PYQ count = questions jinke paas `src` hai ("GATE YYYY" ya "GATE PYQ").

| Topic | Added / updated | Subtopics covered | PYQs | Practice | Baaki |
|---|---|---|---|---|---|
| pds-c | 2026-12-12 (Day 1) | 8/8: pointers, pointer arithmetic, arrays vs pointers, recursion, storage classes, parameter passing, operators/loops/switch, strings/malloc/macros | 9 | 11 | — |
| dm-logic | 2026-12-12 (Day 1), extended 2026-12-13 (Day 2) | 4/4: propositional/tautology, equivalences, FOL/quantifiers, inference (+ English words, PYQ-solving tareeka) | 11 | 9 | 1 PYQ ("Not all rainy days are cold") ka exact year confirm nahi, "GATE PYQ" label |
| pds-lin | 2026-12-13 (Day 2) | 4/4: array address, linked lists (singly/doubly/circular), stack + infix/postfix, queue/circular queue/deque | 20 | 8 | — |
| ga-verbal | 2026-12-12 (Day 1) | 2/2 | 0 | 3 | GA PYQs abhi nahi; practice hi hai |
| ga-quant | 2026-12-12 (Day 1), gap fill 2026-12-13 | 3/3: percentages/ratios, data interpretation (Day 2 me joda), series | 0 | 6 | — |
| ga-reason | 2026-12-13 (Day 2) | 2/2: logical reasoning, puzzles | 0 | 6 | — |

## Tests

| Test | Date | Status | Notes |
|---|---|---|---|
| fm1 | 2026-12-13 | Done (v1) | 65 Q, 100 marks, 180 min. GA 10 (fresh), 55 technical sab genuine PYQs (2 ka year unconfirmed → "GATE PYQ"). NAT 20, MSQ 6 |
| st01 | 2026-12-15 | Pending | 14 Dec ke run me banega |

## Files
- Day 1: files/day01-c-logic.pdf, pds-c-cheatsheet.png, dm-logic-cheatsheet.png
- Day 2: files/day02-lists-stacks-mock1.pdf (notes + PYQs + Full Mock 1 solutions), pds-lin-cheatsheet.png

## Build tools
- tools/build_day_pdf.py <config.json> — day PDF (tools/day02.json example)
- tools/shot.js <html> <png> — cheat sheet PNG (width 1080, scale 1.5)
