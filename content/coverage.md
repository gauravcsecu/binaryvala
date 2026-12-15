# Binary Vala · coverage ledger

Har topic id ke liye: kab add hua, kaun se subtopics cover hain, kitne PYQs, aur kya baaki hai.
PYQ count = questions jinke paas `src` hai ("GATE YYYY" ya "GATE PYQ").

| Topic | Added / updated | Subtopics covered | PYQs | Practice | Baaki |
|---|---|---|---|---|---|
| pds-c | 2026-12-12 (Day 1) | 8/8: pointers, pointer arithmetic, arrays vs pointers, recursion, storage classes, parameter passing, operators/loops/switch, strings/malloc/macros | 9 | 11 | — |
| dm-logic | 2026-12-12 (Day 1), extended 2026-12-13 (Day 2) | 4/4: propositional/tautology, equivalences, FOL/quantifiers, inference (+ English words, PYQ-solving tareeka) | 11 | 9 | 1 PYQ ("Not all rainy days are cold") ka exact year confirm nahi, "GATE PYQ" label |
| pds-lin | 2026-12-13 (Day 2) | 4/4: array address, linked lists (singly/doubly/circular), stack + infix/postfix, queue/circular queue/deque | 20 | 8 | — |
| ga-verbal | 2026-12-12 (Day 1), gap fill 2026-12-13 (Day 2), revisit 2026-12-15 (Day 4) | 2/2 + patterns section: grammar/articles/analogy/vocab, RC inference; Day 4: tense/prepositions/modals, agreement + confusables, phrasal verbs/idioms/analogy, para-jumbles, critical reasoning (inference/assumption/conclusion), exam tareeka | 21 (GATE 2014-26) | 11 | 2014-2019 answers examside explanation + khud reasoning se (official key se nahi milaye); 2020 official key se match |
| ga-quant | 2026-12-12 (Day 1), gap fill 2026-12-13, revisit 2026-12-16 (Day 5: number system, mixture/time-work/speed, series shortcuts, DI tareeka, sets/Bayes/clock; +18 PYQs +6 practice) | 3/3: percentages/ratios, data interpretation, series + patterns + averages/probability/counting/geometry | 27 (GATE 2011-26) | 13 | Graph/figure wale 2 PYQs ka figure text me likha hai |
| pds-tree | 2026-12-13 run (Day 3, 14 Dec) | 4/4: traversals (+ reconstruction, level order), properties (n0 = n2 + 1, height bounds, n-ary), BST search/insert/delete (3 cases), binary heap insert/delete/build-heap + array indexing. AVL nahi (2027 syllabus me sirf trees, BST, binary heaps) | 19 | 7 | GATE 2014 heap-insert ka year ek hi source se; 2015 Set 3 aur 2010 ke options memory se (answers confirm). 2025 Set 2 "exactly two children" options na milne se skip |
| pds-graph | 2026-12-15 (Day 4) | 4/4: adjacency matrix vs list (space/time, degree, directed in/out, A² walks, incidence), chaining (E2, worst case, deletion), open addressing linear/quadratic/double (E3-E5, clustering, tombstone, m prime), load factor + expected probes (1/(1−α), (1/α)ln(1/(1−α)), empty slots m(1−1/m)ⁿ) | 15 | 6 | 2022 ke options MathJax se rebuild (answer B examside se match). 2021 Set 1 dynamic hashing (figure) sirf PYQs section me. st01 wale 5 hashing PYQs topic me nahi dohraye |
| dm-sets | 2026-12-13 run (Day 3), revisit 2026-12-15 (Day 4: mixed property counting, composition of relations (Boolean matrix), closures, f∘g one-one/onto rules, Stirling S(n,k) table, PYQ tareeka; +12 PYQs +6 practice) | 4/4: sets (power set, ∈ vs ⊆, countable/uncountable), relations + properties + 9 counting formulas + closures/Warshall, equivalence (partition, Bell, Stirling), functions (one-one/onto counts, composition) | 38 (2 "GATE PYQ") | 13 | 2006 permutations PYQ ka option D examside text me unreadable, apne shabdon me (answer C verified) |
| ga-spatial | 2026-12-13 run (Day 3) | 2/2: folding/rotation (fold-punch, cube net, dice, mirror, 2D→3D), patterns (tiling, counting squares/triangles, painted cube, series) + exam tareeka | 14 (GATE 2015-25, CS + other papers ka common GA) | 9 | 2 PYQ ka text paraphrase se rebuild (2021 CE sheets, 2015 EC visible faces options); 2025 CS-1 ST∥QR ka figure apna description. ~10 figure-wale PYQs (2021-26) text me faithfully describe nahi ho sakte → skip |
| ga-reason | 2026-12-13 (Day 2) | 2/2: logical reasoning (if-then, counterfactual, coding, blood relation), puzzles (constraint, ranking) | 8 (GATE 2025-26) | 6 | Figure-based GA (paper folding, cube net, tiles) PYQs ga-spatial ke din aayenge |
| alg-basics | 2026-12-16 (Day 5) | 4/4: asymptotic notation (limit test, log trick, loops), recurrences + master theorem (extended case 2, √n, subtract, unequal split), D&C (min-max, Kadane, Strassen, median of medians), space complexity | 17 | 6 | — |
| alg-sort | 2026-12-16 (Day 5) | 5/5: binary search (bugs, bitonic, probes), merge/quick/heap (Lomuto, quickselect, k-way), insertion/selection/bubble (inversions), counting/radix, lower bound + stability table | 17 | 6 | Heap insert/delete/build-heap detail pds-tree me hai |
| dm-po | 2026-12-16 (Day 5) | 3/3: posets/Hasse (maximal vs greatest, LUB/GLB, Mirsky/Dilworth, linear extensions), lattices (M₃/N₅, complements, Dₙ), Boolean lattice | 12 | 7 | GATE 1997 (element e ke complements) aur GATE IT 2008 Q28 figure text me na milne se skip |

## Tests

| Test | Date | Status | Notes |
|---|---|---|---|
| fm1 | 2026-12-13 | Done (v1) | 65 Q, 100 marks, 180 min. GA 10 (fresh), 55 technical sab genuine PYQs (2 ka year unconfirmed → "GATE PYQ"). NAT 20, MSQ 6 |
| st01 | 2026-12-15 | Done (v1) | 25 Q, 40 marks, 60 min: 10×1 + 15×2; MCQ 15, NAT 7, MSQ 3; C 7, lists 5, graph+hashing 6, trees 7; 23 PYQs + 2 fresh. Solutions: st01-solutions.pdf. 2010 hash table aur 2013 MultiDequeue options memory se (simulation se consistent). Kal ke pds-graph me ye na dohrao: 2015 load factor 80, 2020 double hashing 13, 2010 linear probing order, 2014 100 slots (97/100)³, 2015 i³ mod 10, adjacency MSQ |

## Files (rule: har topic ki har din ki alag PDF, subjects kabhi merge nahi)
- Day 1: day01-pds-c.pdf, day01-dm-logic.pdf, day01-ga-verbal.pdf, day01-ga-quant.pdf, pds-c-cheatsheet.png, dm-logic-cheatsheet.png
- Day 2: day02-pds-lin.pdf, day02-dm-logic.pdf (sirf Day 2 ka naya hissa), day02-ga-reason.pdf (8 PYQs), day02-ga-quant.pdf (patterns + DI + numerical PYQs), day02-ga-verbal.pdf (gap fill: patterns + 9 PYQs), pds-lin-cheatsheet.png
- Day 4: day04-pds-graph.pdf, day04-dm-sets.pdf (sirf Day 4 ka naya hissa), day04-ga-verbal.pdf (sirf Day 4 ka naya hissa), pds-graph-cheatsheet.png
- Day 5: day05-alg-basics.pdf, day05-alg-sort.pdf, day05-dm-po.pdf, day05-ga-quant.pdf (sirf Day 5 ka naya hissa), alg-basics/alg-sort/dm-po-cheatsheet.png
- Day 3: day03-pds-tree.pdf, day03-dm-sets.pdf, day03-ga-spatial.pdf, pds-tree-cheatsheet.png, dm-sets-cheatsheet.png
- Tests: st01-solutions.pdf, fm1-solutions.pdf (kisi topic me attach nahi; app me submit ke baad Review me bhi solutions hain)

## Demos (app ka Demo tab)
- pds-c: 24, dm-logic: 18 (Day 1)
- pds-lin: 19 (13 Dec ko joda: array address, linked list insert/delete/reverse/doubly/circular/middle, PYQ 2008 + 2010 trace, stack, infix→postfix, postfix eval, PYQ 2007, stack permutation, circular queue, queue via 2 stacks, GATE 2021)
- Day 3: pds-tree 25, dm-sets 25, ga-spatial 22
- Gap fill (13 Dec run): ga-verbal 13, ga-quant 17, ga-reason 15 → ab har content wale topic ka Demo tab hai
- Day 4: pds-graph 21 (matrix/list build, degree, directed in/out, space, edge-check cost, A² walks, chaining insert/search/worst case, linear/quadratic/double probing, clustering, quadratic miss, tombstone delete, α vs probes, no-collision probability, GATE 2010/2020/2014 traces); dm-sets +13 (ab 38); ga-verbal +11 (ab 24)
- Day 5: alg-basics 21, alg-sort 24, dm-po 21, ga-quant +15 (ab 32)
- Rule (Gaurav, 13 Dec 2026): har naye topic ke saath demos bhi, jo bhi concept visualize ho sakta hai.

## PYQs section (content/pyqs.json, app ka PYQs page)
| Topic | Entries | Kab | Note |
|---|---|---|---|
| pds-c | 128 | 2026-12-13, +111 on 2026-12-14 | examside ke teeno C chapters (pointers/structures, functions/recursion, basics) ki poori list 1987-2026. Skip: subjective, OOP/compiler/non-C, 2016 Set 1 dynamic-scoping (trace kisi option se match nahi). Note wale: 2014 Set 2 abs() (official 1.73 fabs maan ke), 2003 call-by-name (official key B), 2000 struct size 18 (alignment ignore), 1993 PARAM ka 5th option 'none of the above' hataya |
| pds-lin | 52 | 2026-12-13, +36 on 2026-12-14 | examside arrays + linked list + stacks/queues poori list. Algorithm/heap wale skip (dusre topic). 2025 Set 1 L2 list image (watermark) se padhi; 2020 sorted-list insertion MCQ ki tarah |
| dm-logic | 62 | 2026-12-13, +50 on 2026-12-14 | examside Mathematical Logic poori list; truth table + chhote domains pe brute force. Skip: 4 subjective, 1994 true/false, 2019 φ (key verify nahi), 2015 Set 2 tautology (C aur D dono valid), 2013 ¬∃x (marks to all) |
| pds-tree | 102 | 2026-12-14, +52 on 2026-12-15 | examside Trees chapter (94 items) + heap wale sawaal poore. Skip: AVL/B-tree (2020, 2009, 2025 S1, 2008, 1996), 2021 S1 activation tree (cd-sdt), 2005 heap insert (= t14s2a), 1987/1991 subjective/fill-in, 1994/1990 graph-heavy. tx00b (2000 LASTIN/LASTPRE) official key purane 'complete' arth pe, solution me likha. tx09a aur t09a linked pair |
| dm-sets | 67 | 2026-12-14, +6 on 2026-12-15 (2025 S2 MSQ, 2007, 2006 ×2, 2005, 2004) | 26 + 35 naye. Dono "GATE PYQ" ab dated (2021 Set 2, 2015 Set 3). s05d GATE IT 2005 hai (label wahi). s00b (2000) official key S = {∅} pe fail hota hai, solution me likha hai |
| pds-graph | 22 | 2026-12-15 | examside Hashing + Graphs chapters (practicepaper.in page 403 tha). Graph wale sirf representation; BFS/DFS/MST alg topics me aayenge. GATE IT 2008 (hi08a): ek distractor option sources me alag (answer 7 dono me same). 1989 (h89a): answer 5 = empty slot bhi comparison gina (examside). GATE IT 2007 skip (options confirm nahi). st01 wale PYQs bhi yahan hain (PYQs section poori list) |
| ga-spatial | 17 | 2026-12-14 | kuch common-GA items CE/EC/ME/DA/CH papers se (paper ka naam likha) |
| ga-verbal | 79 | 2026-12-14, +55 on 2026-12-15 | CS 2014-2026 (examside verbal list poori). 2019 'four criminals' ga-reason me (gr19q7). 2016 S1 code-words/poker examside ke verbal list me, yahin rakhe. 2020 glacier passage 'drawn'→'dawn' |
| ga-quant | 102 | 2026-12-14, +79 on 2026-12-16 (CS 2010-2025) | Graph/pie wale sawaalon ki values table me likhi. Figure-only (2024 S1 symmetry squares) aur ga-reason/ga-spatial me pehle se maujood wale skip. Pehle: CS 2019-2026; probability/counting/geometry "Percentages, ratios" sec me (SY me alag sec nahi). 2025 Set 1 trapezium sirf ga-spatial me |
| ga-reason | 18 | 2026-12-14 | CS 2019-2026 |
| alg-basics | 76 | 2026-12-16 | examside complexity + D&C chapters. 2014 S3 polynomial: official 7 (T·T trick se 6), solution me likha. 2007 loop: official key successful comparisons. Skip: 1999 recurrence matching (koi option sahi nahi), 1990/1987 subjective, 1997 matching (options missing), Bellman-Ford/BFS/LIS wale apne topics me aayenge |
| alg-sort | 49 | 2026-12-16 | examside sorting + D&C chapters + GATE IT 2008 radix. 2012 strings: us saal marks to all. 2008 binary search fix: key A (line 7 me i <= j bhi chahiye), note diya |
| dm-po | 12 | 2026-12-16 | 1994, 1991, 1988 fill-in-the-blank the → NAT/MCQ/MSQ form (sawaal me likha hai). 2007 partition wala examside pe 2006 me bhi tha, sirf 2007 rakha. 2025 S2 functions poset dm-sets me hai |

## Build tools
- tools/build_day_pdf.py <config.json> — ek topic ki ek din ki PDF (examples: tools/days/*.json; revisit din pe body_from/q_from se sirf naya hissa)
- tools/shot.js <html> <png> — cheat sheet PNG (width 1080, scale 1.5)

## Run log
- 2026-12-12 6 PM run (target 13 Dec, Day 2): Day 2 content pehle se tha. GA gap fill kiya: ga-verbal +9 PYQs, ga-quant +9, ga-reason +8 (sab GATE 2024-26, text official QP / GATE Overflow / examside se cross-check, answers khud verify). Agle run me: Day 3 (14 Dec: pds-tree, dm-sets, GA) + st01 (15 Dec).
- 2026-12-13 6 PM run (target 14 Dec, Day 3): pds-tree, dm-sets, ga-spatial (notes + PYQs + demos + PDFs, 2 cheat sheets), st01 test + solutions, GA demos gap fill (45). PDF order lines ab app ke blocks se match: A Concept, B PYQs, C Maths, D GA. build.py: Day 3 se demo groups source ki pehli line (/* groups: [...] */) se. Agle run: Day 4 (15 Dec: pds-graph, dm-sets revisit, ga-verbal) — st01 isi din hai.
- 2026-12-14 4 AM run (Day 3 = aaj): Day 3 ka notes/demos/PDF content 13 Dec raat ko hi push ho chuka tha. Is run me PYQs section gap fill: pds-tree 50, dm-sets 61, ga-spatial 17, ga-verbal 24, ga-quant 23, ga-reason 18 (193 naye, total 238), pyq version 2. Text examside.com se (gateoverflow.in yahan se 403), har answer simulation/brute force/arithmetic se verify. Agle run: Day 4 (15 Dec: pds-graph, dm-sets revisit, GAP(3) = ga-verbal) + pds-c/pds-lin/dm-logic ka PYQs section extend.
- 2026-12-14 manual run (dopahar): Day 3 pehle se complete tha. Gap fill: PYQs section pds-c +111 (128), pds-lin +36 (52), dm-logic +50 (62) = 197 naye, total 435, pyq version 3. Text examside.com se (shell se reachable, MathJax glyphs decode karke), har C program gcc se dobara compile+run, logic truth table/brute force, DS simulation. Agle run: Day 4 (15 Dec: pds-graph, dm-sets revisit, ga-verbal) + st01 isi din. pds-tree ke ~30 purane PYQs abhi bhi baaki.
- 2026-12-15 4 AM run (Day 4 = aaj): pds-graph naya (notes 4/4, 15 PYQs + 6 practice, 21 demos, day04 PDF, cheat sheet), dm-sets revisit (Day 4 notes, +12 PYQs +6 practice, +13 demos, day04 PDF), ga-verbal revisit (GAP(3); Day 4 notes, +12 PYQs +6 practice, +11 demos, day04 PDF). PYQs section +135 (pds-graph 22, pds-tree +52 gap fill, ga-verbal +55, dm-sets +6) → total 570, pyq v4. st01 (aaj) pehle se tha; kal (16 Dec) koi test nahi. Agle run: Day 5 (16 Dec: alg-basics, alg-sort, dm-po, GAP(4) = ga-quant).
- 2026-12-16 4 AM run (Day 5 = aaj): alg-basics, alg-sort, dm-po naye (notes, PYQs, demos 21/24/21, day05 PDFs, cheat sheets), ga-quant revisit (GAP(4); notes, +18 PYQs +6 practice, +15 demos, day05 PDF). PYQs section +216 → total 786, pyq v5. Text examside se, answers Python simulation/brute force aur gcc se verify. practicepaper.in 403 (shell) aur web fetch permission timeout, isliye checklist examside + GATE Overflow. Pehle ke dino ka koi content/demos/PYQ gap nahi. Aaj aur kal (17 Dec) koi test nahi. Agle run: Day 6 (17 Dec: alg-greedy, alg-mst, dm-grp, GAP(5) = ga-reason). st02 (Algorithms) 19 Dec ko hai → 18 Dec ke run me banana; us me alg-basics/alg-sort ke topic mcqs mat dohrana.
