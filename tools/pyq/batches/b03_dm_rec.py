"""Batch 3 (plan days 21-22 Dec): Discrete maths recurrences + generating functions.
Source list: practicepyq 'Recurrence Relations' (7) + 'Generating Functions' (3), gate-pyq-web 'Recurrence' list,
and the dm-rec items kept aside in coverage.md (dm-count row). Answers checked with GATE Overflow and Python."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..')); import figs
F = figs.fence
QS = []
def Q(id, topic, sec, paper, marks, q, e, o=None, a=None, n=None, code=None, tol=None):
    yr = int(paper.split()[2])
    d = dict(id=id, topic=topic, sec=sec, paper=paper, marks=marks, q=q)
    if code: d['code'] = code
    if o is not None: d['o'] = o; d['a'] = a
    if n is not None: d['n'] = n
    if tol is not None: d['tol'] = tol
    d.update(e=e, sub='dm', yr=yr, src=paper); QS.append(d)
R = 'dm-rec'
REC, GF = 'Recurrence relations', 'Generating functions'

Q('rc23a', R, REC, 'GATE CSE 2023', 1,
"""The Lucas sequence L_n is defined by the recurrence relation:
L_n = L_{n−1} + L_{n−2}, for n ≥ 3,
with L_1 = 1 and L_2 = 3.
Which one of the options given is TRUE?""",
"""1. Characteristic equation: r² = r + 1 → r = (1 ± √5)/2. Isliye L_n = A·φ^n + B·ψ^n, jahan φ = (1+√5)/2, ψ = (1−√5)/2.
2. Option me (1−√5)/3 wala term characteristic root hi nahi hai → (B), (C) seedhe bahar.
3. (A) aur (D) ko n = 1, 2 pe check karo (φ + ψ = 1, φψ = −1):

| n | φ^n + ψ^n | φ^n − ψ^n | L_n |
|---|---|---|---|
| 1 | 1 | √5 | 1 |
| 2 | (φ+ψ)² − 2φψ = 3 | √5 | 3 |

Sirf (A) dono se match karta hai.
Answer: **(A) L_n = ((1+√5)/2)^n + ((1−√5)/2)^n**""",
o=['L_n = ((1+√5)/2)^n + ((1−√5)/2)^n', 'L_n = ((1+√5)/2)^n − ((1−√5)/3)^n', 'L_n = ((1+√5)/2)^n + ((1−√5)/3)^n', 'L_n = ((1+√5)/2)^n − ((1−√5)/2)^n'], a=0)

Q('rc22a', R, GF, 'GATE CSE 2022', 2,
"""Which one of the following is the closed form for the generating function of the sequence {a_n}, n ≥ 0, defined below?
a_n = n + 1, if n is odd
a_n = 1, otherwise""",
"""Sequence: a0..a5 = 1, 2, 1, 4, 1, 6, ...

Tod ke dekho: **a_n = 1 (har n ke liye) + extra n (sirf odd n pe)**.

| n | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| extra (odd n pe n) | 0 | 1 | 0 | 3 | 0 | 5 |
| a_n | 1 | 2 | 1 | 4 | 1 | 6 |

1. Σ x^n = 1/(1−x).
2. Σ_{odd n} n x^n = x + 3x³ + 5x⁵ + ... Isko x(1 + 3x² + 5x⁴ + ...) likho.
3. 1 + 3y + 5y² + ... = (1 + y)/(1 − y)², y = x² → x(1+x²)/(1−x²)².

G(x) = x(1+x²)/(1−x²)² + 1/(1−x). Python se 12 terms tak milaya.
Answer: **(A)**""",
o=['x(1+x²)/(1−x²)² + 1/(1−x)', 'x(3−x²)/(1−x²)² + 1/(1−x)', '2x/(1−x²)² + 1/(1−x)', 'x/(1−x²)² + 1/(1−x)'], a=0)

Q('rc18a', R, GF, 'GATE CSE 2018', 1,
"""Which one of the following is a closed form expression for the generating function of the sequence {a_n}, where a_n = 2n + 3 for all n = 0, 1, 2, ...?""",
"""Do standard series yaad rakho:

| Sequence | Generating function |
|---|---|
| 1, 1, 1, ... | 1/(1−x) |
| 0, 1, 2, 3, ... (n) | x/(1−x)² |

G(x) = 2 · x/(1−x)² + 3 · 1/(1−x) = (2x + 3(1−x))/(1−x)² = **(3 − x)/(1−x)²**

Check: n = 0 pe a0 = 3, aur (3−x)/(1−x)² ka constant term 3 ✓
Answer: **(D)**""",
o=['3/(1−x)²', '3x/(1−x)²', '(2−x)/(1−x)²', '(3−x)/(1−x)²'], a=3)

Q('rc17s2a', R, GF, 'GATE CSE 2017 Set 2', 2,
"""If the ordinary generating function of a sequence {a_n}, n = 0 to ∞, is (1+z)/(1−z)³, then a_3 − a_0 is equal to ____.""",
"""1. 1/(1−z)³ = Σ C(n+2, 2) z^n → coefficients 1, 3, 6, 10, ...
2. (1+z) se guna: a_n = C(n+2, 2) + C(n+1, 2) = (n+1)².

| n | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| C(n+2,2) | 1 | 3 | 6 | 10 |
| C(n+1,2) | 0 | 1 | 3 | 6 |
| a_n | 1 | 4 | 9 | 16 |

a_3 − a_0 = 16 − 1 = **15**
Answer: **15**""", n=15)

Q('rc16s1a', R, REC, 'GATE CSE 2016 Set 1', 2,
"""Let a_n be the number of n-bit strings that do NOT contain two consecutive 1s. Which one of the following is the recurrence relation for a_n?""",
"""String ke **pehle bit** pe case banao:
1. Pehla bit 0 → baaki n−1 bits koi bhi valid string → a_{n−1}.
2. Pehla bit 1 → doosra bit 0 hona hi chahiye ("10") → baaki n−2 bits → a_{n−2}.

a_n = a_{n−1} + a_{n−2} (Fibonacci jaisa; a1 = 2, a2 = 3, a3 = 5)
Answer: **(B)**""",
o=['a_n = a_{n−1} + 2a_{n−2}', 'a_n = a_{n−1} + a_{n−2}', 'a_n = 2a_{n−1} + a_{n−2}', 'a_n = 2a_{n−1} + 2a_{n−2}'], a=1)

Q('rc16s1b', R, REC, 'GATE CSE 2016 Set 1', 2,
"""Consider the recurrence relation a_1 = 8, a_n = 6n² + 2n + a_{n−1}. Let a_99 = K × 10^4. The value of K is ____.""",
"""1. Unfold: a_n = 8 + Σ_{k=2}^{n} (6k² + 2k). Dekho k = 1 pe 6 + 2 = 8 hi hai, to a_n = Σ_{k=1}^{n} (6k² + 2k).
2. Σ 6k² = n(n+1)(2n+1), Σ 2k = n(n+1) → a_n = n(n+1)(2n+2) = 2n(n+1)².
3. a_99 = 2 × 99 × 100² = 198 × 10^4.

Answer: **K = 198** (Python se bhi 198 × 10^4 aaya)""", n=198)

Q('rc16s1c', R, REC, 'GATE CSE 2016 Set 1', 2,
"""A function f: N+ → N+, defined on the set of positive integers N+, satisfies the following properties:
f(n) = f(n/2) if n is even
f(n) = f(n + 5) if n is odd
Let R = {i | ∃j : f(j) = i} be the set of distinct values that f takes. The maximum possible size of R is ____.""",
"""Jo numbers ek doosre tak pahunchte hain, unka f same hoga. Chain banao:

| Start | Chain | Group |
|---|---|---|
| 1 | 1 → 6 → 3 → 8 → 4 → 2 → 1 | A |
| 7 | 7 → 12 → 6 → ... | A |
| 9 | 9 → 14 → 7 → ... | A |
| 5 | 5 → 10 → 5 | B |
| 15 | 15 → 20 → 10 → 5 | B |

1. 5 ka multiple → hamesha 5 ka multiple hi banta hai (n/2 aur n+5 dono me) → group B.
2. Baaki sab 1 wale cycle me aa jaate hain → group A.
3. Do groups → f zyada se zyada 2 alag values le sakta hai.

Answer: **2**""", n=2)

Q('rc15s1a', R, REC, 'GATE CSE 2015 Set 1', 2,
"""Let a_n represent the number of bit strings of length n containing two consecutive 1s. What is the recurrence relation for a_n?""",
"""Pehle bits pe case:

| Shuruaat | Kitni strings | Kyun |
|---|---|---|
| 0 ... | a_{n−1} | baaki n−1 me "11" chahiye |
| 10 ... | a_{n−2} | baaki n−2 me "11" chahiye |
| 11 ... | 2^{n−2} | "11" mil gaya, baaki kuch bhi |

a_n = a_{n−1} + a_{n−2} + 2^{n−2}. Python se n = 12 tak sirf (A) match hua.
Answer: **(A)**""",
o=['a_{n−2} + a_{n−1} + 2^{n−2}', 'a_{n−2} + 2a_{n−1} + 2^{n−2}', '2a_{n−2} + a_{n−1} + 2^{n−2}', '2a_{n−2} + 2a_{n−1} + 2^{n−2}'], a=0)

Q('rc14s1a', R, REC, 'GATE CSE 2014 Set 1', 2,
"""A pennant is a sequence of numbers, each number being 1 or 2. An n-pennant is a sequence of numbers with sum equal to n. For example, (1, 1, 2) is a 4-pennant. The set of all possible 1-pennants is {(1)}, the set of all possible 2-pennants is {(2), (1, 1)} and the set of all 3-pennants is {(2, 1), (1, 1, 1), (1, 2)}. Note that the pennant (1, 2) is not the same as the pennant (2, 1). The number of 10-pennants is ____.""",
"""Pehla number 1 ho to baaki ka sum n−1, 2 ho to n−2 → P(n) = P(n−1) + P(n−2), P(1) = 1, P(2) = 2.

| n | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| P(n) | 1 | 2 | 3 | 5 | 8 | 13 | 21 | 34 | 55 | 89 |

Answer: **89**""", n=89)

Q('rc12a', R, REC, 'GATE CSE 2012', 1,
"""The recurrence relation capturing the optimal execution time of the Towers of Hanoi problem with n discs is""",
"""n discs ko A se C le jaana:
1. Upar ke n−1 discs A se B → T(n−1).
2. Sabse bada disc A se C → 1 move.
3. n−1 discs B se C → T(n−1).

T(n) = 2T(n−1) + 1 (solution 2^n − 1)
Answer: **(D)**""",
o=['T(n) = 2T(n − 2) + 2', 'T(n) = 2T(n − 1) + n', 'T(n) = 2T(n/2) + 1', 'T(n) = 2T(n − 1) + 1'], a=3)

Q('rc08a', R, REC, 'GATE CSE 2008', 2,
"""Let x_n denote the number of binary strings of length n that contain no consecutive 0s. Which of the following recurrences does x_n satisfy?""",
"""Pehle bit pe case:
1. Pehla 1 → baaki n−1 koi bhi valid → x_{n−1}.
2. Pehla 0 → agla 1 hona hi chahiye ("01") → x_{n−2}.

x_n = x_{n−1} + x_{n−2} (x1 = 2, x2 = 3, x3 = 5, ...)
Answer: **(D)**""",
o=['x_n = 2x_{n−1}', 'x_n = x_{⌊n/2⌋} + 1', 'x_n = x_{⌊n/2⌋} + n', 'x_n = x_{n−1} + x_{n−2}'], a=3)

Q('rc08b', R, REC, 'GATE CSE 2008', 1,
"""Let P = Σ_{1 ≤ i ≤ 2k, i odd} i and Q = Σ_{1 ≤ i ≤ 2k, i even} i, where k is a positive integer. Then""",
"""1. P = 1 + 3 + ... + (2k−1) = k².
2. Q = 2 + 4 + ... + 2k = k(k+1) = k² + k.
3. P = Q − k.

Check k = 2: P = 1 + 3 = 4, Q = 2 + 4 = 6 → 4 = 6 − 2 ✓
Answer: **(A)**""",
o=['P = Q − k', 'P = Q + k', 'P = Q', 'P = Q + 2k'], a=0)

Q('rc04a', R, REC, 'GATE IT 2004', 2,
"""Let H_1, H_2, H_3, ... be harmonic numbers. Then, for n ∈ Z+, Σ_{j=1}^{n} H_j can be expressed as""",
"""H_j = 1 + 1/2 + ... + 1/j. Term 1/i, H_i se H_n tak har ek me aata hai → (n − i + 1) baar.

Σ H_j = Σ_{i=1}^{n} (n + 1 − i)/i = (n + 1)H_n − n

| n | Σ H_j | (n+1)H_n − n |
|---|---|---|
| 1 | 1 | 1 |
| 2 | 5/2 | 5/2 |
| 3 | 13/3 | 13/3 |

Note: (D) (n+1)H_{n+1} − (n+1) bhi simplify karke yahi banta hai (H_{n+1} = H_n + 1/(n+1)). GATE Overflow ka answer (B).
Answer: **(B)**""",
o=['nH_{n+1} − (n + 1)', '(n + 1)H_n − n', 'nH_n − n', '(n + 1)H_{n+1} − (n + 1)'], a=1)

SEQ = """Consider the sequence ⟨x_n⟩, n ≥ 0 defined by the recurrence relation x_{n+1} = c · x_n² − 2, where c > 0."""
Q('rc07a', R, REC, 'GATE IT 2007', 2, SEQ + """
Suppose there exists a non-empty, open interval (a, b) such that for all x_0 satisfying a < x_0 < b, the sequence converges to a limit. The sequence converges to the value?""",
"""1. Limit L ho to L = cL² − 2 → cL² − L − 2 = 0 → L = (1 ± √(1+8c)) / (2c).
2. Ek khule interval se shuru karke converge karna = fixed point "khinchne wala" (stable) ho: |f'(L)| < 1, jahan f'(x) = 2cx.

| Fixed point | f'(L) = 1 ± √(1+8c) | Stable? |
|---|---|---|
| (1 + √(1+8c)) / 2c | 1 + √(1+8c) > 2 | Nahi |
| (1 − √(1+8c)) / 2c | 1 − √(1+8c), c chhota ho to −1 se bada | Haan |

Answer: **(B) (1 − √(1+8c)) / 2c**""",
o=['(1 + √(1+8c)) / 2c', '(1 − √(1+8c)) / 2c', '2', '2 / (2c − 1)'], a=1)

Q('rc07b', R, REC, 'GATE IT 2007', 2, SEQ + """
For which of the following values of c does there exist a non-empty open interval (a, b) such that the sequence x_n converges for all x_0 satisfying a < x_0 < b?
i. 0.25    ii. 0.35    iii. 0.45    iv. 0.5""",
"""Pichhle sawaal se: stable point L = (1 − √(1+8c)) / 2c, aur f'(L) = 1 − √(1+8c).
Shart |1 − √(1+8c)| < 1 → √(1+8c) < 2 → 1 + 8c < 4 → **c < 0.375**.

| c | √(1+8c) | f'(L) | Converge? |
|---|---|---|---|
| 0.25 | 1.732 | −0.732 | Haan |
| 0.35 | 1.949 | −0.949 | Haan |
| 0.45 | 2.145 | −1.145 | Nahi |
| 0.5 | 2.236 | −1.236 | Nahi |

Python simulation (L ke aas paas se shuru, 20000 steps) bhi yahi dikhata hai.
Note: GATE Overflow pe kuch jawab (D) likhte hain, par stability test se (B) aata hai.
Answer: **(B) i and ii only**""",
o=['i only', 'i and ii only', 'i, ii and iii only', 'i, ii, iii and iv'], a=1)

Q('rc05a', R, GF, 'GATE CSE 2005', 1,
"""Let G(x) = 1/(1−x)² = Σ_{i=0}^{∞} g(i) x^i, where |x| < 1. What is g(i)?""",
"""1/(1−x)² = (1 + x + x² + ...)² → x^i ka coefficient = (0, i), (1, i−1), ..., (i, 0) jodo ki ginti = i + 1.
Ya derivative se: d/dx [1/(1−x)] = Σ i x^{i−1} → 1/(1−x)² = Σ (i+1) x^i.

Answer: **(B) i + 1**""",
o=['i', 'i + 1', '2i', '2^i'], a=1)
