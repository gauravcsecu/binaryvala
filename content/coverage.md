# Binary Vala · coverage ledger

Har topic id ke liye: kab add hua, kaun se subtopics cover hain, kitne PYQs, aur kya baaki hai.
PYQ count = questions jinke paas `src` hai ("GATE YYYY" ya "GATE PYQ").

| Topic | Added / updated | Subtopics covered | PYQs | Practice | Baaki |
|---|---|---|---|---|---|
| pds-c | 2026-12-12 (Day 1) | 8/8: pointers, pointer arithmetic, arrays vs pointers, recursion, storage classes, parameter passing, operators/loops/switch, strings/malloc/macros | 9 | 11 | — |
| dm-logic | 2026-12-12 (Day 1), extended 2026-12-13 (Day 2) | 4/4: propositional/tautology, equivalences, FOL/quantifiers, inference (+ English words, PYQ-solving tareeka) | 11 | 9 | 1 PYQ ("Not all rainy days are cold") ka exact year confirm nahi, "GATE PYQ" label |
| pds-lin | 2026-12-13 (Day 2) | 4/4: array address, linked lists (singly/doubly/circular), stack + infix/postfix, queue/circular queue/deque | 20 | 8 | — |
| ga-verbal | 2026-12-12 (Day 1), gap fill 2026-12-13 (Day 2) | 2/2 + patterns section: grammar/articles/analogy/vocab, RC inference | 9 (GATE 2024-26) | 5 | — |
| ga-quant | 2026-12-12 (Day 1), gap fill 2026-12-13 | 3/3: percentages/ratios, data interpretation, series + patterns + averages/probability/counting/geometry | 9 (GATE 2025-26) | 7 | Graph/figure wale 2 PYQs ka figure text me likha hai |
| ga-reason | 2026-12-13 (Day 2) | 2/2: logical reasoning (if-then, counterfactual, coding, blood relation), puzzles (constraint, ranking) | 8 (GATE 2025-26) | 6 | Figure-based GA (paper folding, cube net, tiles) PYQs ga-spatial ke din aayenge |

## Tests

| Test | Date | Status | Notes |
|---|---|---|---|
| fm1 | 2026-12-13 | Done (v1) | 65 Q, 100 marks, 180 min. GA 10 (fresh), 55 technical sab genuine PYQs (2 ka year unconfirmed → "GATE PYQ"). NAT 20, MSQ 6 |
| st01 | 2026-12-15 | Pending | 14 Dec ke run me banega |

## Files (rule: har topic ki har din ki alag PDF, subjects kabhi merge nahi)
- Day 1: day01-pds-c.pdf, day01-dm-logic.pdf, day01-ga-verbal.pdf, day01-ga-quant.pdf, pds-c-cheatsheet.png, dm-logic-cheatsheet.png
- Day 2: day02-pds-lin.pdf, day02-dm-logic.pdf (sirf Day 2 ka naya hissa), day02-ga-reason.pdf (8 PYQs), day02-ga-quant.pdf (patterns + DI + numerical PYQs), day02-ga-verbal.pdf (gap fill: patterns + 9 PYQs), pds-lin-cheatsheet.png
- Tests: fm1-solutions.pdf (kisi topic me attach nahi; app me submit ke baad Review me bhi solutions hain)

## Demos (app ka Demo tab)
- pds-c: 24, dm-logic: 18 (Day 1)
- pds-lin: 19 (13 Dec ko joda: array address, linked list insert/delete/reverse/doubly/circular/middle, PYQ 2008 + 2010 trace, stack, infix→postfix, postfix eval, PYQ 2007, stack permutation, circular queue, queue via 2 stacks, GATE 2021)
- Rule (Gaurav, 13 Dec 2026): har naye topic ke saath demos bhi, jo bhi concept visualize ho sakta hai.

## Build tools
- tools/build_day_pdf.py <config.json> — ek topic ki ek din ki PDF (examples: tools/days/*.json; revisit din pe body_from/q_from se sirf naya hissa)
- tools/shot.js <html> <png> — cheat sheet PNG (width 1080, scale 1.5)

## Run log
- 2026-12-12 6 PM run (target 13 Dec, Day 2): Day 2 content pehle se tha. GA gap fill kiya: ga-verbal +9 PYQs, ga-quant +9, ga-reason +8 (sab GATE 2024-26, text official QP / GATE Overflow / examside se cross-check, answers khud verify). Agle run me: Day 3 (14 Dec: pds-tree, dm-sets, GA) + st01 (15 Dec).
