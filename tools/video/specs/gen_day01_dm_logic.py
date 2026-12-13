import json, os
B = []
def add(**k): B.append(k)
def cont(**k): k['cont'] = True; B.append(k)

add(scene='intro', sec='Intro', lay='title', kick='GATE CSE 2027 · Day 1 · Discrete Maths',
    t1='Propositional & First-Order Logic', t2='Tautologies, equivalences, quantifiers, inference rules, and turning English into logic.',
    chips=['Truth tables', 'Quantifiers', 'English → logic', 'GATE PYQs'],
    say="Welcome to Binary Vala, Day 1, Discrete Maths. Today we revise mathematical logic: propositional logic and tautologies, logical equivalences, first order logic with quantifiers, rules of inference, and the tricky English phrases that GATE loves. At the end we solve real GATE questions.")
add(scene='pat', sec='Intro', lay='notes', h='What GATE keeps asking',
    items=['Is this formula a **tautology**? Which one is **not equivalent**?', 'Translate **English → first-order logic**: "not all", "only if", "unless", "none"',
           '**Quantifier** rules: negation, distribution, ∀∃ vs ∃∀', 'Is the **argument valid**?', '**Counting**: truth table rows, satisfying assignments'],
    say="Here is what GATE asks again and again. Checking tautologies and equivalences. Translating English sentences into first order logic. Quantifier rules, especially negation and order. Whether an argument is valid. And counting rows or satisfying assignments. Let's build each one.")

S = 'Propositional logic'
add(scene='pl1', sec=S, lay='notes', h='Tautology, contradiction, contingency',
    **{'def': 'A tautology is true under every truth assignment, a contradiction is false under every assignment, and a contingency is neither.'},
    items=['**Satisfiable**: true for at least one assignment.  **Valid** = tautology', 'n variables → **2ⁿ** rows in the truth table'],
    say="A tautology is true under every assignment of truth values. A contradiction is false under every assignment. A contingency is neither. A formula is satisfiable if at least one assignment makes it true, and valid means it is a tautology. With n variables, the truth table has 2 to the power n rows.")
rows = [['T', 'T', 'T'], ['T', 'F', 'F'], ['F', 'T', 'T'], ['F', 'F', 'T']]
add(scene='pl2', sec=S, lay='table', h='Implication p → q', cols=['p', 'q', 'p → q'], rows=rows, show=1,
    say="The most important connective is implication, p implies q. Let's fill its truth table. When p is true and q is true, the implication is true.")
cont(show=2, hl=[1], warn='p → q is false in **only one** row: p = T, q = F.',
     say="When p is true and q is false, the promise is broken, so p implies q is false. This is the only false row.")
cont(show=4, hl=[2, 3], items=['False premise → implication is **true** ("vacuously true")', 'p ↔ q is true when both are the **same**; XOR is its opposite'], warn=None,
     say="When p is false, the implication is true whatever q is. A false premise makes any implication true. Remember also: p if and only if q is true when both have the same value, and exclusive or is exactly its opposite.")
add(scene='pl3', sec=S, lay='steps', h='Shortcut: is it a tautology?', items=['Check `(p ∧ (p → q)) → q`'],
    lines=['Assume it is **false** → antecedent T, consequent q = F'],
    say="Here is the fastest way to check a tautology. Take p and p implies q, together implying q. Assume the whole thing is false. An implication is false only when the left side is true and the right side is false. So q must be false.")
cont(lines=['Assume it is **false** → antecedent T, consequent q = F', 'Antecedent T → p = T and (p → q) = T', 'p = T, q = F → (p → q) = **F**. Contradiction!',
            'No way to make it false → **tautology** (modus ponens)'], last='ok',
     say="For the left side to be true, p is true and p implies q is true. But p true and q false makes p implies q false. Contradiction. There is no way to make the formula false, so it is a tautology. This is modus ponens.")

S = 'Equivalences'
add(scene='eq1', sec=S, lay='notes', h='Equivalences you must know',
    formula='p → q  ≡  ¬p ∨ q  ≡  ¬q → ¬p',
    items=['**Contrapositive** ¬q → ¬p is equivalent to p → q', '**Converse** q → p and **inverse** ¬p → ¬q are **not** equivalent to p → q (but equal to each other)',
           'De Morgan: ¬(p ∧ q) ≡ ¬p ∨ ¬q,  ¬(p ∨ q) ≡ ¬p ∧ ¬q'],
    say="Equivalences. p implies q is the same as not p or q, and the same as its contrapositive, not q implies not p. But the converse, q implies p, and the inverse, not p implies not q, are not equivalent to the original. They are only equivalent to each other. And De Morgan's laws: not of p and q is not p or not q, and not of p or q is not p and not q.")
add(scene='eq2', sec=S, lay='notes', h='More equivalences',
    items=['p ↔ q ≡ (p → q) ∧ (q → p) ≡ (p ∧ q) ∨ (¬p ∧ ¬q)', 'Absorption: p ∨ (p ∧ q) ≡ p,  p ∧ (p ∨ q) ≡ p',
           '(p → q) ∧ (p → r) ≡ p → (q ∧ r)', '(p → r) ∧ (q → r) ≡ (p ∨ q) → r'],
    warn='Mixing up the **converse** with the contrapositive is the most common mistake.',
    say="A few more. p if and only if q equals p implies q and q implies p, which also equals p and q, or not p and not q. Absorption: p or p and q is just p. If p implies q and p implies r, then p implies q and r. And if p implies r and q implies r, then p or q implies r. The most common mistake is to confuse the converse with the contrapositive.")

S = 'Quantifiers'
add(scene='q1', sec=S, lay='notes', h='First-order logic',
    **{'def': 'A predicate becomes a proposition when its variables are bound by quantifiers (∀, ∃) or replaced by values.'},
    formula='¬∀x P(x) ≡ ∃x ¬P(x)        ¬∃x P(x) ≡ ∀x ¬P(x)',
    say="First order logic. A predicate like P of x becomes a proposition only when x is bound by a quantifier, for all or there exists, or replaced by a value. Negation flips the quantifier. Not for all x P of x, is there exists x such that not P of x. And not there exists x P of x, is for all x, not P of x.")
add(scene='q2', sec=S, lay='compare', h='Which way do quantifiers distribute?',
    cols=[dict(t='∀ distributes over ∧', items=['∀x(P ∧ Q) ≡ ∀xP ∧ ∀xQ', 'Only one way: ∀xP ∨ ∀xQ → ∀x(P ∨ Q)']),
          dict(t='∃ distributes over ∨', items=['∃x(P ∨ Q) ≡ ∃xP ∨ ∃xQ', 'Only one way: ∃x(P ∧ Q) → ∃xP ∧ ∃xQ'])],
    say="Distribution. For all distributes over and, and there exists distributes over or. Both directions hold. The other combinations hold in only one direction. If P holds for everything, or Q holds for everything, then P or Q holds for everything. But not the other way round.")
add(scene='q3', sec=S, lay='table', h='Counter-example: ∀x(P ∨ Q) does not give ∀xP ∨ ∀xQ', cols=['x', 'P(x)', 'Q(x)', 'P ∨ Q'], rows=[['1', 'T', 'F', 'T'], ['2', 'F', 'T', 'T']],
    items=['P ∨ Q is true for **every** x ✓', '∀x P(x)? No (x = 2).  ∀x Q(x)? No (x = 1)', 'So the reverse direction **fails**'],
    say="Here is the counter example. Take a domain with two elements. P is true only for 1, and Q is true only for 2. Then P or Q is true for every x. But P is not true for all x, and Q is not true for all x. So for all x of P or Q does not imply for all x P, or for all x Q.")
add(scene='q4', sec=S, lay='notes', h='Order of quantifiers matters',
    formula='∃y ∀x R(x, y)  →  ∀x ∃y R(x, y)      (not the reverse)',
    items=['∃y∀x: **one** y works for every x', '∀x∃y: each x may need a **different** y', 'Example: everyone has a mother ≠ there is one mother of everyone'],
    say="Order matters. There exists y for all x means a single y works for every x. For all x there exists y means each x may have its own y. The first implies the second, never the reverse. Everyone has a mother does not mean there is one mother of everyone.")
add(scene='q5', sec=S, lay='compare', h='English → logic',
    cols=[dict(t='All A are B', items=['∀x(A(x) → B(x))', 'Use **→** with ∀']), dict(t='Some A are B', items=['∃x(A(x) ∧ B(x))', 'Use **∧** with ∃'])],
    warn='∃x(A(x) → B(x)) is almost always true, because any x that is not A makes it true. Never use → with ∃.',
    say="Translating English. All A are B becomes for all x, A of x implies B of x. Some A are B becomes there exists x, A of x and B of x. Remember: implies goes with for all, and goes with there exists. If you write there exists x, A implies B, it is almost always true, because any x that is not an A satisfies it.")

S = 'Inference'
add(scene='i1', sec=S, lay='notes', h='Rules of inference',
    items=['**Modus ponens**: p, p → q ⊢ q', '**Modus tollens**: ¬q, p → q ⊢ ¬p', '**Hypothetical syllogism**: p → q, q → r ⊢ p → r',
           '**Disjunctive syllogism**: p ∨ q, ¬p ⊢ q', '**Resolution**: p ∨ q, ¬p ∨ r ⊢ q ∨ r'],
    tip='An argument is **valid** if (premise₁ ∧ … ∧ premiseₙ) → conclusion is a tautology.',
    say="Rules of inference. Modus ponens: from p, and p implies q, conclude q. Modus tollens: from not q, and p implies q, conclude not p. Hypothetical syllogism chains implications. Disjunctive syllogism: from p or q, and not p, conclude q. Resolution: from p or q, and not p or r, conclude q or r. An argument is valid exactly when the conjunction of the premises implying the conclusion is a tautology.")

S = 'English words'
add(scene='e1', sec=S, lay='notes', h='Tricky English words',
    items=['"p **only if** q"  →  p → q', '"p **if** q"  →  q → p', '"p **unless** q"  →  ¬q → p  ≡  p ∨ q',
           '"q is **necessary** for p"  →  p → q', '"q is **sufficient** for p"  →  q → p', '"**None** of the A are B"  →  ∀x(A(x) → ¬B(x))'],
    say="Now the English traps. p only if q means p implies q. The part after only if is the consequent. p if q means q implies p. p unless q means if not q then p, which is p or q. q is necessary for p means p implies q. q is sufficient for p means q implies p. And none of the A are B means for all x, A of x implies not B of x.")
add(scene='e2', sec=S, lay='steps', h='"Not all rainy days are cold"', lines=['Not all … → ¬∀d (Rainy(d) → Cold(d))'],
    say="Let's translate: not all rainy days are cold. Start with all rainy days are cold, and put a not in front.")
cont(lines=['Not all … → ¬∀d (Rainy(d) → Cold(d))', 'Push ¬ inside: ∃d ¬(Rainy(d) → Cold(d))', '¬(p → q) ≡ p ∧ ¬q', '= **∃d (Rainy(d) ∧ ¬Cold(d))**'], last='ok',
     say="Push the not inside. For all becomes there exists, and not of p implies q is p and not q. So the answer is: there exists a day that is rainy and not cold. That is exactly what the sentence means.")

S = 'Practice'
add(scene='x1', sec=S, lay='mcq', tag='GATE 2015', src=1, q='Which one is **NOT** equivalent to p ↔ q?', wide=1,
    o=['(¬p ∨ q) ∧ (p ∨ ¬q)', '(¬p ∨ q) ∧ (q → p)', '(¬p ∧ q) ∨ (p ∧ ¬q)', '(¬p ∧ ¬q) ∨ (p ∧ q)'],
    say="Now GATE questions. Pause and try. GATE 2015. Which of these is not equivalent to p if and only if q?")
cont(ans=2, e='(¬p ∧ q) ∨ (p ∧ ¬q) is true exactly when p and q **differ**: that is XOR, the opposite of ↔. The others are forms of (p → q) ∧ (q → p).',
     say="Option C is true exactly when p and q differ. That is exclusive or, the opposite of if and only if. Options A and B are p implies q and q implies p written differently, and D is both true or both false. So the answer is C.")
add(scene='x2', sec=S, lay='mcq', tag='GATE 2014', src=1, q='F: ∀x(∃y R(x, y)), domain non-empty. Which imply F?\nI: ∃y(∃x R(x, y))\nII: ∃y(∀x R(x, y))\nIII: ∀y(∃x R(x, y))\nIV: ¬∃x(∀y ¬R(x, y))',
    o=['IV only', 'I and IV only', 'II only', 'II and IV only'],
    say="GATE 2014. F says: for every x there exists a y with R of x y. Which of the four statements imply F?")
cont(ans=3, e='IV: ¬∃x∀y¬R ≡ ∀x∃y R = **F itself**. II: one y works for all x, so every x has some y → implies F. I and III do not.',
     say="Statement four: not there exists x for all y not R, flips into for all x there exists y R. That is F itself. Statement two says one y works for every x, so certainly every x has some y. So two implies F. One and three do not guarantee it. The answer is two and four.")
add(scene='x3', sec=S, lay='mcq', tag='Practice · NAT', q='How many assignments of (p, q, r) make (p → q) ∧ (q → r) true?',
    say="A practice numerical question. How many assignments of p, q and r make p implies q, and q implies r, true?")
cont(ans=4, e='The condition means p ≤ q ≤ r (with F < T). Valid: FFF, FFT, FTT, TTT → **4**.',
     say="Think of false as smaller than true. The condition says p is at most q, and q is at most r. The valid assignments are false false false, false false true, false true true, and true true true. So the answer is 4.")
add(scene='x4', sec=S, lay='mcq', tag='Practice · MSQ', q='Which of these are tautologies? (select all)', o=['p ∨ ¬p', '(p → q) ∨ (q → p)', 'p → (q → p)', '(p ∨ q) → p'],
    say="And a multiple select question. Which of these are tautologies?")
cont(ans=[0, 1, 2], e='D fails for p = F, q = T. In B, one of the two implications is always true. C: if p is true, q → p is true.',
     say="The last one fails when p is false and q is true. The first is the law of excluded middle. In the second, at least one of the two implications is always true. And in the third, whenever p is true, q implies p is true. So A, B and C.")

add(scene='t', sec='Recap', lay='notes', h='Top traps',
    items=['"Every student is not smart" means ¬∀, not ∀¬', 'Converse ≠ contrapositive', 'With ∃ use ∧, never →', '∀x∃y ≠ ∃y∀x', '"p unless q" = p ∨ q', '"p only if q" = p → q'],
    say="Recap of the traps. Every student is not smart usually means not all students are smart. The converse is not the contrapositive. Use and with there exists, never implies. For all, there exists is not the same as there exists, for all. p unless q is p or q. And p only if q is p implies q.")
add(scene='end', sec='Recap', lay='end', t1='Now practise in the app', items=['Day 1 Logic notes, PDF and cheat sheet', 'All questions with solutions in the MCQ tab', 'Day 2 adds 8 more GATE PYQs on Logic'],
    t2='Binary Vala · GATE CSE 2027 revision',
    say="That's logic for Day 1. Open the Binary Vala app and attempt the questions in the MCQ tab. On Day 2 we come back to logic with eight more GATE questions. See you there.")

spec = dict(id='day01-dm-logic', title='Mathematical Logic for GATE (Day 1)', crumb='Day 1 · Mathematical Logic', voice='af_heart', speed=1.0, yt=dict(title='Mathematical Logic for GATE CSE 2027 | Tautology, Quantifiers, English to Logic + PYQs | Day 1', desc='Day 1 of the Binary Vala GATE CSE 2027 revision plan. Complete propositional and first-order logic revision: tautology, contradiction, satisfiability, implication truth table, logical equivalences, De Morgan, quantifier negation and distribution, order of quantifiers, rules of inference, and tricky English phrases (only if, unless, necessary, sufficient, not all). Then real GATE PYQs (2014, 2015) and practice questions.', tags=['#GATE2027','#GATECSE','#DiscreteMaths','#Logic'], keywords=['GATE CSE 2027','mathematical logic GATE','propositional logic','first order logic','quantifiers','discrete mathematics GATE','Binary Vala']),
            thumb=dict(kick='GATE CSE 2027 · DAY 1', t1='Logic **One Shot**', t2='Tautology · ∀ ∃ · English → Logic · GATE PYQs', chips=['Truth tables', '∀ ∃', 'PYQs']),
            beats=B)
json.dump(spec, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'day01-dm-logic.json'), 'w'), ensure_ascii=False, indent=1)
print(len(B), 'beats', sum(len(b.get('say', '').split()) for b in B), 'words')
