"""Batch 1 (plan day 20 Dec): COA instruction sets, addressing modes, data path, control unit.
Source list: examside COA chapters 'Machine Instructions and Addressing Modes' + 'ALU Data Path and Control Unit'.
Answers cross-checked with examside explanation, GATE Overflow, and own working."""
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
    d.update(e=e, sub='coa', yr=yr, src=paper); QS.append(d)
ISA, CU, IO = 'coa-isa', 'coa-cu', 'coa-io'
FMT, AM, DP = 'Instruction formats', 'Addressing modes', 'ALU and data path'

# ---------------- 2026 ----------------
Q('ia26s1a', ISA, AM, 'GATE CSE 2026 Set 1', 1,
"""Match each addressing mode in List I with a data element or an element of a data structure in a high-level language in List II.

| List I (Addressing mode) | List II (Data element) |
|---|---|
| P. Immediate | 1. Element of an array |
| Q. Indirect | 2. Pointer |
| R. Base with index | 3. Element of a record |
| S. Base with offset (displacement) | 4. Constant |""",
"""1. Immediate: operand instruction ke andar hi hota hai → fixed value → **Constant** (P-4).
2. Indirect: instruction me address ka address hota hai → **Pointer** (Q-2).
3. Base + index: base = array ka start, index register = i → **array element** (R-1).
4. Base + fixed offset: base = record ka start, offset = field ki position → **record element** (S-3).

| Mode | Data element |
|---|---|
| P. Immediate | 4. Constant |
| Q. Indirect | 2. Pointer |
| R. Base with index | 1. Array element |
| S. Base with offset | 3. Record element |

Note: examside pe options ka text render nahi hua; options yahan matching ke hisaab se likhe hain, key wahi (B).
Answer: **(B) P-4, Q-2, R-1, S-3**""",
o=['P-2, Q-4, R-1, S-3', 'P-4, Q-2, R-1, S-3', 'P-4, Q-2, R-3, S-1', 'P-2, Q-4, R-3, S-1'], a=1)

Q('ia26s1b', ISA, FMT, 'GATE CSE 2026 Set 1', 1,
"""Consider a processor P whose instruction set architecture is the load-store architecture. The instruction format is such that the first operand of any instruction is the destination operand.
Which one of the following sequences of instructions corresponds to the high-level language statement `Z = X + Y`?
Note: X, Y and Z are memory operands. R0, R1 and R2 are registers.""",
"""1. Load-store architecture: ALU instructions (ADD) sirf registers pe kaam karte hain. Memory ko sirf LOAD aur STORE chhoo sakte hain.
2. Isliye X aur Y pehle registers me LOAD, phir register-register ADD, phir result STORE.

| Option | Problem |
|---|---|
| A | ADD me teeno memory operands ✗ |
| B | ADD me X, Y memory operands ✗ |
| C | ADD me Z aur Y memory operands ✗ |
| D | LOAD, LOAD, ADD (sirf registers), STORE ✓ |

Answer: **(D)**""",
o=['ADD Z, X, Y', 'ADD R0, X, Y\nSTORE Z, R0', 'LOAD R0, X\nADD Z, R0, Y', 'LOAD R0, X\nLOAD R1, Y\nADD R2, R0, R1\nSTORE Z, R2'], a=3)

Q('ia26s2a', ISA, FMT, 'GATE CSE 2026 Set 2', 2,
"""Consider a processor that has 16 general purpose registers and it uses 2-byte instructions. Variable-sized opcodes are allowed. The processor has three types of instructions:
M-type: 2 register operands and a 6-bit immediate value.
R-type: 3 register operands.
C-type: 1 register operand and a 6-bit offset.
If there are 2 unique M-type opcodes and 7 unique R-type opcodes, then the maximum number of unique C-type opcodes possible is""",
"""1. Instruction = 16 bits, register = 4 bits (16 registers).
2. Har type me opcode ke liye bache bits:

| Type | Operands | Opcode bits |
|---|---|---|
| M | 4 + 4 + 6 = 14 | 2 |
| R | 4 + 4 + 4 = 12 | 4 |
| C | 4 + 6 = 10 | 6 |

3. Expanding opcode: 2-bit space me 2² = 4 patterns. M ne 2 liye → 2 free.
4. 2 free patterns × 2² = 8 R-type patterns (4-bit). R ne 7 liye → 1 free.
5. 1 free pattern × 2² = 4 C-type patterns (6-bit).
6. Check by counting: M ka hissa 2 × 2¹⁴, R ka 7 × 2¹², C ka c × 2¹⁰ ≤ 2¹⁶ → c ≤ (65536 − 32768 − 28672)/1024 = 4.
Answer: **(B) 4**""",
o=['8', '4', '64', '16'], a=1)

# ---------------- 2025 ----------------
Q('ia25s2a', ISA, FMT, 'GATE CSE 2025 Set 2', 1,
"""Which of the following is/are part of an Instruction Set Architecture of a processor?""",
"""ISA = programmer/compiler ko jo dikhta hai: instructions, registers, addressing modes, data types.
Cache size, cache levels aur clock frequency implementation (microarchitecture) hai; same ISA ke processors me alag ho sakte hain.

| Option | ISA ka hissa? |
|---|---|
| A. Cache size | Nahi (microarchitecture) |
| B. Clock frequency | Nahi |
| C. Cache levels | Nahi |
| D. Total number of registers | Haan (programmer registers use karta hai) |

Answer: **(D)**""",
o=['The size of the cache memory', 'The clock frequency of the processor', 'The number of cache memory levels', 'The total number of registers'], a=[3])

Q('ia25s1a', ISA, FMT, 'GATE CSE 2025 Set 1', 2,
"""A processor has 64 general-purpose registers and 50 distinct instruction types. An instruction is encoded in 32-bits. What is the maximum number of bits that can be used to store the immediate operand for the given instruction?
`ADD R1, #25    // R1 = R1 + 25`""",
"""1. Opcode: 50 types → ⌈log₂ 50⌉ = 6 bits.
2. Ek register operand (R1): 64 registers → 6 bits.
3. Immediate = 32 − 6 − 6 = 20 bits.
""" + F(figs.fields([('Opcode', 6), ('R1', 6), ('Immediate', 20)], hl=['Immediate'])) + """
Answer: **(B) 20**""",
o=['16', '20', '22', '24'], a=1)

# ---------------- 2024 ----------------
Q('ia24s2a', ISA, FMT, 'GATE CSE 2024 Set 2', 2,
"""A processor with 16 general purpose registers uses a 32-bit instruction format. The instruction format consists of an opcode field, an addressing mode field, two register operand fields, and a 16-bit scalar field. If 8 addressing modes are to be supported, the maximum number of unique opcodes possible for every addressing mode is ______.""",
"""1. Register field: 16 registers → 4 bits, do fields → 8 bits.
2. Addressing mode: 8 modes → 3 bits. Scalar: 16 bits.
3. Opcode = 32 − 16 − 8 − 3 = 5 bits → 2⁵ = 32 opcodes.
""" + F(figs.fields([('Opcode', 5), ('Mode', 3), ('R', 4), ('R', 4), ('Scalar', 16)], hl=['Opcode'])) + """
Answer: **32**""", n=32)

Q('ia24s2b', ISA, FMT, 'GATE CSE 2024 Set 2', 2,
"""A processor uses a 32-bit instruction format and supports byte-addressable memory access. The ISA of the processor has 150 distinct instructions. The instructions are equally divided into two types, namely R-type and I-type, whose formats are shown below.
R-type Instruction Format: `OPCODE | UNUSED | DST Register | SRC Register1 | SRC Register2`
I-type Instruction Format: `OPCODE | DST Register | SRC Register | # Immediate value/address`
In the OPCODE, 1 bit is used to distinguish between I-type and R-type instructions and the remaining bits indicate the operation. The processor has 50 architectural registers, and all register fields in the instructions are of equal size.
Let X be the number of bits used to encode the UNUSED field, Y be the number of bits used to encode the OPCODE field, and Z be the number of bits used to encode the immediate value/address field. The value of X + 2Y + Z is ______.""",
"""1. Har type me 75 operations → 7 bits, plus 1 type bit → Y = 8.
2. Register field: 50 registers → 6 bits.
3. R-type: X = 32 − 8 − 3 × 6 = 6.
4. I-type: Z = 32 − 8 − 2 × 6 = 12.
""" + F(figs.fields([('OPCODE', 8), ('UNUSED', 6), ('DST', 6), ('SRC1', 6), ('SRC2', 6)], hl=['UNUSED'], title='R-type')) + '\n' + F(figs.fields([('OPCODE', 8), ('DST', 6), ('SRC', 6), ('Immediate', 12)], hl=['Immediate'], title='I-type')) + """
X + 2Y + Z = 6 + 16 + 12 = 34.
Answer: **34**""", n=34)

# ---------------- 2021 ----------------
Q('ia21s2a', ISA, FMT, 'GATE CSE 2021 Set 2', 2,
"""If the numerical value of a 2-byte unsigned integer on a little endian computer is 255 more than that on a big endian computer, which of the following choices represent(s) the unsigned integer on a little endian computer?""",
"""1. Same 2 bytes memory me hain. Little endian me pehla byte LSB hota hai, big endian me pehla byte MSB.
2. Option ko little-endian value maano: 0xHHLL. Big endian wahi bytes ulta padhega: 0xLLHH.
3. Fark = 0xHHLL − 0xLLHH = 255(HH − LL). Ye 255 tab hoga jab HH − LL = 1.

| Option | HH, LL | HH − LL | Sahi? |
|---|---|---|---|
| A. 0x0001 | 00, 01 | −1 | ✗ |
| B. 0x6665 | 66, 65 | 1 | ✓ |
| C. 0x0100 | 01, 00 | 1 | ✓ |
| D. 0x4243 | 42, 43 | −1 | ✗ |
""" + F(figs.membytes([('Memory me', ['65', '66']), ('Little endian', ['*LSB', 'MSB']), ('Big endian', ['MSB', '*LSB'])], title='Option B: bytes 65, 66')) + """
B: little = 0x6665 = 26213, big = 0x6566 = 25958, fark 255 ✓.
Answer: **(B), (C)**""",
o=['0x0001', '0x6665', '0x0100', '0x4243'], a=[1, 2])

Q('ia21s1a', ISA, AM, 'GATE CSE 2021 Set 1', 2,
"""Consider the following instruction sequence where registers R1, R2 and R3 are general purpose and MEMORY[X] denotes the content at the memory location X.

| Instruction | Semantics | Instruction Size (bytes) |
|---|---|---|
| MOV R1, (5000) | R1 ← MEMORY[5000] | 4 |
| MOV R2, (R3) | R2 ← MEMORY[R3] | 4 |
| ADD R2, R1 | R2 ← R1 + R2 | 2 |
| MOV (R3), R2 | MEMORY[R3] ← R2 | 4 |
| INC R3 | R3 ← R3 + 1 | 2 |
| DEC R1 | R1 ← R1 − 1 | 2 |
| BNZ 1004 | Branch if not zero to the given absolute address | 2 |
| HALT | Stop | 1 |

Assume that the content of memory location 5000 is 10, and the content of the register R3 is 3000. The content of each of the memory locations from 3000 to 3010 is 50. The instruction sequence starts from the memory location 1000. All the numbers are in decimal format. Assume that the memory is byte addressable.
After the execution of the program, the content of memory location 3010 is ______.""",
"""1. Addresses: MOV R1 at 1000, MOV R2,(R3) at 1004 (loop start), ADD 1008, MOV 1010, INC 1014, DEC 1016, BNZ 1018, HALT 1020.
2. R1 = 10 se shuru, har loop me 1 kam → loop 10 baar chalega.
3. Har baar MEMORY[R3] badalta hai, phir R3 + 1.

| Loop | R3 (likha) | MEMORY[R3] naya | R1 baad me |
|---|---|---|---|
| 1 | 3000 | 50 + 10 = 60 | 9 |
| 2 | 3001 | 50 + 9 = 59 | 8 |
| ... | ... | ... | ... |
| 10 | 3009 | 50 + 1 = 51 | 0 → HALT |

4. 3010 tak R3 pahunchta hi nahi (R1 = 0 pe loop band) → value wahi 50.
Answer: **50**""", n=50)

# ---------------- 2020 ----------------
Q('ia20a', ISA, FMT, 'GATE CSE 2020', 2,
"""A processor has 64 registers and uses 16-bit instruction format. It has two types of instructions: I-type and R-type. Each I-type instruction contains an opcode, a register name, and a 4-bit immediate value. Each R-type instruction contains an opcode and two register names. If there are 8 distinct I-type opcodes, then the maximum number of distinct R-type opcodes is ______.""",
"""1. Register = 6 bits (64 registers).
2. I-type: opcode = 16 − 6 − 4 = 6 bits. R-type: opcode = 16 − 12 = 4 bits.
3. Expanding opcode: 4-bit prefix me 2⁴ = 16 patterns.
4. 8 I-type opcodes (6-bit) ko 8/2² = 2 prefix chahiye (har prefix se 4 I-type banti hain).
5. Bache 16 − 2 = 14 prefix → 14 R-type opcodes.
Check: 8 × 2⁶ × 2⁴ + x × 2⁶ × 2⁶ = 2¹⁶ → 8192 + 4096x = 65536 → x = 14.
""" + F(figs.fields([('Opcode', 4), ('Reg', 6), ('Reg', 6)], title='R-type')) + '\n' + F(figs.fields([('Opcode', 6), ('Reg', 6), ('Imm', 4)], title='I-type')) + """
Answer: **14**""", n=14)

Q('ia20b', ISA, DP, 'GATE CSE 2020', 1,
"""Consider the following data path diagram. (Single internal bus; PC, MAR, MDR, IR, registers R0-R2, and two ALU temp registers TEMP1 (ALU input) and TEMP2 (ALU output) all sit on the bus.)
Consider an instruction: R0 ← R1 + R2. The following steps are used to execute it over the given data path. Assume that PC is incremented appropriately. The subscripts r and w indicate read and write operations, respectively.
1. R2r, TEMP1r, ALUadd, TEMP2w
2. R1r, TEMP1w
3. PCr, MARw, MEMr
4. TEMP2r, R0w
5. MDRr, IRw
Which one of the following is the correct order of execution of the above steps?""",
"""1. Pehle fetch: PC → MAR, memory read (3), phir MDR → IR (5).
2. Execute: R1 bus pe aake TEMP1 me (2). Phir R2 bus pe, TEMP1 ke saath add, result TEMP2 me (1).
3. TEMP2 → R0 (4).
""" + F(figs.flow(['3: PC → MAR, memory read', '5: MDR → IR (fetch done)', '2: R1 → TEMP1', '1: TEMP1 + R2 → TEMP2', '4: TEMP2 → R0'], w=250)) + """
Order: 3, 5, 2, 1, 4.
Answer: **(C)**""",
o=['2, 1, 4, 5, 3', '1, 2, 4, 3, 5', '3, 5, 2, 1, 4', '3, 5, 1, 2, 4'], a=2)

# ---------------- 2018 / 2017 / 2016 / 2015 / 2014 ----------------
Q('ia18a', ISA, FMT, 'GATE CSE 2018', 2,
"""A processor has 16 integer registers (R0, R1, ..., R15) and 64 floating point registers (F0, F1, ..., F63). It uses a 2-byte instruction format. There are four categories of instructions: Type-1, Type-2, Type-3, and Type-4. Type-1 category consists of four instructions, each with 3 integer register operands (3Rs). Type-2 category consists of eight instructions, each with 2 floating point register operands (2Fs). Type-3 category consists of fourteen instructions, each with one integer register operand and one floating point register operand (1R+1F). Type-4 category consists of N instructions, each with a floating point register operand (1F).
The maximum value of N is ______.""",
"""1. Integer register = 4 bits, float register = 6 bits, total patterns = 2¹⁶ = 65536.
2. Har instruction jitne bit patterns kha jaati hai = 2^(operand bits):

| Type | Count | Operand bits | Patterns used |
|---|---|---|---|
| 1 (3R) | 4 | 12 | 4 × 4096 = 16384 |
| 2 (2F) | 8 | 12 | 8 × 4096 = 32768 |
| 3 (1R+1F) | 14 | 10 | 14 × 1024 = 14336 |
| Total | | | 63488 |

3. Bache = 65536 − 63488 = 2048. Type-4 ek instruction 2⁶ = 64 patterns leti hai.
4. N = 2048 / 64 = 32.
Answer: **32**""", n=32)

Q('ia17s1a', ISA, AM, 'GATE CSE 2017 Set 1', 1,
"""Consider the C struct defined below:
The base address of student is available in register R1. The field student.grade can be accessed efficiently using""",
"""1. marks[100] = 100 × 4 = 400 bytes, isliye grade ka offset = 400 (fixed).
2. Address = R1 + 400 → base + constant offset → index/displacement mode X(R1), ek hi instruction me.
3. (R1)+ aur −(R1) R1 ko badal dete hain aur sirf element-size se chalte hain; register direct R1 ki value ko hi operand maanta hai.
4. 400 aaram se 16-bit 2's complement me aata hai (−32768 se 32767).
Answer: **(D)**""",
o=['Post-increment addressing mode, (R1)+', 'Pre-decrement addressing mode, −(R1)', 'Register direct addressing mode, R1', "Index addressing mode, X(R1), where X is an offset represented in 2's complement 16-bit representation"], a=3,
code="struct data {\n    int marks[100];\n    char grade;\n    int cnumber;\n};\nstruct data student;")

Q('ia17s1b', ISA, AM, 'GATE CSE 2017 Set 1', 2,
"""Consider a RISC machine where each instruction is exactly 4 bytes long. Conditional and unconditional branch instructions use PC-relative addressing mode with Offset specified in bytes to the target location of the branch instruction. Further the Offset is always with respect to the address of the next instruction in the program sequence. Consider the following instruction sequence:

| Instr. No. | Instruction |
|---|---|
| i: | add R2, R3, R4 |
| i+1: | sub R5, R6, R7 |
| i+2: | cmp R1, R9, R10 |
| i+3: | beq R1, Offset |

If the target of the branch instruction is i, then the decimal value of the Offset is ______.""",
"""1. Maan lo i ka address = A. Har instruction 4 bytes.

| Instruction | Address |
|---|---|
| i | A |
| i+1 | A + 4 |
| i+2 | A + 8 |
| i+3 (beq) | A + 12 |
| next (i+4) | A + 16 |

2. Offset next instruction se naapte hain: target − next = A − (A + 16) = −16.
Answer: **−16**""", n=-16)

Q('ia16s2a', ISA, FMT, 'GATE CSE 2016 Set 2', 1,
"""A processor has 40 distinct instructions and 24 general purpose registers. A 32-bit instruction word has an opcode, two register operands and an immediate operand. The number of bits available for the immediate operand field is ______.""",
"""1. Opcode: 40 → ⌈log₂ 40⌉ = 6 bits.
2. Register: 24 → 5 bits, do registers → 10 bits.
3. Immediate = 32 − 6 − 10 = 16.
""" + F(figs.fields([('Opcode', 6), ('R', 5), ('R', 5), ('Immediate', 16)], hl=['Immediate'])) + """
Answer: **16**""", n=16)

Q('ia16s2b', ISA, FMT, 'GATE CSE 2016 Set 2', 2,
"""Consider a processor with 64 registers and an instruction set of size twelve. Each instruction has five distinct fields, namely, opcode, two source register identifiers, one destination register identifier, and a twelve-bit immediate value. Each instruction must be stored in memory in a byte-aligned fashion. If a program has 100 instructions, the amount of memory (in bytes) consumed by the program text is ______.""",
"""1. Opcode: 12 → 4 bits. Teen registers × 6 bits = 18. Immediate = 12.
2. Total = 4 + 18 + 12 = 34 bits.
3. Byte-aligned → 34 bits ke liye 5 bytes (40 bits) lagte hain.
4. 100 instructions × 5 = 500 bytes.
""" + F(figs.fields([('Op', 4), ('Src1', 6), ('Src2', 6), ('Dst', 6), ('Imm', 12), ('pad', 6)], hl=['pad'])) + """
Answer: **500**""", n=500)

Q('ia15s1a', ISA, FMT, 'GATE CSE 2015 Set 1', 1,
"""For computers based on three-address instruction formats, each address field can be used to specify which of the following:
(S1) A memory operand
(S2) A processor register
(S3) An implied accumulator register""",
"""1. Address field me jo bhi likha ho wo explicit operand hota hai: memory address (S1) ya register (S2).
2. Implied accumulator ka matlab hi hai ki uska naam field me nahi likha jaata (one-address machines me) → S3 nahi.
Answer: **(A) Either S1 or S2**""",
o=['Either S1 or S2', 'Either S2 or S3', 'Only S2 and S3', 'All of S1, S2 and S3'], a=0)

Q('ia15s2a', ISA, AM, 'GATE CSE 2015 Set 2', 2,
"""Consider a processor with byte-addressable memory. Assume that all registers, including Program Counter (PC) and Program Status Word (PSW), are of size two bytes. A stack in the main memory is implemented from memory location (0100)₁₆ and it grows upward. The stack pointer (SP) points to the top element of the stack. The current value of SP is (016E)₁₆. The CALL instruction is of two words, the first word is the op-code and the second word is the starting address of the subroutine (one word = 2 bytes). The CALL instruction is implemented as follows:
• Store the current value of PC in the stack
• Store the value of PSW register in the stack
• Load the starting address of the subroutine in PC
The content of PC just before the fetch of a CALL instruction is (5FA0)₁₆. After execution of the CALL instruction, the value of the stack pointer is""",
"""1. Stack upar badhta hai aur SP top element pe point karta hai → har push: SP = SP + 2, phir likho.
2. Do push (PC, PSW), har ek 2 bytes:

| Step | SP |
|---|---|
| Shuru | 016E |
| Push PC | 0170 |
| Push PSW | 0172 |

3. PC me subroutine address load karne se SP nahi badalta. (5FA0 sirf distractor hai.)
Answer: **(D) (0172)₁₆**""",
o=['(016A)₁₆', '(016C)₁₆', '(0170)₁₆', '(0172)₁₆'], a=3)

Q('ia14s1a', ISA, FMT, 'GATE CSE 2014 Set 1', 1,
"""A machine has a 32-bit architecture, with 1-word long instructions. It has 64 registers, each of which is 32 bits long. It needs to support 45 instructions, which have an immediate operand in addition to two register operands. Assuming that the immediate operand is an unsigned integer, the maximum value of the immediate operand is ______.""",
"""1. Opcode: 45 → 6 bits. Do registers: 2 × 6 = 12 bits.
2. Immediate = 32 − 6 − 12 = 14 bits.
3. Unsigned max = 2¹⁴ − 1 = 16383.
""" + F(figs.fields([('Opcode', 6), ('R', 6), ('R', 6), ('Immediate', 14)], hl=['Immediate'])) + """
Answer: **16383**""", n=16383)

Q('ia14s1b', ISA, FMT, 'GATE CSE 2014 Set 1', 2,
"""Consider two processors P₁ and P₂ executing the same instruction set. Assume that under identical conditions, for the same input, a program running on P₂ takes 25% less time but incurs 20% more CPI (clock cycles per instruction) as compared to the program running on P₁. If the clock frequency of P₁ is 1 GHz, then the clock frequency of P₂ (in GHz) is ______.""",
"""1. Time T = IC × CPI / f. Instruction count same.
2. T₂ = 0.75 T₁ aur CPI₂ = 1.2 CPI₁.
3. 0.75 × (CPI₁/f₁) = 1.2 × CPI₁/f₂ → f₂ = (1.2 / 0.75) f₁ = 1.6 × 1 GHz.

| | P₁ | P₂ |
|---|---|---|
| CPI | c | 1.2c |
| Time | T | 0.75T |
| Frequency | 1 GHz | 1.6 GHz |

Answer: **1.6**""", n=1.6, tol=0.01)

Q('ia11a', ISA, AM, 'GATE CSE 2011', 1,
"""Consider a hypothetical processor with an instruction of type LW R1, 20(R2), which during execution reads a 32-bit word from memory and stores it in a 32-bit register R1. The effective address of the memory location is obtained by the addition of a constant 20 and the contents of register R2. Which of the following best reflects the addressing mode implemented by this instruction for the operand in memory?""",
"""1. EA = constant (20) + register (R2).
2. Register + constant offset = base/index (displacement) addressing.
3. Immediate me operand khud constant hota, register addressing me memory hi nahi, scaled me index × scale hota.
Answer: **(D) Base Indexed Addressing**""",
o=['Immediate Addressing', 'Register Addressing', 'Register Indirect Scaled Addressing', 'Base Indexed Addressing'], a=3)

# ---------------- 2008 ----------------
Q('ia08a', ISA, AM, 'GATE CSE 2008', 2,
"""Which of the following is/are true of the auto-increment addressing mode?
I. It is useful in creating self-relocating code.
II. If it is included in an Instruction Set Architecture, then an additional ALU is required for effective address calculation.
III. The amount of increment depends on the size of the data item accessed.""",
"""| Statement | Sahi/Galat | Kyun |
|---|---|---|
| I | Galat | Self-relocating code PC-relative mode se banta hai |
| II | Galat | Increment ke liye alag ALU zaroori nahi |
| III | Sahi | Byte pe +1, 4-byte word pe +4 |

Answer: **(C) III only**""",
o=['I only', 'II only', 'III only', 'II and III only'], a=2)

Q('ia08b', ISA, AM, 'GATE CSE 2008', 2,
"""Which of the following must be true for the RFE (Return From Exception) instruction on a general purpose processor?
I. It must be a trap instruction
II. It must be a privileged instruction
III. An exception cannot be allowed to occur during execution of an RFE instruction""",
"""1. RFE kernel mode se user mode me wapas jaata hai aur PSW/PC restore karta hai → user isse chala de toh protection toot jaaye → privileged (II sahi).
2. Isse trap jaisa hi implement karte hain (mode switch ke saath control transfer) → I bhi maana gaya.
3. RFE ke beech exception aaya toh saved state (return address, PSW) bigad jaayega → III sahi.
GATE Overflow aur examside dono ka answer D. Kuch log I ko debatable maante hain, par key D hi hai.
Answer: **(D) I, II and III only**""",
o=['I only', 'II only', 'I and II only', 'I, II and III only'], a=3)

# ---------------- 2007 (linked) ----------------
PROG = """| Instruction | Operation | Instruction size (no. of words) |
|---|---|---|
| MOV R1, (3000) | R1 ← M[3000] | 2 |
| LOOP: MOV R2, (R3) | R2 ← M[R3] | 1 |
| ADD R2, R1 | R2 ← R1 + R2 | 1 |
| MOV (R3), R2 | M[R3] ← R2 | 1 |
| INC R3 | R3 ← R3 + 1 | 1 |
| DEC R1 | R1 ← R1 − 1 | 1 |
| BNZ LOOP | Branch on not zero | 2 |
| HALT | Stop | 1 |

Assume that the content of memory location 3000 is 10 and the content of the register R3 is 2000. The content of each of the memory locations from 2000 to 2010 is 100. The program is loaded from the memory location 1000. All the numbers are in decimal."""
Q('ia07a', ISA, AM, 'GATE CSE 2007', 2,
"""Consider the following program segment. Here R1, R2 and R3 are the general purpose registers.
""" + PROG + """
Assume that the memory is word addressable. The number of memory references for accessing the data in executing the program completely is""",
"""1. Sirf data references gino (instruction fetch nahi).
2. MOV R1, (3000): 1 read.
3. Loop R1 = 10 se 1 tak → 10 baar. Har baar MOV R2,(R3) = 1 read, MOV (R3),R2 = 1 write.

| Part | References |
|---|---|
| MOV R1, (3000) | 1 |
| Loop: 10 × (1 read + 1 write) | 20 |
| Total | 21 |

Answer: **(D) 21**""", o=['10', '11', '20', '21'], a=3)

Q('ia07b', ISA, AM, 'GATE CSE 2007', 2,
"""Consider the following program segment. Here R1, R2 and R3 are the general purpose registers.
""" + PROG + """
Assume that the memory is word addressable. After the execution of this program, the content of memory location 2010 is""",
"""1. Loop 10 baar: M[2000] se M[2009] tak likha jaata hai (R3 = 2000 ... 2009).
2. Dasvi baar ke baad R1 = 0 → BNZ nahi kudta → HALT. R3 = 2010 ho gaya par likha nahi gaya.

| R3 | Naya M[R3] |
|---|---|
| 2000 | 100 + 10 = 110 |
| 2001 | 100 + 9 = 109 |
| ... | ... |
| 2009 | 100 + 1 = 101 |
| 2010 | kabhi nahi likha → 100 |

Answer: **(A) 100**""", o=['100', '101', '102', '110'], a=0)

Q('ia07c', ISA, AM, 'GATE CSE 2007', 2,
"""Consider the following program segment. Here R1, R2 and R3 are the general purpose registers.
""" + PROG + """
Assume that the memory is byte addressable and the word size is 32 bits. If an interrupt occurs during the execution of the instruction "INC R3", what return address will be pushed on to the stack?""",
"""1. Word = 4 bytes. Addresses:

| Instruction | Words | Address |
|---|---|---|
| MOV R1, (3000) | 2 | 1000-1007 |
| MOV R2, (R3) | 1 | 1008-1011 |
| ADD R2, R1 | 1 | 1012-1015 |
| MOV (R3), R2 | 1 | 1016-1019 |
| INC R3 | 1 | 1020-1023 |
| DEC R1 | 1 | 1024-1027 |

2. Interrupt chalti hui instruction (INC R3) poori hone ke baad liya jaata hai → return address = agli instruction DEC R1 = 1024.
Answer: **(C) 1024**""", o=['1005', '1020', '1024', '1040'], a=2)

Q('ia06a', ISA, FMT, 'GATE CSE 2006', 1,
"""A CPU has 24-bit instructions. A program starts at address 300 (in decimal). Which one of the following is a legal program counter (all values in decimal)?""",
"""1. 24 bits = 3 bytes. Byte-addressable memory me har instruction 3 aage.
2. Legal PC = 300 + 3k → (PC − 300) 3 se divisible hona chahiye.

| Option | PC − 300 | 3 se divisible? |
|---|---|---|
| 400 | 100 | ✗ |
| 500 | 200 | ✗ |
| 600 | 300 | ✓ |
| 700 | 400 | ✗ |

Answer: **(C) 600**""", o=['400', '500', '600', '700'], a=2)

Q('ia06b', ISA, FMT, 'GATE CSE 2006', 2,
"""Consider a new instruction named branch-on-bit-set (mnemonic bbs). The instruction "bbs reg, pos, label" jumps to label if bit in position pos of register operand reg is one. A register is 32 bits wide and the bits are numbered 0 to 31, bit in position 0 being the least significant. Consider the following emulation of this instruction on a processor that does not have bbs implemented.
`temp ← reg & mask`
`Branch to label if temp is non-zero`
The variable temp is a temporary register. For correct emulation, the variable mask must be generated by""",
"""1. Mask me sirf bit 'pos' = 1 chahiye, baaki sab 0. Tab AND sirf usi bit ko bachata hai.
2. 0x1 << pos bilkul yahi banata hai.

| Option | Mask kaisa | Sahi? |
|---|---|---|
| 0x1 << pos | sirf bit pos = 1 | ✓ |
| 0xffffffff << pos | pos se upar saare 1 | ✗ |
| pos | pos ki value ke bits | ✗ |
| 0xf | bit 0-3 | ✗ |

Answer: **(A) mask ← 0x1 << pos**""",
o=['mask ← 0x1 << pos', 'mask ← 0xffffffff << pos', 'mask ← pos', 'mask ← 0xf'], a=0)

# ---------------- 2005 / 2004 / 2003 / 2002 / 2001 / 2000 ----------------
Q('ia05a', ISA, AM, 'GATE CSE 2005', 2,
"""Consider a three word machine instruction
`ADD A[R0], @B`
The first operand (destination) "A[R0]" uses indexed addressing mode with R0 as the index register. The second operand (source) "@B" uses indirect addressing mode. A and B are memory addresses residing at the second and the third words, respectively. The first word of the instruction specifies the opcode, the index register designation and the source and destination addressing modes. During execution of ADD instruction, the two operands are added and stored in the destination (first operand).
The number of memory cycles needed during the execution cycle of the instruction is""",
"""Execution cycle (fetch ke baad; A aur B instruction ke andar aa chuke):

| Kaam | Memory cycles |
|---|---|
| Destination operand M[A + R0] padho | 1 |
| @B: pehle M[B] padho (address milta hai) | 1 |
| Phir us address se source operand padho | 1 |
| Result M[A + R0] me likho | 1 |
| Total | 4 |

Answer: **(B) 4**""", o=['3', '4', '5', '6'], a=1)

Q('ia05b', ISA, AM, 'GATE CSE 2005', 2,
"""Match each of the high level language statements given on the left hand side with the most natural addressing mode from those listed on the right hand side.

| Statement | Addressing mode |
|---|---|
| 1. A[I] = B[J]; | a. Indirect addressing |
| 2. while (*A++); | b. Indexed addressing |
| 3. int temp = *x; | c. Autoincrement |""",
"""| Statement | Kyun | Mode |
|---|---|---|
| A[I] = B[J] | base + index | b. Indexed |
| while (*A++) | padho, phir pointer aage | c. Autoincrement |
| temp = *x | x me address, wahan se value | a. Indirect |

Answer: **(C) (1, b), (2, c), (3, a)**""",
o=['(1, c), (2, b), (3, a)', '(1, a), (2, c), (3, b)', '(1, b), (2, c), (3, a)', '(1, a), (2, b), (3, c)'], a=2)

PROG4 = """| Instruction | Operation | Instruction size (no. of words) |
|---|---|---|
| MOV R1, 5000 | R1 ← M[5000] | 2 |
| MOV R2, (R1) | R2 ← M[(R1)] | 1 |
| ADD R2, R3 | R2 ← R2 + R3 | 1 |
| MOV 6000, R2 | M[6000] ← R2 | 2 |
| HALT | Machine halts | 1 |"""
Q('ia04b', ISA, AM, 'GATE CSE 2004', 2,
"""Consider the following program segment for a hypothetical CPU having three user registers R1, R2 and R3.
""" + PROG4 + """
Consider that the memory is byte addressable with size 32 bits, and the program has been loaded starting from memory location 1000 (decimal). If an interrupt occurs while the CPU has been halted after executing the HALT instruction, the return address (in decimal) saved in the stack will be""",
"""1. Word = 32 bits = 4 bytes.

| Instruction | Words | Address |
|---|---|---|
| MOV R1, 5000 | 2 | 1000-1007 |
| MOV R2, (R1) | 1 | 1008-1011 |
| ADD R2, R3 | 1 | 1012-1015 |
| MOV 6000, R2 | 2 | 1016-1023 |
| HALT | 1 | 1024-1027 |

2. HALT execute ho chuka, PC ab agli location pe → 1028. Interrupt yahi save karega.
Answer: **(D) 1028**""", o=['1007', '1020', '1024', '1028'], a=3)

Q('ia04c', ISA, AM, 'GATE CSE 2004', 2,
"""Consider the following program segment for a hypothetical CPU having three user registers R1, R2 and R3.
""" + PROG4 + """
Let the clock cycles required for various operations be as follows:
Register to/from memory transfer: 3 clock cycles
ADD with both operands in register: 1 clock cycle
Instruction fetch and decode: 2 clock cycles per word
The total number of clock cycles required to execute the program is""",
"""| Instruction | Fetch + decode | Execute | Total |
|---|---|---|---|
| MOV R1, 5000 (2 words) | 4 | 3 (memory read) | 7 |
| MOV R2, (R1) (1 word) | 2 | 3 (memory read) | 5 |
| ADD R2, R3 (1 word) | 2 | 1 | 3 |
| MOV 6000, R2 (2 words) | 4 | 3 (memory write) | 7 |
| HALT (1 word) | 2 | 0 | 2 |
| Program | | | 24 |

Answer: **(B) 24**""", o=['29', '24', '23', '20'], a=1)

PROG3 = """MOV B, #0     ; B ← 0
     MOV C, #8     ; C ← 8
Z:   CMP C, #0     ; compare C with 0
     JZ X          ; jump to X if zero flag is set
     SUB C, #1     ; C ← C − 1
     RRC A, #1     ; right rotate A through carry by one bit. Thus:
                   ; if the initial values of A and the carry flag are a7...a0 and c0
                   ; respectively, their values after the execution of this
                   ; instruction will be c0a7...a1 and a0 respectively.
     JC Y          ; jump to Y if carry flag is set
     JMP Z         ; jump to Z
Y:   ADD B, #1     ; B ← B + 1
     JMP Z         ; jump to Z
X:"""
Q('ia03a', ISA, AM, 'GATE CSE 2003', 2,
"""Consider the following assembly language program for a hypothetical processor. A, B, and C are 8-bit registers. The meanings of various instructions are shown as comments.
Which of the following instructions when inserted at location X will ensure that the value of register A after program execution is the same as its initial value?""",
"""1. RRC "through carry" hai: A ke 8 bits + carry = 9-bit ring.
2. Loop 8 baar RRC karta hai (C = 8 → 0). 9-bit ring 9 rotation me wapas wahi banti hai.
3. X pe ek aur RRC A, #1 daalo → 9 rotations → A aur carry dono shuruaati value pe.

| Rotations | A |
|---|---|
| 0 | a7 a6 ... a0 (carry c0) |
| 8 | a0 c0 a7 ... a2... (bits khisak gaye) |
| 9 | a7 ... a0 (wapas, carry c0) |

4. NOP pe A 8-rotated hi rahega; left rotate se 7 ka effect; ADD toh value hi badal dega.
Answer: **(A) RRC A, #1**""",
o=['RRC A, #1', 'NOP ; no operation', 'LRC A, #1 ; left rotate A through carry flag by one bit', 'ADD A, #1'], a=0, code=PROG3)

Q('ia03b', ISA, AM, 'GATE CSE 2003', 2,
"""Consider the following assembly language program for a hypothetical processor. A, B, and C are 8-bit registers. The meanings of various instructions are shown as comments.
If the initial value of register A is A0, the value of register B after the program execution will be""",
"""1. Loop 8 baar chalta hai (C = 8, 7, ..., 1).
2. Har RRC me A ka sabse right bit carry me jaata hai: pehle a0, phir a1, ..., a7.
3. Carry = 1 hua toh JC Y → B + 1.
4. Toh B = a0 + a1 + ... + a7 = A0 me 1 wale bits ki ginti.
Example: A0 = 1011 0010 → 4 ones → B = 4.
Answer: **(B) the number of 1 bits in A0**""",
o=['the number of 0 bits in A0', 'the number of 1 bits in A0', 'A0', '8'], a=1, code=PROG3)

Q('ia04a', ISA, AM, 'GATE CSE 2004', 1,
"""Which of the following addressing modes are suitable for program relocation at run time?
1. Absolute addressing
2. Based addressing
3. Relative addressing
4. Indirect addressing""",
"""| Mode | Relocation pe | Suitable? |
|---|---|---|
| Absolute | fixed address, badalna padega | ✗ |
| Based | sirf base register badlo | ✓ |
| Relative (PC) | offset same rehta hai | ✓ |
| Indirect | memory me rakha absolute address badalna padega | ✗ |

Answer: **(C) 2 and 3**""", o=['1 and 4', '1 and 2', '2 and 3', '1, 2 and 4'], a=2)

Q('ia02a', ISA, FMT, 'GATE CSE 2002', 1,
"""Which of the following is not a form of memory?""",
"""1. Instruction cache, instruction register aur TLB teeno data store karte hain (storage hain).
2. Opcode instruction ka ek field hai (kya operation karna hai), khud storage nahi.
Answer: **(C) Instruction opcode**""",
o=['Instruction cache', 'Instruction register', 'Instruction opcode', 'Translation look aside buffer'], a=2)

Q('ia02b', ISA, AM, 'GATE CSE 2002', 1,
"""In absolute addressing mode""",
"""| Mode | Instruction me kya |
|---|---|
| Immediate | operand khud |
| Absolute (direct) | operand ka address |
| Register indirect | address wala register |
| Implied | kuch nahi, operand implicit |

Answer: **(B) the address of the operand is inside the instruction**""",
o=['the operand is inside the instruction', 'the address of the operand is inside the instruction', 'the register containing the address of the operand is specified inside the instruction', 'the location of the operand is implicit'], a=1)

Q('ia01a', ISA, AM, 'GATE CSE 2001', 2,
"""Which is the most appropriate match for the items in the first column with the items in the second column?

| First column | Second column |
|---|---|
| X. Indirect Addressing | I. Array implementation |
| Y. Indexed Addressing | II. Writing relocatable code |
| Z. Base Register Addressing | III. Passing array as parameter |""",
"""| Mode | Use | Kyun |
|---|---|---|
| X. Indirect | III. Array as parameter | function ko array ka address (pointer) milta hai |
| Y. Indexed | I. Array implementation | base + index i |
| Z. Base register | II. Relocatable code | sirf base register badlo |

Answer: **(A) (X, III), (Y, I), (Z, II)**""",
o=['(X, III), (Y, I), (Z, II)', '(X, II), (Y, III), (Z, I)', '(X, III), (Y, II), (Z, I)', '(X, I), (Y, III), (Z, II)'], a=0)

Q('ia00a', ISA, AM, 'GATE CSE 2000', 1,
"""The most appropriate matching for the following pairs

| | |
|---|---|
| X: Indirect addressing | 1: Loops |
| Y: Immediate addressing | 2: Pointers |
| Z: Auto decrement addressing | 3: Constants |

is""",
"""| Mode | Use |
|---|---|
| X. Indirect | 2. Pointers (address ka address) |
| Y. Immediate | 3. Constants (value instruction me) |
| Z. Auto decrement | 1. Loops (counter/pointer har baar ghatta hai) |

Answer: **(C) X–2, Y–3, Z–1**""",
o=['X–3, Y–2, Z–1', 'X–1, Y–3, Z–2', 'X–2, Y–3, Z–1', 'X–3, Y–1, Z–2'], a=2)

Q('ia98a', ISA, AM, 'GATE CSE 1998', 1,
"""Which of the addressing modes permits relocation without any change whatsoever in the code?""",
"""1. PC-relative: address = PC + offset. Poora program kahin bhi shift ho, target aur instruction ke beech ka fark same → code bilkul nahi badalta.
2. Base register me bhi relocation hota hai, par base register ko reload karna padta hai.
3. Indirect aur indexed me absolute addresses badalne padte hain.
Answer: **(D) PC relative addressing**""",
o=['Indirect addressing', 'Indexed addressing', 'Base register addressing', 'PC relative addressing'], a=3)

Q('ia95a', ISA, FMT, 'GATE CSE 1995', 1,
"""Which of the following statements is true?""",
"""| Option | Sahi/Galat |
|---|---|
| ROM read/write | Galat, read-only |
| PC last executed instruction pe | Galat, PC agli instruction ka address rakhta hai |
| Stack LIFO | Sahi |
| Saari instructions flags badalti hain | Galat, MOV/JMP jaisi nahi badalti |

Answer: **(C) Stack works on the principle of LIFO**""",
o=['ROM is a Read/Write memory', 'PC points to the last instruction that was executed', 'Stack works on the principle of LIFO', 'All instructions affect the flags'], a=2)

Q('ia90a', ISA, FMT, 'GATE CSE 1990', 1,
"""State whether the following statement is TRUE or FALSE:
The flags are affected when conditional CALL or JUMP instructions are executed.""",
"""1. Conditional CALL/JUMP flags ko sirf padhte hain (condition check ke liye).
2. Ye koi flag set/reset nahi karte.
Answer: **(B) FALSE**""",
o=['TRUE', 'FALSE'], a=1)

# ---------------- data path figure questions ----------------
def _dp():
    A = figs._arrow; T = figs._txt
    regs = [('PC', 10, 60), ('MAR', 80, 60), ('MDR', 150, 60), ('Rn / GPRs', 220, 80), ('S', 320, 50)]
    body = '<rect x="10" y="4" width="470" height="18" rx="6" class="ns"/>' + T(245, 13, 'Internal bus', 'tb ts')
    for lab, x, w in regs:
        c = 'h' if lab == 'S' else 'n'
        body += f'<rect x="{x}" y="60" width="{w}" height="34" rx="8" class="{c}"/>' + T(x + w / 2, 77, lab, 'tb ts')
        if lab == 'MDR': body += A(x + w / 2, 60, x + w / 2, 23, 'e', 'ar', 0, 0, 7) + A(x + w / 2 + 8, 23, x + w / 2 + 8, 60, 'e', 'ar', 0, 0, 7)
        else: body += A(x + w / 2, 23, x + w / 2, 60, 'e', 'ar', 0, 0, 7)
    body += '<rect x="320" y="130" width="110" height="40" rx="8" class="n"/>' + T(375, 150, 'ALU', 'tb ts') + A(345, 94, 345, 130, 'e', 'ar', 0, 0, 7)
    body += '<path d="M430 150H455V24" class="e"/><path d="M455 23l-4 9h8z" class="ar"/>' + T(462, 90, 'ALU out', 'tm ts', 'start')
    body += '<rect x="80" y="140" width="130" height="34" rx="8" class="ns"/>' + T(145, 157, 'Memory bus', 'tb ts') + A(110, 94, 110, 140, 'e', 'ar', 0, 0, 7) + A(180, 140, 180, 94, 'e', 'ar', 0, 0, 7)
    return figs._svg(530, 184, body)
DPFIG = _dp()
Q('ia05c', ISA, DP, 'GATE CSE 2005', 2,
"""Consider the following data path of a CPU. (Figure, text me: ek single internal bus; PC, MAR, MDR, general purpose registers, ALU ka input latch S aur ALU ka output sab isi bus se jude hain. Memory address MAR se jaata hai aur data alag memory bus se MDR me aata hai.)
The ALU, the bus and all the registers in the data path are of identical size. All operations including incrementation of the PC and the GPRs are to be carried out in the ALU. Two clock cycles are needed for memory read operation – the first one for loading address in the MAR and the next one for loading data from the memory bus into the MDR.
The instruction "call Rn, sub" is a two word instruction. Assuming that PC is incremented during the fetch cycle of the first word of the instruction, its register transfer interpretation is
`Rn ← PC + 1;`
`PC ← M[PC];`
The minimum number of CPU clock cycles needed during the execution cycle of this instruction is""",
DPFIG.join(['```svg\n', '\n```\n']) + """1. Fetch ke baad PC doosre word (sub ka address) pe hai.
2. Bus ek cycle me ek value le jaati hai, par wo value ek saath kai registers me load ho sakti hai.

| Cycle | Kaam |
|---|---|
| 1 | PC bus pe → MAR aur S dono me load |
| 2 | ALU: S + 1 → Rn; saath me memory M[PC] → MDR (memory bus alag) |
| 3 | MDR bus pe → PC |

3. Isse kam nahi ho sakta: MAR cycle 1 me bharega, data cycle 2 me MDR me aayega, PC tabhi cycle 3 me bhar sakta hai.
Answer: **(B) 3**""", o=['2', '3', '4', '5'], a=1)

Q('ia01b', ISA, DP, 'GATE CSE 2001', 2,
"""Consider the following data path of a simple non-pipelined CPU. The registers A, B, A1, A2, MDR, the bus and the ALU are 8-bit wide. SP and MAR are 16-bit registers. The MUX is of size 8 × (2:1) and the DEMUX is of size 8 × (1:2). Each memory operation takes 2 CPU clock cycles and uses MAR (Memory Address Register) and MDR (Memory Data Register). SP can be decremented locally.
(Figure, text me: 8-bit bus; 16-bit SP ke do 8-bit hisse MUX ke through bus pe aate hain, aur bus se DEMUX ke through MAR ke do 8-bit hisson me jaate hain.)
The CPU instruction "push r", where r = A or B, has the specification
`M[SP] ← r`
`SP ← SP − 1`
How many CPU clock cycles are needed to execute the "push r" instruction?""",
"""1. Bus sirf 8-bit hai, SP aur MAR 16-bit → SP ko MAR me do baar me bhejna padega.

| Cycle | Kaam |
|---|---|
| 1 | MAR_low ← SP_low (MUX/DEMUX) |
| 2 | MAR_high ← SP_high |
| 3 | MDR ← r |
| 4-5 | Memory write (2 cycles); isi beech SP − 1 locally |

2. Total = 2 + 1 + 2 = 5.
Answer: **(D) 5**""", o=['2', '3', '4', '5'], a=3)

# ---------------- control unit ----------------
Q('cu18a', CU, 'Hardwired control', 'GATE CSE 2018', 1,
"""Consider the following processor design characteristics.
I. Register-to-register arithmetic operations only
II. Fixed-length instruction format
III. Hardwired control unit
Which of the characteristics above are used in the design of a RISC processor?""",
"""| Characteristic | RISC me? |
|---|---|
| Sirf register-register ALU ops (load-store) | Haan |
| Fixed-length instructions (decode aasaan, pipelining) | Haan |
| Hardwired control (simple instructions, tez) | Haan |

Answer: **(D) I, II and III**""",
o=['I and II only', 'II and III only', 'I and III only', 'I, II and III'], a=3)

Q('cu97a', CU, 'Horizontal vs vertical microcode', 'GATE CSE 1997', 1,
"""A micro instruction is to be designed to specify
(a) none or one of the three micro operations of one kind and
(b) none or upto six micro operations of another kind
The minimum number of bits in the micro-instruction is""",
"""1. (a): ek waqt me sirf ek (ya koi nahi) → 4 states → encode karo: 2 bits.
2. (b): chhe me se koi bhi combination ek saath ho sakta hai → 2⁶ cases → har micro-op ka ek bit: 6 bits.
3. Total = 2 + 6 = 8.

| Field | States | Bits |
|---|---|---|
| (a) none / 1 of 3 | 4 | 2 (encoded) |
| (b) any subset of 6 | 64 | 6 (horizontal) |

Answer: **(C) 8**""", o=['9', '5', '8', 'None of the above'], a=2)

Q('cu13a', CU, 'Microprogrammed control', 'GATE CSE 2013', 2,
"""Consider the following sequence of micro-operations.
`MBR ← PC`
`MAR ← X`
`PC ← Y`
`Memory ← MBR`
Which one of the following is a possible operation performed by this sequence?""",
"""1. MBR ← PC: chalte program ka PC (return address) save karne ke liye uthaya.
2. MAR ← X, Memory ← MBR: PC ko memory me fixed jagah X pe likha.
3. PC ← Y: control naye address Y pe → service routine.
4. Return address save karke fixed routine pe jaana = interrupt service shuru karna.
Answer: **(D) Initiation of interrupt service**""",
o=['Instruction fetch', 'Operand fetch', 'Conditional branch', 'Initiation of interrupt service'], a=3)

Q('cu04a', CU, 'Microprogrammed control', 'GATE CSE 2004', 2,
"""The microinstructions stored in the control memory of a processor have a width of 26 bits. Each microinstruction is divided into three fields: a micro-operation field of 13 bits, a next address field (X), and a MUX select field (Y). There are 8 status bits in the inputs of the MUX.
How many bits are there in the X and Y fields, and what is the size of the control memory in number of words?""",
"""1. MUX 8 status bits me se ek chunta hai → select = log₂ 8 = 3 bits → Y = 3.
2. X = 26 − 13 − 3 = 10 bits.
3. Next address 10 bits → control memory = 2¹⁰ = 1024 words.
""" + F(figs.fields([('Micro-operations', 13), ('X: next address', 10), ('Y: MUX sel', 3)], hl=['Y: MUX sel'])) + """
Answer: **(A) 10, 3, 1024**""", o=['10, 3, 1024', '8, 5, 256', '5, 8, 2048', '10, 3, 512'], a=0)

Q('cu02a', CU, 'Horizontal vs vertical microcode', 'GATE CSE 2002', 2,
"""Horizontal microprogramming""",
"""Horizontal: har control signal ka apna bit.

| Statement | Sahi? |
|---|---|
| Decoder nahi chahiye (bit seedha signal) | ✓ |
| Vertical se lambi microinstruction | ✓ |
| Har control signal ka ek bit | ✓ |

Teeno sahi.
Answer: **(D) all of the above**""",
o=['does not require use of signal decoders', 'results in larger sized microinstructions than vertical microprogramming', 'uses one bit for each control signal', 'all of the above'], a=3)

Q('cu01a', CU, 'Horizontal vs vertical microcode', 'GATE CSE 2001', 2,
"""Arrange the following configuration for CPU in decreasing order of operating speeds: Hard wired control, Vertical microprogramming, Horizontal microprogramming.""",
"""1. Hardwired: seedha logic, control memory nahi → sabse tez.
2. Horizontal: microinstruction ke bits hi signals, decode nahi → beech me.
3. Vertical: encoded fields, decoder ka extra delay → sabse dheema.
""" + F(figs.flow(['Hardwired (sabse tez)', 'Horizontal microprogramming', 'Vertical microprogramming (sabse dheema)'], w=280)) + """
Answer: **(B) Hard wired, Horizontal, Vertical**""",
o=['Hard wired, Vertical, Horizontal', 'Hard wired, Horizontal, Vertical', 'Horizontal, Vertical, Hard wired', 'Vertical, Horizontal, Hard wired'], a=1)

Q('cu99a', CU, 'Hardwired control', 'GATE CSE 1999', 2,
"""The main difference(s) between a CISC and a RISC processor is/are that a RISC processor typically""",
"""| Point | RISC |
|---|---|
| Instructions | kam aur simple |
| Addressing modes | kam |
| Registers | zyada (load-store ke liye) |
| Control | simple instructions → hardwired aasaan |

Chaaron RISC ki pehchaan hain.
Answer: **(A), (B), (C), (D)**""",
o=['has fewer instructions', 'has fewer addressing modes', 'has more registers', 'is easier to implement using hard-wired control logic'], a=[0, 1, 2, 3])

# ---------------- I/O (2020, listed in ISA chapter) ----------------
Q('io20a', IO, 'Interrupts', 'GATE CSE 2020', 1,
"""Consider the following statements.
I. Daisy chaining is used to assign priorities in attending interrupts.
II. When a device raises a vectored interrupt, the CPU does polling to identify the source of the interrupt.
III. In polling, the CPU periodically checks the status bits to know if any device needs its attention.
IV. During DMA, both the CPU and DMA controller can be bus masters at the same time.
Which of the above statements is/are TRUE?""",
"""| Statement | Sahi/Galat | Kyun |
|---|---|---|
| I | Sahi | Chain me CPU ke paas wala device pehle |
| II | Galat | Vectored interrupt khud apna address/vector deta hai, polling nahi |
| III | Sahi | Polling = CPU baar baar status dekhta hai |
| IV | Galat | Ek waqt me bus ka master ek hi |

Answer: **(D) I and III only**""",
o=['I and IV only', 'I and II only', 'III only', 'I and III only'], a=3)
