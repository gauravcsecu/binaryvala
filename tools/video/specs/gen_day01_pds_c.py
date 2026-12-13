import json, os
B = []
def add(**k): B.append(k)
def cont(**k): k['cont'] = True; B.append(k)

# 1 intro
add(scene='intro', sec='Intro', lay='title', kick='GATE CSE 2027 · Day 1 · Programming and DS',
    t1='C Programming for GATE', t2='Pointers, arrays, recursion, storage classes, parameter passing, operators, strings and macros.',
    chips=['8 concepts', 'Memory diagrams', 'Real GATE PYQs'],
    say="Welcome to Binary Vala. This is Day 1, and today we revise C programming for GATE. We will cover pointers, pointer arithmetic, arrays, recursion, storage classes, parameter passing, operators, strings and macros. Then we will solve real GATE questions together.")
add(scene='pat', sec='Intro', lay='notes', h='What GATE keeps asking',
    items=['Pointer and array **output** questions', '**static**, global and local scope', '**Recursion**: output order, return value, number of calls',
           'Parameter passing: value, reference, value-result', 'String pointer arithmetic and `strlen`', '2D array addresses', 'Short-circuit `&&` `||`, switch fall-through, `++`'],
    say="First, the patterns. Almost every GATE C question is one of these: predict the output of pointer and array code, track static and local variables, trace recursion, compare parameter passing methods, do arithmetic on string pointers, find 2D array addresses, or catch short-circuit and switch fall-through. Keep this list in mind. Every example today maps to one of these.")

# 2 pointers
S = 'Pointers'
add(scene='p1', sec=S, lay='notes', h='Pointers and dereferencing',
    **{'def': 'A pointer is a variable that stores the memory address of another object. The unary `&` gives an address; the unary `*` dereferences it.'},
    say="A pointer is a variable that stores the memory address of another object. The ampersand operator gives you an address. The star operator, used on a pointer, takes you to the object stored at that address. This is called dereferencing.")
code1 = 'int x = 5;\nint *p = &x;\n*p = 9;\nint **pp = &p;\nprintf("%d", **pp);'
add(scene='p2', sec=S, lay='code', h='Draw a box for every variable', code=code1, hl=[1],
    mem=[dict(n='x', v='5', a='1000', x=40, y=170)],
    say="Here is the habit that solves most pointer questions. Draw a box for every variable. Line one: x is an int with value 5. Say it lives at address 1000.")
cont(hl=[2], mem=[dict(n='x', v='5', a='1000', x=40, y=170), dict(n='p', v='1000', a='2000', x=260, y=170, p=1)], arrows=[['p', 'x']],
     say="Line two: p is a pointer to int, and it stores the address of x, which is 1000. Draw it as an arrow from p to x. Now star p means: follow the arrow. So star p is 5.")
cont(hl=[3], mem=[dict(n='x', v='9', a='1000', x=40, y=170), dict(n='p', v='1000', a='2000', x=260, y=170, p=1)],
     say="Line three: star p equals 9. We follow the arrow and write 9 into the box it points to. So x itself becomes 9. We never wrote x, but x changed.")
cont(hl=[4, 5], mem=[dict(n='x', v='9', a='1000', x=40, y=170), dict(n='p', v='1000', a='2000', x=260, y=170, p=1), dict(n='pp', v='2000', a='3000', x=480, y=170, p=1)],
     arrows=[['p', 'x'], ['pp', 'p']], memNote='Each `*` follows one arrow: `**pp` → `*p` → `x` = 9',
     say="Line four: pp is a pointer to a pointer. It stores 2000, the address of p. Each star follows one arrow. Star pp gives p, and star star pp gives x. So this prints 9.")
add(scene='p3', sec=S, lay='compare', h='`const` with pointers: read right to left',
    cols=[dict(t='const int *p', items=['The **value** is constant', '`*p = 5;` is an error', '`p = &y;` is allowed']),
          dict(t='int *const p', items=['The **pointer** is constant', '`p = &y;` is an error', '`*p = 5;` is allowed'])],
    tip='Pointer size depends on the machine, not the type: 4 bytes on 32-bit, 8 bytes on 64-bit.',
    say="Two more facts. With const, read the declaration from right to left. Const int star p: p is a pointer to a constant int, so you cannot change the value through p, but p can point elsewhere. Int star const p: p is a constant pointer, so p cannot move, but the value can change. And remember, the size of a pointer depends on the machine, not on the type it points to.")

# 3 pointer arithmetic
S = 'Pointer arithmetic'
add(scene='pa1', sec=S, lay='array', h='Pointer arithmetic moves by elements', code='int a[4] = {10, 20, 30, 40};\nint *p = a;',
    cells=['10', '20', '30', '40'], base=1000, size=4, ptrs=[dict(n='p', i=0)], on=[0],
    **{'def': 'Adding an integer n to a pointer moves it by n × sizeof(pointed-to type) bytes.'},
    say="Pointer arithmetic. Adding an integer n to a pointer moves it by n times the size of the type it points to. Here a is an array of four ints starting at address 1000, and each int is 4 bytes. p points to a zero.")
cont(ptrs=[dict(n='p', i=0), dict(n='p+1', i=1, c='#7aa2ff')], on=[1],
     say="p plus 1 is not address 1001. It is 1004, the next int. So p plus 1 points to 20.")
cont(ptrs=[dict(n='p', i=0), dict(n='p+2', i=2, c='#7aa2ff')], on=[2], items=['`*(p + 2)` = **30**   (address 1000 + 2 × 4 = 1008)'],
     say="And star of p plus 2 is 30, at address 1008. For a char pointer, plus 1 moves just one byte, because a char is one byte.")
add(scene='pa2', sec=S, lay='notes', h='Rules of pointer arithmetic',
    items=['Allowed: pointer ± int, pointer − pointer, comparison', 'Not allowed: pointer + pointer, pointer × int',
           '`q − p` (same array) = number of **elements** between them, not bytes'],
    formula='p − q  =  (address difference) / sizeof(type)',
    say="What is allowed? Pointer plus or minus an integer, subtracting two pointers into the same array, and comparing them. Adding two pointers, or multiplying a pointer, is not allowed. And when you subtract two pointers, the answer counts elements, not bytes. It is the address difference divided by the size of the type.")
add(scene='pa3', sec=S, lay='steps', h='`*p++` vs `(*p)++` vs `++*p`', code='int a[] = {10, 20};\nint *p = a;',
    lines=['`*p++`  →  `*(p++)`  →  gives **10**, then p moves to a[1]'],
    say="Now precedence, a favourite trap. Star p plus plus means star of p plus plus. Postfix plus plus binds tighter. So it gives 10, the old value, and then the pointer moves to the next element.")
cont(lines=['`*p++`  →  `*(p++)`  →  gives **10**, then p moves to a[1]', '`(*p)++`  →  the **value** a[0] becomes 11, p stays',
            '`++*p`  →  also increments the **value**: `++(*p)`'],
     warn='`*p++` moves the pointer. `(*p)++` changes the value.',
     say="With brackets, bracket star p plus plus increments the value itself, so a zero becomes 11 and p stays where it is. Plus plus star p also increments the value. Only star p plus plus moves the pointer.")

# 4 arrays vs pointers
S = 'Arrays vs pointers'
add(scene='ap1', sec=S, lay='notes', h='Arrays decay to pointers',
    **{'def': 'In most expressions an array name decays to a pointer to its first element; `a[i]` is defined as `*(a + i)`.'},
    formula='a[i]  ≡  *(a + i)  ≡  *(i + a)  ≡  i[a]',
    say="Arrays and pointers. In most expressions, an array name decays into a pointer to its first element. And a of i is defined as star of a plus i. Since addition is commutative, that is also star of i plus a, which is i of a. So 2 of p is legal C and means p of 2. GATE has asked exactly this.")
add(scene='ap2', sec=S, lay='notes', h='Where arrays and pointers differ',
    items=['`a++` is an **error**: an array name cannot be changed. `int *p = a; p++;` is fine', '`sizeof(a)` = whole array, but inside a function the parameter is a pointer, so `sizeof` gives the pointer size',
           '`int (*p)[3]` = pointer to an array of 3 ints.  `int *p[3]` = array of 3 pointers', '`char *s = "GATE"` is a read-only literal.  `char s[] = "GATE"` is a modifiable array of 5 bytes'],
    say="But they are not identical. You cannot increment an array name, but you can increment a pointer to it. Size of an array gives the whole array, but once the array is passed to a function, it is just a pointer, and size of gives the pointer size. Int bracket star p bracket three is one pointer to an array of three ints. Int star p three is an array of three pointers. And a string literal is read-only, while a char array is your own copy that you may modify.")
add(scene='ap3', sec=S, lay='steps', h='2D array addresses: GATE 2015',
    items=['`int x[4][3];` base = 2000, int = 4 bytes', 'One row = 3 × 4 = **12 bytes**'],
    lines=['`x + 3` → skip 3 rows → 2000 + 3 × 12 = **2036**'],
    say="Now a numerical from GATE 2015. x is a 2D array with 4 rows and 3 columns, base address 2000, and an int is 4 bytes. One row is 3 ints, so 12 bytes. x plus 3 skips three whole rows: 2000 plus 36 is 2036.")
cont(lines=['`x + 3` → skip 3 rows → 2000 + 3 × 12 = **2036**', '`*(x + 3)` → first element of row 3 → same address **2036**'],
     say="Star of x plus 3 is row number 3 itself, which decays to the address of its first element. Same address, 2036.")
cont(lines=['`x + 3` → skip 3 rows → 2000 + 3 × 12 = **2036**', '`*(x + 3)` → first element of row 3 → same address **2036**',
            '`*(x + 2) + 3` → row 2 starts at 2024, plus 3 ints → 2024 + 12 = **2036**'], last='ok',
     formula='&a[i][j] (row-major) = base + (i × n + j) × size',
     say="Star of x plus 2, plus 3: row 2 starts at 2024, and moving 3 ints adds 12, giving 2036 again. So all three print 2036. The general row major formula is base plus i times n plus j, times the element size.")

# 5 recursion
S = 'Recursion'
add(scene='r1', sec=S, lay='notes', h='Recursion tracing',
    **{'def': 'A recursive function calls itself; every active call has its own activation record (stack frame) holding its parameters and local variables.'},
    items=['Each call has its **own** locals, but a `static` variable is **one shared copy**', 'Print **before** the recursive call → top-down order. Print **after** → reverse order (unwinding)', 'For return values, fill from the base case upward'],
    say="Recursion. Every active call gets its own stack frame with its own parameters and locals. But a static variable is a single copy shared by all calls. If the print comes before the recursive call, output appears in calling order. If it comes after, output appears in reverse, as the stack unwinds.")
rc = 'int f(int n) {\n  static int i = 1;\n  if (n >= 5) return n;\n  n = n + i;\n  i++;\n  return f(n);\n}'
add(scene='r2', sec=S, lay='stack', h='GATE 2004: what does f(1) return?', code=rc, hl=[2], stackTitle='Call stack',
    frames=[dict(k=1, t='f(1):  n = 1 + 1 = 2,  i → 2', s='on')],
    say="GATE 2004. What does f of 1 return? The static i starts at 1, only once. In f of 1, n becomes 1 plus 1, which is 2, and i becomes 2.")
cont(hl=[4, 5], frames=[dict(k=1, t='f(1):  n = 2,  i → 2'), dict(k=2, t='f(2):  n = 2 + 2 = 4,  i → 3', s='on')],
     say="Then f of 2 is called. The static i is still 2, it was not reset. So n becomes 4 and i becomes 3.")
cont(frames=[dict(k=1, t='f(1):  n = 2,  i → 2'), dict(k=2, t='f(2):  n = 4,  i → 3'), dict(k=3, t='f(4):  n = 4 + 3 = 7,  i → 4', s='on')],
     say="f of 4: n becomes 4 plus 3, which is 7, and i becomes 4.")
cont(hl=[3], frames=[dict(k=1, t='f(1)', r='7', s='done'), dict(k=2, t='f(2)', r='7', s='done'), dict(k=3, t='f(4)', r='7', s='done'), dict(k=4, t='f(7):  7 ≥ 5 → return 7', r='7', s='on')],
     out='f(1) returns **7**   (answer C)',
     say="f of 7 hits the base case and returns 7, and that 7 is passed all the way back up. The answer is 7. If you had reset i on every call, you would get a wrong answer.")
add(scene='r3', sec=S, lay='steps', h='Counting calls: f(n-1); f(n-1);',
    code='int count = 0;\nvoid f(int n) {\n  count++;\n  if (n <= 1) return;\n  f(n - 1); f(n - 1);\n}', hl=[5],
    lines=['C(1) = 1', 'C(n) = 1 + 2 · C(n − 1)'],
    say="Another favourite: how many calls? Let C of n be the number of calls made by f of n. f of 1 makes just one call. Otherwise it is one call for itself plus two calls of size n minus 1.")
cont(lines=['C(1) = 1', 'C(n) = 1 + 2 · C(n − 1)', 'C(2) = 3,  C(3) = 7,  C(4) = **15**', 'General: **2ⁿ − 1**'], last='ok',
     say="So C of 2 is 3, C of 3 is 7, and C of 4 is 15. The pattern is 2 to the power n, minus 1. So f of 4 makes 15 calls.")

# 6 storage classes
S = 'Storage classes'
add(scene='s1', sec=S, lay='notes', h='Storage classes',
    items=['**auto**: default local, garbage initial value, dies when the block ends', '**register**: like auto, only a hint; you cannot take its address',
           '**static local**: block scope, but lives for the whole program; initialised **once**, default 0', '**static global**: visible only inside that file', '**extern**: only a declaration; globals default to 0'],
    tip='A local variable with the same name hides the global one. At every printf, ask which variable is in scope.',
    say="Storage classes. Auto is the default for locals: garbage initial value, and it dies when the block ends. Register is like auto, just a hint, and you cannot take its address. A static local has block scope but lives for the whole program, is initialised only once, and defaults to zero. A static global is visible only in its own file. Extern is only a declaration, the memory is defined elsewhere. And a local with the same name hides the global one.")
gc = 'int a, b, c = 0;\nvoid prtFun(void);\nint main() {\n  static int a = 1;\n  prtFun(); a += 1; prtFun();\n  printf("%d %d", a, b);\n}\nvoid prtFun(void) {\n  static int a = 2;\n  int b = 1;\n  a += ++b;\n  printf("%d %d", a, b);\n}'
add(scene='s2', sec=S, lay='steps', h='GATE 2012: three variables named a', code=gc, hl=[9, 10, 11],
    lines=['1st prtFun: its static a = 2, b = 1 → ++b = 2 → a = 4 → prints **4 2**'],
    say="GATE 2012. There are three different variables called a. A global a, main's static a, and prtFun's static a. In the first call of prtFun, its static a is 2 and b is 1. Plus plus b makes b 2, so a becomes 4. It prints 4 2.")
cont(lines=['1st prtFun: its static a = 2, b = 1 → ++b = 2 → a = 4 → prints **4 2**', 'main: its own static a: 1 + 1 = 2',
            '2nd prtFun: static a **keeps 4**, b is fresh 1 → ++b = 2 → a = 6 → prints **6 2**', 'main prints its a = 2 and global b = 0 → **2 0**'], last='ok',
     say="Main then adds 1 to its own a, making it 2. In the second call, prtFun's static a still holds 4, but b is a fresh local again, so plus plus b is 2 and a becomes 6. It prints 6 2. Finally main prints its own a, which is 2, and the global b, which is 0. Output: 4 2, 6 2, 2 0.")

# 7 parameter passing
S = 'Parameter passing'
add(scene='pp1', sec=S, lay='notes', h='Parameter passing',
    **{'def': 'C passes every argument by value; call by reference is simulated by passing addresses.'},
    items=['`swap(a, b)` cannot change the caller\'s a and b. `swap(&a, &b)` can', 'Changing the pointer itself inside a function (`p = q`) does **not** change the caller\'s pointer',
           '**Reference**: the formal is an alias of the actual', '**Value-result**: copy in, work locally, copy back at return', '**Name**: the argument expression is re-evaluated at every use'],
    say="Parameter passing. C always passes by value. To let a function change your variable, you pass its address. But if a function changes the pointer itself, the caller's pointer does not change, only the local copy does. Other languages offer call by reference, where the parameter is an alias, call by value result, which copies in and copies back at return, and call by name, which re-evaluates the argument at every use.")
add(scene='pp2', sec=S, lay='steps', h='Same call, three answers', code='void f(int a, int b) {\n  a = a + 1;\n  b = b + 10;\n}\nx = 1;  f(x, x);',
    lines=['**By value**: a, b are copies → x stays **1**'],
    say="Let's compare them on one example. x is 1 and we call f of x comma x. By value, a and b are copies, so x stays 1.")
cont(lines=['**By value**: a, b are copies → x stays **1**', '**By reference**: a and b are both x → x = 2, then x = 12 → **12**'],
     say="By reference, a and b are both aliases of x. a plus 1 makes x 2, then b plus 10 makes x 12.")
cont(lines=['**By value**: a, b are copies → x stays **1**', '**By reference**: a and b are both x → x = 2, then x = 12 → **12**',
            '**By value-result**: a = 2, b = 11 locally; copy back left to right → x = 2, then x = **11**'], last='ok',
     say="By value result, a becomes 2 and b becomes 11 as local copies. At return they are copied back left to right: x becomes 2, then 11. So the three answers are 1, 12 and 11.")

# 8 operators
S = 'Operators'
add(scene='o1', sec=S, lay='code', h='Short-circuit `&&` and `||`', code='int i = 0, j = 0;\nif (i++ && j++) ;\nprintf("%d %d", i, j);', hl=[2],
    side=dict(items=['`i++` gives **0** (old value) → false', 'So `j++` is **never evaluated**', 'Output: **1 0**']),
    say="Operators. With and-and, if the left side is false, the right side is not evaluated at all. Here i plus plus gives the old value 0, which is false, so j plus plus never runs. i becomes 1, j stays 0. With or-or, the right side is skipped when the left is true.")
add(scene='o2', sec=S, lay='code', h='Switch fall-through', code='int x = 2;\nswitch (x) {\n  case 1: printf("A");\n  case 2: printf("B");\n  case 3: printf("C"); break;\n  default: printf("D");\n}', hl=[4, 5],
    side=dict(items=['Starts at the **matching** case', 'Runs downward until a `break`', 'Output: **BC**'], tip='Integer division truncates toward zero: `-7 / 2 = -3` and `-7 % 2 = -1`.'),
    say="Switch fall-through. Execution starts at the matching case and runs downward until it meets a break. x is 2, so it prints B, falls into case 3, prints C, and then breaks. Output: B C. One more: in C, integer division truncates toward zero, so minus 7 by 2 is minus 3, and the remainder takes the sign of the dividend, minus 1.")

# 9 strings, malloc, macros
S = 'Strings and macros'
add(scene='m1', sec=S, lay='notes', h='Strings, malloc, macros',
    **{'def': "A C string is a char array terminated by '\\0'; strlen counts characters before '\\0', while sizeof of a string literal includes it."},
    items=['`sizeof("GATE")` = **5**,  `strlen("GATE")` = **4**', 'Lost a `malloc` pointer without `free` → **memory leak**', 'Using freed memory, or the address of a dead local → **dangling pointer**'],
    say="Strings. A C string ends with a null character. String length counts the characters before it, but size of a literal includes it. So size of GATE is 5, and string length is 4. If you lose a malloc pointer without freeing it, that is a memory leak. If you use freed memory, or return the address of a local variable, that is a dangling pointer.")
add(scene='m2', sec=S, lay='steps', h='Macros are text replacement', code='#define SQ(x) x*x\nprintf("%d", SQ(2 + 3));', hl=[2],
    lines=['`SQ(2 + 3)` → `2 + 3*2 + 3`', '= 2 + 6 + 3 = **11**, not 25'], last='ok',
    tip='Safe version: `#define SQ(x) ((x)*(x))`',
    say="Macros are plain text replacement. SQ of 2 plus 3 becomes 2 plus 3 times 2 plus 3. Multiplication first, so that is 2 plus 6 plus 3, which is 11, not 25. That is why safe macros put brackets around every parameter and around the whole body.")

# 10 PYQs
S = 'GATE PYQs'
q1 = 'void f(int *p, int *q) {\n  p = q;\n  *p = 2;\n}\nint i = 0, j = 1;\nint main() {\n  f(&i, &j);\n  printf("%d %d", i, j);\n}'
add(scene='q1', sec=S, lay='mcq', tag='GATE 2010', src=1, q='What is the output?', code=q1, o=['2 2', '2 1', '0 1', '0 2'],
    say="Now real GATE questions. Pause the video and try each one first. GATE 2010. What does this print?")
cont(ans=3, e='Inside f, `p = q` changes only the local copy: now p also points to j. `*p = 2` sets **j = 2**. i stays 0. Output: **0 2**.',
     say="Inside f, p equals q only changes the local copy of p. Now p points to j, so star p equals 2 sets j to 2. i is untouched. The answer is 0 2, option D.")
q2 = 'int f(int x, int *py, int **ppz) {\n  int y, z;\n  **ppz += 1; z = **ppz;\n  *py += 2;  y = *py;\n  x += 3;\n  return x + y + z;\n}\n// main: c = 4; b = &c; a = &b;\n// printf("%d", f(c, b, a));'
add(scene='q2', sec=S, lay='mcq', tag='GATE 2011', src=1, q='What is printed?', code=q2, o=['18', '19', '21', '22'],
    say="GATE 2011. c is 4, b points to c, and a points to b. We call f of c, b, a.")
cont(ans=1, e='x is a **copy**: 4. `**ppz += 1` → c = 5, z = 5. `*py += 2` → c = 7, y = 7. x = 4 + 3 = 7. Return 7 + 7 + 5 = **19**.',
     say="x is a copy of c, so x is 4. Star star ppz plus equals 1 makes c 5, so z is 5. Star py plus equals 2 makes c 7, so y is 7. x plus 3 is 7. The return value is 7 plus 7 plus 5, which is 19. Option B.")
q3 = 'char *c = "GATECSIT2017";\nchar *p = c;\nprintf("%d", (int)strlen(c + 2[p] - 6[p] - 1));'
add(scene='q3', sec=S, lay='mcq', tag='GATE 2017 · NAT', src=1, q='What is printed?', code=q3,
    say="GATE 2017, a numerical answer question. What does this print?")
cont(ans=2, e="`2[p]` = p[2] = 'T', `6[p]` = p[6] = 'I'. 'T' − 'I' = 11, minus 1 = 10. c + 10 points to \"17\", so strlen = **2**.",
     say="2 of p is p of 2, which is T. 6 of p is p of 6, which is I. T minus I is 11 in ASCII, and minus 1 gives 10. c plus 10 points to the substring 17, so string length is 2.")
q4 = 'char c[] = "GATE2011";\nchar *p = c;\nprintf("%s", p + p[3] - p[1]);'
add(scene='q4', sec=S, lay='mcq', tag='GATE 2011', src=1, q='What is the output?', code=q4, o=['GATE2011', 'E2011', '2011', '011'],
    say="One more from GATE 2011.")
cont(ans=2, e="p[3] = 'E' (69), p[1] = 'A' (65). 69 − 65 = 4, so p + 4 points to **\"2011\"**.",
     say="p of 3 is E, which is 69, and p of 1 is A, which is 65. The difference is 4, so we print from p plus 4, which is 2011. Option C.")

# 11 traps + end
add(scene='t', sec='Recap', lay='notes', h='Top traps to remember',
    items=['`static` local is initialised **only on the first call**', '`*p++` is `*(p++)`, not `(*p)++`', '`p = q` inside a function does not change the caller\'s pointer',
           '`sizeof(array)` inside a function = pointer size', 'Missing `break` → the next cases run too', 'Macro without brackets: `SQ(2+3)` = 11', 'Returning the address of a local = dangling pointer'],
    say="Let's recap the traps. A static local is initialised only once. Star p plus plus moves the pointer. Changing a pointer inside a function does not change the caller's pointer. Size of an array inside a function gives the pointer size. A missing break makes the next cases run. A macro without brackets gives 11, not 25. And returning the address of a local gives a dangling pointer.")
add(scene='end', sec='Recap', lay='end', t1='Now practise in the app', items=['Day 1 notes, PDF and cheat sheet', '20 questions with solutions in the MCQ tab', 'Wrong answers go to Galtiyan for revision'],
    t2='Binary Vala · GATE CSE 2027 revision',
    say="That's C programming for Day 1. Open the Binary Vala app, attempt all twenty questions in the MCQ tab, and your mistakes will be saved for revision. See you in the next video.")

spec = dict(id='day01-pds-c', title='C Programming for GATE (Day 1)', crumb='Day 1 · C Programming', voice='af_heart', speed=1.0, yt=dict(title='C Programming for GATE CSE 2027 | Pointers, Recursion, static + GATE PYQs | Day 1', desc='Day 1 of the Binary Vala GATE CSE 2027 revision plan. Complete C programming revision with memory diagrams: pointers, pointer arithmetic, arrays vs pointers, 2D array addresses, recursion tracing, storage classes, parameter passing, short-circuit operators, switch fall-through, strings, malloc and macros. Then we solve real GATE PYQs (2004, 2010, 2011, 2012, 2015, 2017) step by step.', tags=['#GATE2027','#GATECSE','#CProgramming','#Pointers'], keywords=['GATE CSE 2027','C programming for GATE','pointers in C','GATE PYQ C programming','recursion in C','static variable in C','parameter passing','Binary Vala']),
            thumb=dict(kick='GATE CSE 2027 · DAY 1', t1='C Programming **in 12 min**', t2='Pointers · Recursion · static · Real GATE PYQs', chips=['Pointers', 'Recursion', 'static', 'PYQs']),
            beats=B)
json.dump(spec, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'day01-pds-c.json'), 'w'), ensure_ascii=False, indent=1)
print(len(B), 'beats', sum(len(b.get('say', '').split()) for b in B), 'words')
