"""Batch 4 (plan day 23 Dec): COA pipelining.
Source list: examside COA chapter 'Pipelining' (45) + practicepyq 'Instruction Pipelining' (2012-2026, 29).
Answers checked with examside explanation, GATE Overflow, and own working / small simulations."""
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
def ROW(lab, start, cells):
    return (lab, {start + k: c for k, c in enumerate(cells)})
P = 'coa-pipe'
SPD, HAZ, FWD, BR = 'Speedup and throughput', 'Structural, data, control hazards', 'Forwarding and stalls', 'Branch penalty'

# ================= 2026 =================
Q('pp26s1a', P, HAZ, 'GATE CSE 2026 Set 1', 1,
"""Which one of the following dependencies among the register operands of different instructions can cause a data hazard in a pipelined processor?""",
"""| Dependency | Matlab | Hazard? |
|---|---|---|
| Read-after-read | dono sirf padhte hain | Kabhi nahi |
| Read-after-write | baad wala, pehle wale ka result padhta hai | Haan, true dependency (RAW) |
| Write-after-read | naam ka takraav (anti) | In-order pipeline me nahi |
| Write-after-write | naam ka takraav (output) | In-order pipeline me nahi |

WAR/WAW sirf out-of-order execution me dikkat dete hain, aur renaming se hat jaate hain. Asli data hazard RAW hai.
Answer: **(B) Read-after-write**""",
o=['Read-after-read', 'Read-after-write', 'Write-after-read', 'Write-after-write'], a=1)

Q('pp26s1b', P, HAZ, 'GATE CSE 2026 Set 1', 2,
"""The EX stage of a pipelined processor performs the memory read operations for LOAD instructions, and the operations for the arithmetic and logic instructions. Let t denote the time taken by the EX stage to perform the operation for an instruction. For each instruction type, the values of t and M (the number of instructions of that type in a sequence of 100 instructions for a program P) are given below. The duration of the pipeline clock cycle is 1 nanosecond. Assume that the latch time for the interstage buffers in the pipeline is negligible.

| Instruction | t (in nanoseconds) | M |
|---|---|---|
| LOAD | 1.8 | 15 |
| IMUL | 1.5 | 10 |
| IDIV | 2.5 | 5 |
| FADD | 1.7 | 10 |
| FSUB | 1.7 | 5 |
| FMUL | 2.8 | 15 |
| FDIV | 3.2 | 5 |
| All other instructions | Less than 1.0 | 35 |

When program P is executed, the number of clock cycles for which the pipeline is stalled due to structural hazards in the EX stage is ____ (answer in integer).""",
"""Clock = 1 ns. Jo instruction EX me ⌈t⌉ cycles leti hai, wo EX ko ⌈t⌉ − 1 extra cycles pakad ke rakhti hai → peeche wali instructions utne cycle rukti hain.

| Instruction | ⌈t⌉ | Stall per instr | M | Stalls |
|---|---|---|---|---|
| LOAD | 2 | 1 | 15 | 15 |
| IMUL | 2 | 1 | 10 | 10 |
| IDIV | 3 | 2 | 5 | 10 |
| FADD | 2 | 1 | 10 | 10 |
| FSUB | 2 | 1 | 5 | 5 |
| FMUL | 3 | 2 | 15 | 30 |
| FDIV | 4 | 3 | 5 | 15 |
| Others | 1 | 0 | 35 | 0 |

Total = **95**
Answer: **95**""", n=95)

Q('pp26s2a', P, SPD, 'GATE CSE 2026 Set 2', 2,
"""A non-pipelined instruction execution unit that operates at 1.6 GHz clock takes an average of 5 clock cycles to execute an instruction. The unit was redesigned as a pipelined unit to achieve an average throughput of one instruction per clock cycle. However, due to pipeline overheads, the clock frequency of the pipelined design is limited to 1.2 GHz. During the execution of a program on the pipelined design, 30% of the instructions incur a stall of 2 clock cycles due to pipeline hazards. The speed-up of the pipelined design over the non-pipelined design for this program is ____ (rounded off to two decimal places). (1 G = 10^9)""",
"""| Design | CPI | Clock | Time per instruction |
|---|---|---|---|
| Non-pipelined | 5 | 1.6 GHz | 5 / 1.6 = 3.125 ns |
| Pipelined | 1 + 0.3 × 2 = 1.6 | 1.2 GHz | 1.6 / 1.2 = 1.333 ns |

Speedup = 3.125 / 1.333 = **2.34**
Answer: **2.34**""", n=2.34, tol=0.01)

# ================= 2025 =================
Q('pp25s2a', P, SPD, 'GATE CSE 2025 Set 2', 2,
"""A 5-stage instruction pipeline has stage delays of 180, 250, 150, 170, and 250, respectively, in nanoseconds. The delay of an inter-stage latch is 10 nanoseconds. Assume that there are no pipeline stalls due to branches and other hazards. The time taken to process 1000 instructions in microseconds is ____. (Rounded off to two decimal places)""",
"""1. Clock = sabse slow stage + latch = 250 + 10 = 260 ns.
2. k stages, n instructions → (k + n − 1) cycles = 5 + 1000 − 1 = 1004.
3. Time = 1004 × 260 ns = 261040 ns = **261.04 µs**.

Answer: **261.04**""", n=261.04, tol=0.01)

Q('pp25s2b', P, SPD, 'GATE CSE 2025 Set 2', 2,
"""An application executes 6.4 × 10^8 number of instructions in 6.3 seconds. There are four types of instructions, the details of which are given in the table. The duration of a clock cycle in nanoseconds is ____. (Rounded off to one decimal place)

| Instruction type | Clock cycles required per instruction (CPI) | Number of instructions executed |
|---|---|---|
| Branch | 2 | 2.25 × 10^8 |
| Load | 5 | 1.20 × 10^8 |
| Store | 4 | 1.65 × 10^8 |
| Arithmetic | 3 | 1.30 × 10^8 |""",
"""| Type | CPI × count (× 10^8) |
|---|---|
| Branch | 2 × 2.25 = 4.5 |
| Load | 5 × 1.20 = 6.0 |
| Store | 4 × 1.65 = 6.6 |
| Arithmetic | 3 × 1.30 = 3.9 |
| Total cycles | 21 × 10^8 |

Clock = 6.3 s / (21 × 10^8) = 3 × 10^-9 s = **3.0 ns**
Answer: **3.0**""", n=3.0, tol=0.05)

# ================= 2024 =================
Q('pp24s2a', P, HAZ, 'GATE CSE 2024 Set 2', 1,
"""An instruction format has the following structure:
Instruction Number: Opcode destination reg, source reg-1, source reg-2
Consider the following sequence of instructions to be executed in a pipelined processor:
I1: DIV R3, R1, R2
I2: SUB R5, R3, R4
I3: ADD R3, R5, R6
I4: MUL R7, R3, R8
Which of the following statements is/are TRUE?""",
"""| Instr | Likhta | Padhta |
|---|---|---|
| I1 | R3 | R1, R2 |
| I2 | R5 | R3, R4 |
| I3 | R3 | R5, R6 |
| I4 | R7 | R3, R8 |

| Option | Sahi? | Kyun |
|---|---|---|
| A. RAW on R3, I1 → I2 | ✓ | I1 likhta, I2 padhta |
| B. WAR on R3, I1 → I3 | ✗ | I1 R3 padhta hi nahi (likhta hai); I1-I3 me WAW hai |
| C. RAW on R3, I2 → I3 | ✗ | I3 R3 padhta nahi; I2-I3 me RAW R5 pe hai (aur WAR R3 pe) |
| D. WAW on R3, I3 → I4 | ✗ | I4 R3 padhta hai → RAW |

Answer: **(A) only**""",
o=['There is a RAW dependency on R3 between I1 and I2', 'There is a WAR dependency on R3 between I1 and I3', 'There is a RAW dependency on R3 between I2 and I3', 'There is a WAW dependency on R3 between I3 and I4'], a=[0])

Q('pp24s2b', P, SPD, 'GATE CSE 2024 Set 2', 2,
"""A non-pipelined instruction execution unit operating at 2 GHz takes an average of 6 cycles to execute an instruction of a program P. The unit is then redesigned to operate on a 5-stage pipeline at 2 GHz. Assume that the ideal throughput of the pipelined unit is 1 instruction per cycle. In the execution of program P, 20% instructions incur an average of 2 cycles stall due to data hazards and 20% instructions incur an average of 3 cycles stall due to control hazards. The speedup (rounded off to one decimal place) obtained by the pipelined design over the non-pipelined design is ____.""",
"""Clock same hai, to sirf CPI compare karo.
Pipelined CPI = 1 + 0.2 × 2 + 0.2 × 3 = 1 + 0.4 + 0.6 = 2.
Speedup = 6 / 2 = **3.0**

Answer: **3**""", n=3.0, tol=0.1)

Q('pp24s1a', P, FWD, 'GATE CSE 2024 Set 1', 1,
"""Consider a 5-stage pipelined processor with Instruction Fetch (IF), Instruction Decode (ID), Execute (EX), Memory Access (MEM), and Register Writeback (WB) stages. Which of the following statements about forwarding is/are CORRECT?""",
"""| Option | Sahi? | Kyun |
|---|---|---|
| A. Result source stage se baad wali instr ke destination stage ko | ✓ | Forwarding ki definition yahi hai |
| B. MEM ka output next instr ke EX input ko | ✓ | MEM/WB → EX ka bypass path hota hai |
| C. Forwarding sab stalls nahi rok sakta | ✓ | Load-use me 1 stall phir bhi lagta hai |
| D. Extra hardware nahi chahiye | ✗ | Bypass paths aur muxes lagte hain |

Answer: **(A), (B), (C)**""",
o=['In a pipelined execution, forwarding means the result from a source stage of an earlier instruction is passed on to the destination stage of a later instruction', 'In forwarding, data from the output of the MEM stage can be passed on to the input of the EX stage of the next instruction', 'Forwarding cannot prevent all pipeline stalls.', 'Forwarding does not require any extra hardware to retrieve the data from the pipeline stages.'], a=[0, 1, 2])

Q('pp24s1b', P, SPD, 'GATE CSE 2024 Set 1', 2,
"""The baseline execution time of a program on a 2 GHz single core machine is 100 nanoseconds (ns). The code corresponding to 90% of the execution time can be fully parallelized. The overhead for using an additional core is 10 ns when running on a multicore system. Assume that all cores in the multicore system run their share of the parallelized code for an equal amount of time. The number of cores that minimize the execution time of the program is ____.""",
"""N cores pe time T(N) = 10 (serial) + 90 / N (parallel) + 10 (N − 1) (overhead).

| N | 10 + 90/N + 10(N−1) |
|---|---|
| 1 | 100 |
| 2 | 10 + 45 + 10 = 65 |
| 3 | 10 + 30 + 20 = 60 |
| 4 | 10 + 22.5 + 30 = 62.5 |

Minimum N = 3 pe (derivative: 90/N² = 10 → N = 3).
Answer: **3**""", n=3)

# ================= 2023 =================
Q('pp23a', P, SPD, 'GATE CSE 2023', 1,
"""Consider a 3-stage pipelined processor having a delay of 10 ns (nanoseconds), 20 ns, and 14 ns, for the first, second, and the third stages, respectively. Assume that there is no other delay and the processor does not suffer from any pipeline hazards. Also assume that one instruction is fetched every cycle. The total execution time for executing 100 instructions on this processor is ____ ns.""",
"""Clock = max(10, 20, 14) = 20 ns. Cycles = 3 + 100 − 1 = 102.
Time = 102 × 20 = **2040 ns**.

Answer: **2040**""", n=2040)

# ================= 2022 =================
Q('pp22a', P, BR, 'GATE CSE 2022', 2,
"""A processor X1 operating at 2 GHz has a standard 5-stage RISC instruction pipeline having a base CPI (cycles per instruction) of one without any pipeline hazards. For a given program P that has 30% branch instructions, control hazards incur 2 cycles stall for every branch. A new version of the processor X2 operating at same clock frequency has an additional branch predictor unit (BPU) that completely eliminates stalls for correctly predicted branches. There is neither any savings nor any additional stalls for wrong predictions. There are no structural hazards and data hazards for X1 and X2. If the BPU has a prediction accuracy of 80%, the speed up (rounded off to two decimal places) obtained by X2 over X1 in executing P is ____.""",
"""| Processor | CPI |
|---|---|
| X1 | 1 + 0.3 × 2 = 1.6 |
| X2 (sirf galat predictions stall) | 1 + 0.3 × 0.2 × 2 = 1.12 |

Clock same → speedup = 1.6 / 1.12 = **1.43**
Answer: **1.43**""", n=1.43, tol=0.01)

# ================= 2021 =================
Q('pp21s1a', P, SPD, 'GATE CSE 2021 Set 1', 2,
"""A five-stage pipeline has stage delays of 150, 120, 150, 160 and 140 nanoseconds. The registers that are used between the pipeline stages have a delay of 5 nanoseconds each. The total time to execute 100 independent instructions on this pipeline, assuming there are no pipeline stalls, is ____ nanoseconds.""",
"""Clock = 160 + 5 = 165 ns. Cycles = 5 + 100 − 1 = 104.
Time = 104 × 165 = **17160 ns**.

Answer: **17160**""", n=17160)

Q('pp21s2a', P, FWD, 'GATE CSE 2021 Set 2', 2,
"""Consider a pipelined processor with 5 stages, Instruction Fetch (IF), Instruction Decode (ID), Execute (EX), Memory Access (MEM), and Write Back (WB). Each stage of the pipeline, except the EX stage, takes one cycle. Assume that the ID stage merely decodes the instruction and the register read is performed in the EX stage. The EX stage takes one cycle for ADD instruction and two cycles for MUL instruction. Ignore pipeline register latencies.
Consider the following sequence of 8 instructions:
ADD, MUL, ADD, MUL, ADD, MUL, ADD, MUL
Assume that every MUL instruction is data-dependent on the ADD instruction just before it and every ADD instruction (except the first ADD) is data-dependent on the MUL instruction just before it. The speedup defined as follows.
Speedup = (Execution time without operand forwarding) / (Execution time with operand forwarding)
The Speedup achieved in executing the given instruction sequence on the pipelined processor (rounded to 2 decimal places) is ____.""",
"""Har instruction pichhli wali pe depend hai.

| | Agli instr ka EX kab shuru |
|---|---|
| Forwarding ke saath | pichhli ka EX khatam hote hi agle cycle |
| Bina forwarding | pichhli ka WB ho jaane ke baad wale cycle (register EX me padha jaata hai) |

1. Forwarding: EX ek ke baad ek, ADD 1 + MUL 2 → 4 pairs × 3 = 12 EX cycles, shuru cycle 3 se → aakhri EX cycle 14, MEM 15, WB 16 → **16 cycles**.
2. Bina forwarding: har baar EX ke baad MEM, WB ka intezaar (2 cycles extra) → 7 dependencies × 2 = 14 extra → 16 + 14 = **30 cycles**.

Speedup = 30 / 16 = **1.875** (official range 1.87 to 1.88)
Answer: **1.875**""", n=1.875, tol=0.006)

# ================= 2020 =================
Q('pp20a', P, SPD, 'GATE CSE 2020', 2,
"""Consider a non-pipelined processor operating at 2.5 GHz. It takes 5 clock cycles to complete an instruction. You are going to make a 5-stage pipeline out of this processor. Overheads associated with pipelining force you to operate the pipelined processor at 2 GHz. In a given program, assume that 30% are memory instructions, 60% are ALU instructions and the rest are branch instructions. 5% of the memory instructions cause stalls of 50 clock cycles each due to cache misses and 50% of the branch instructions cause stalls of 2 cycles each. Assume that there are no stalls associated with the execution of ALU instructions. For this program, the speedup achieved by the pipelined processor over the non-pipelined processor (round off to 2 decimal places) is ____.""",
"""| Part | Value |
|---|---|
| Non-pipelined time | 5 / 2.5 GHz = 2 ns |
| Memory stalls | 0.30 × 0.05 × 50 = 0.75 |
| Branch stalls | 0.10 × 0.5 × 2 = 0.10 |
| Pipelined CPI | 1 + 0.75 + 0.10 = 1.85 |
| Pipelined time | 1.85 / 2 GHz = 0.925 ns |

Speedup = 2 / 0.925 = **2.16**
Answer: **2.16**""", n=2.16, tol=0.01)

# ================= 2018 =================
Q('pp18a', P, SPD, 'GATE CSE 2018', 2,
"""The instruction pipeline of a RISC processor has the following stages: Instruction Fetch (IF), Instruction Decode (ID), Operand Fetch (OF), Perform Operation (PO) and Writeback (WB). The IF, ID, OF and WB stages take 1 clock cycle each for every instruction. Consider a sequence of 100 instructions. In the PO stage, 40 instructions take 3 clock cycles each, 35 instructions take 2 clock cycles each, and the remaining 25 instructions take 1 clock cycle each. Assume that there are no data hazards and no control hazards. The number of clock cycles required for completion of execution of the sequence of instructions is ____.""",
"""PO hi rukawat hai. Instructions PO me ek ke baad ek jaati hain:
1. PO ka kul samay = 40 × 3 + 35 × 2 + 25 × 1 = 120 + 70 + 25 = 215 cycles.
2. Pehli instruction ko PO tak pahunchne me 3 cycles (IF, ID, OF), aur aakhri ka WB 1 cycle.
3. Total = 3 + 215 + 1 = **219**.

Answer: **219**""", n=219)

# ================= 2017 =================
Q('pp17s1a', P, SPD, 'GATE CSE 2017 Set 1', 2,
"""Instruction execution in a processor is divided into 5 stages, Instruction Fetch (IF), Instruction Decode (ID), Operand Fetch (OF), Execute (EX), and Write Back (WB). These stages take 5, 4, 20, 10 and 3 nanoseconds (ns) respectively. A pipelined implementation of the processor requires buffering between each pair of consecutive stages with a delay of 2 ns. Two pipelined implementations of the processor are contemplated:
(i) a naive pipeline implementation (NP) with 5 stages and
(ii) an efficient pipeline (EP) where the OF stage is divided into stages OF1 and OF2 with execution times of 12 ns and 8 ns respectively.
The speedup (correct to two decimal places) achieved by EP over NP in executing 20 independent instructions with no hazards is ____.""",
"""| Design | Stages | Clock | Cycles (k + n − 1) | Time |
|---|---|---|---|---|
| NP | 5 | 20 + 2 = 22 ns | 5 + 19 = 24 | 528 ns |
| EP | 6 | 12 + 2 = 14 ns | 6 + 19 = 25 | 350 ns |

Speedup = 528 / 350 = **1.51**
Answer: **1.51**""", n=1.51, tol=0.01)

# ================= 2016 =================
Q('pp16s1a', P, SPD, 'GATE CSE 2016 Set 1', 2,
"""The stage delays in a 4-stage pipeline are 800, 500, 400 and 300 picoseconds. The first stage (with delay 800 picoseconds) is replaced with a functionally equivalent design involving two stages with respective delays 600 and 350 picoseconds. The throughput increase of the pipeline is ____ percent.""",
"""Throughput = 1 / clock, clock = sabse slow stage.
Pehle clock 800 ps. Baad me stages 600, 350, 500, 400, 300 → clock 600 ps.
Increase = (1/600 − 1/800) / (1/800) = 800/600 − 1 = **33.33%**

Answer: **33.33**""", n=33.33, tol=0.5)

Q('pp16s2a', P, SPD, 'GATE CSE 2016 Set 2', 2,
"""Suppose the functions F and G can be computed in 5 and 3 nanoseconds by functional units UF and UG, respectively. Given two instances of UF and two instances of UG, it is required to implement the computation F(G(Xi)) for 1 ≤ i ≤ 10. Ignoring all other delays, the minimum time required to complete this computation is ____ nanoseconds.""",
"""1. 10 F kaam, 2 UF → 5 round × 5 ns = 25 ns F ke liye kam se kam.
2. Pehla G (3 ns) khatam hone se pehle koi F shuru nahi ho sakta.
3. G tez hain (2 UG, har 3 ns me 2 results), to har F round ke liye input pehle hi taiyaar milta hai.

| Time (ns) | UG1, UG2 | UF1, UF2 |
|---|---|---|
| 0-3 | G1, G2 | - |
| 3-8 | G3..G4 | F1, F2 |
| 8-13 | ... | F3, F4 |
| 13-18 | ... | F5, F6 |
| 18-23 | | F7, F8 |
| 23-28 | | F9, F10 |

Total = 3 + 25 = **28 ns**
Answer: **28**""", n=28)

Q('pp16s2b', P, SPD, 'GATE CSE 2016 Set 2', 2,
"""Consider a 3 GHz (gigahertz) processor with a three-stage pipeline and stage latencies τ1, τ2, and τ3 such that τ1 = 3τ2/4 = 2τ3. If the longest pipeline stage is split into two pipeline stages of equal latency, the new frequency is ____ GHz, ignoring delays in the pipeline registers.""",
"""1. τ2 = 4τ1/3, τ3 = τ1/2 → sabse lamba τ2. 3 GHz → τ2 = 1/3 ns.
2. τ1 = 3τ2/4 = 0.25 ns, τ3 = 0.125 ns.
3. τ2 ke do hisse: 1/6 ns each. Ab sabse lamba τ1 = 0.25 ns.
4. Naya frequency = 1 / 0.25 ns = **4 GHz**.

Answer: **4**""", n=4)

# ================= 2015 =================
Q('pp15s3a', P, SPD, 'GATE CSE 2015 Set 3', 2,
"""Consider the following reservation table for a pipeline having three stages S1, S2 and S3.

| Stage | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| S1 | X | | | | X |
| S2 | | X | | X | |
| S3 | | | X | | |

The minimum average latency (MAL) is ____.""",
"""1. Forbidden latencies = ek hi stage ke do X ke beech ke faasle: S1 → 4, S2 → 2. Forbidden set {2, 4}.
2. Allowed: 1, 3, 5 aur usse zyada.
3. Har baar 3 ke gap pe naya task: 3, 6, 9 ... kabhi 2 ya 4 ka faasla nahi banta → latency 3 baar baar chal sakti hai.
4. Latency 1 lene pe agla 1 bhi lena pade to 2 ban jaata hai (forbidden), isliye (1, 5) jaisa cycle → average 3.

MAL = **3**
Note: table GATE Overflow wale figure se likha hai; examside pe sirf image thi.
Answer: **3**""", n=3)

Q('pp15s3b', P, HAZ, 'GATE CSE 2015 Set 3', 2,
"""Consider the following code sequence having five instructions I1 to I5. Each of these instructions has the following format.
OP Ri, Rj, Rk
where operation OP is performed on contents of registers Rj and Rk and the result is stored in register Ri.
I1: ADD R1, R2, R3
I2: MUL R7, R1, R3
I3: SUB R4, R1, R5
I4: ADD R3, R2, R4
I5: MUL R7, R8, R9
Consider the following three statements:
S1: There is an anti-dependence between instructions I2 and I5.
S2: There is an anti-dependence between instructions I2 and I4.
S3: Within an instruction pipeline an anti-dependence always creates one or more stalls.
Which one of the above statements is/are correct?""",
"""Anti-dependence (WAR) = pehli instruction jo register padhti hai, baad wali usi me likhti hai.

| Statement | Sahi? | Kyun |
|---|---|---|
| S1 | ✗ | I2 aur I5 dono R7 me likhte hain → output (WAW) dependence |
| S2 | ✓ | I2 R3 padhta hai, I4 R3 me likhta hai → WAR |
| S3 | ✗ | In-order pipeline me WAR koi stall nahi deta |

Answer: **(B) Only S2 is true**""",
o=['Only S1 is true', 'Only S2 is true', 'Only S1 and S3 are true', 'Only S2 and S3 are true'], a=1)

Q('pp15s1a', P, SPD, 'GATE CSE 2015 Set 1', 2,
"""Consider a non-pipelined processor with a clock rate of 2.5 gigahertz and average cycles per instruction of four. The same processor is upgraded to a pipelined processor with five stages; but due to the internal pipeline delay, the clock speed is reduced to 2 gigahertz. Assume that there are no stalls in the pipeline. The speed up achieved in this pipelined processor is ____.""",
"""Non-pipelined: 4 / 2.5 GHz = 1.6 ns per instruction.
Pipelined (CPI 1): 1 / 2 GHz = 0.5 ns.
Speedup = 1.6 / 0.5 = **3.2**

Answer: **3.2**""", n=3.2, tol=0.01)

Q('pp15s2a', P, FWD, 'GATE CSE 2015 Set 2', 2,
"""Consider the sequence of machine instructions given below:
MUL R5, R0, R1
DIV R6, R2, R3
ADD R7, R5, R6
SUB R8, R7, R4
In the above sequence, R0 to R8 are general purpose registers. In the instructions shown, the first register stores the result of the operation performed on the second and the third registers. This sequence of instructions is to be executed in a pipelined instruction processor with the following 4 stages: (1) Instruction Fetch and Decode (IF), (2) Operand Fetch (OF), (3) Perform Operation (PO) and (4) Write back the Result (WB). The IF, OF and WB stages take 1 clock cycle each for any instruction. The PO stage takes 1 clock cycle for ADD or SUB instruction, 3 clock cycles for MUL instruction and 5 clock cycles for DIV instruction. The pipelined processor uses operand forwarding from the PO stage to the OF stage. The number of clock cycles taken for the execution of the above sequence of instructions is ____.""",
"""PO ek hi unit hai (ek waqt me ek instruction). Forwarding se result PO khatam hote hi agli instruction ke PO ke kaam aa jaata hai.
""" + F(figs.pipeline([
    ROW('MUL', 1, ['IF', 'OF', '*PO', '*PO', '*PO', 'WB']),
    ROW('DIV', 2, ['IF', 'OF', '–', '–', '*PO', '*PO', '*PO', '*PO', '*PO', 'WB']),
    ROW('ADD', 3, ['IF', 'OF'] + ['–'] * 6 + ['*PO', 'WB']),
    ROW('SUB', 4, ['IF', 'OF'] + ['–'] * 6 + ['*PO', 'WB'])]), 'Lal = stall. DIV ka PO cycle 6-10, ADD ka 11, SUB ka 12, aakhri WB 13') + """
Answer: **13**""", n=13)

# ================= 2014 =================
Q('pp14s1a', P, SPD, 'GATE CSE 2014 Set 1', 2,
"""Consider a 6-stage instruction pipeline, where all stages are perfectly balanced. Assume that there is no cycle-time overhead of pipelining. When an application is executing on this 6-stage pipeline, the speedup achieved with respect to non-pipelined execution if 25% of the instructions incur 2 pipeline stall cycles is ____.""",
"""Non-pipelined: har instruction 6 cycles (balanced stages, overhead nahi).
Pipelined CPI = 1 + 0.25 × 2 = 1.5.
Speedup = 6 / 1.5 = **4**

Answer: **4**""", n=4)

Q('pp14s3a', P, SPD, 'GATE CSE 2014 Set 3', 1,
"""Consider the following processors (ns stands for nanoseconds). Assume that the pipeline registers have zero latency.
P1: Four-stage pipeline with stage latencies 1 ns, 2 ns, 2 ns, 1 ns.
P2: Four-stage pipeline with stage latencies 1 ns, 1.5 ns, 1.5 ns, 1.5 ns.
P3: Five-stage pipeline with stage latencies 0.5 ns, 1 ns, 1 ns, 0.6 ns, 1 ns.
P4: Five-stage pipeline with stage latencies 0.5 ns, 0.5 ns, 1 ns, 1 ns, 1.1 ns.
Which processor has the highest peak clock frequency?""",
"""Clock period = sabse lambi stage.

| Processor | Max stage | Frequency |
|---|---|---|
| P1 | 2 ns | 0.5 GHz |
| P2 | 1.5 ns | 0.67 GHz |
| P3 | 1 ns | 1 GHz |
| P4 | 1.1 ns | 0.91 GHz |

Answer: **(C) P3**""",
o=['P1', 'P2', 'P3', 'P4'], a=2)

Q('pp14s3b', P, BR, 'GATE CSE 2014 Set 3', 2,
"""An instruction pipeline has five stages, namely, instruction fetch (IF), instruction decode and register fetch (ID/RF), instruction execution (EX), memory access (MEM), and register writeback (WB) with stage latencies 1 ns, 2.2 ns, 2 ns, 1 ns, and 0.75 ns, respectively (ns stands for nanoseconds). To gain in terms of frequency, the designers have decided to split the ID/RF stage into three stages (ID, RF1, RF2) each of latency 2.2/3 ns. Also, the EX stage is split into two stages (EX1, EX2) each of latency 1 ns. The new design has a total of eight pipeline stages. A program has 20% branch instructions which execute in the EX stage and produce the next instruction pointer at the end of the EX stage in the old design and at the end of the EX2 stage in the new design. The IF stage stalls after fetching a branch instruction until the next instruction pointer is computed. All instructions other than the branch instruction have an average CPI of one in both the designs. The execution times of this program on the old and the new design are P and Q nanoseconds, respectively. The value of P/Q is ____.""",
"""| Design | Clock | Branch kaunsi stage me resolve | Stall | CPI | Time per instr |
|---|---|---|---|---|---|
| Old (5 stage) | 2.2 ns | EX = stage 3 | 2 | 1 + 0.2 × 2 = 1.4 | 3.08 ns |
| New (8 stage) | 1 ns | EX2 = stage 6 | 5 | 1 + 0.2 × 5 = 2 | 2 ns |

P / Q = 3.08 / 2 = **1.54**
Answer: **1.54**""", n=1.54, tol=0.01)

# ================= 2013 =================
Q('pp13a', P, BR, 'GATE CSE 2013', 2,
"""Consider an instruction pipeline with five stages without any branch prediction: Fetch Instruction (FI), Decode Instruction (DI), Fetch Operand (FO), Execute Instruction (EI) and Write Operand (WO). The stage delays for FI, DI, FO, EI and WO are 5 ns, 7 ns, 10 ns, 8 ns and 6 ns, respectively. There are intermediate storage buffers after each stage and the delay of each buffer is 1 ns. A program consisting of 12 instructions I1, I2, I3, ..., I12 is executed in this pipelined processor. Instruction I4 is the only branch instruction and its branch target is I9. If the branch is taken during the execution of this program, the time (in ns) needed to complete the program is""",
"""1. Clock = 10 + 1 = 11 ns.
2. I4 ka EI cycle 4 + 3 = 7 me khatam → I9 ka fetch cycle 8 me (I5-I7 jo aaye the, flush).
3. I9, I10, I11, I12 → I12 ka fetch cycle 11, 5 stages → khatam cycle 15.
4. Time = 15 × 11 = **165 ns**.

| Instr | Fetch cycle | Finish cycle |
|---|---|---|
| I1 | 1 | 5 |
| I4 (branch) | 4 | 8 |
| I9 | 8 | 12 |
| I12 | 11 | 15 |

Answer: **(B) 165**""",
o=['132', '165', '176', '328'], a=1)

# ================= 2012 =================
Q('pp12a', P, HAZ, 'GATE CSE 2012', 1,
"""Register renaming is done in pipelined processors""",
"""WAR aur WAW sirf naam ke takraav hain (asli data flow nahi). Alag physical register de do to ye hazards gayab. Isliye renaming hazards handle karne ke liye hai.

Answer: **(C) to handle certain kinds of hazards**""",
o=['as an alternative to register allocation at compile time', 'for efficient access to function parameters and local variables', 'to handle certain kinds of hazards', 'as part of address translation'], a=2)

# ================= 2011 =================
Q('pp11a', P, SPD, 'GATE CSE 2011', 2,
"""Consider an instruction pipeline with four stages (S1, S2, S3 and S4) each with combinational circuit only. The pipeline registers are required between each stage and at the end of the last stage. Delays for the stages and for the pipeline registers are as given in the figure:
(Figure: S1 = 5 ns, S2 = 6 ns, S3 = 11 ns, S4 = 8 ns; each pipeline register = 1 ns.)
What is the approximate speed up of the pipeline in steady state under ideal conditions when compared to the corresponding non-pipeline implementation?""",
"""Non-pipelined (sirf combinational) = 5 + 6 + 11 + 8 = 30 ns per instruction.
Pipelined clock = 11 + 1 = 12 ns (steady state me har 12 ns ek instruction).
Speedup = 30 / 12 = **2.5**

Answer: **(B) 2.5**""",
o=['4.0', '2.5', '1.1', '3.0'], a=1)

# ================= 2010 =================
Q('pp10a', P, FWD, 'GATE CSE 2010', 2,
"""A 5-stage pipelined processor has Instruction Fetch (IF), Instruction Decode (ID), Operand Fetch (OF), Perform Operation (PO) and Write Operand (WO) stages. The IF, ID, OF and WO stages take 1 clock cycle each for any instruction. The PO stage takes 1 clock cycle for ADD and SUB instructions, 3 clock cycles for MUL instruction, and 6 clock cycles for DIV instruction respectively. Operand forwarding is used in the pipeline. What is the number of clock cycles needed to execute the following sequence of instructions?

| Instruction | Meaning of instruction |
|---|---|
| t0: MUL R2, R0, R1 | R2 ← R0 * R1 |
| t1: DIV R5, R3, R4 | R5 ← R3 / R4 |
| t2: ADD R2, R5, R2 | R2 ← R5 + R2 |
| t3: SUB R5, R2, R6 | R5 ← R2 − R6 |""",
"""PO ek waqt me ek hi instruction. Forwarding se result PO khatam hote hi agle PO ko.
""" + F(figs.pipeline([
    ROW('MUL', 1, ['IF', 'ID', 'OF', '*PO', '*PO', '*PO', 'WO']),
    ROW('DIV', 2, ['IF', 'ID', 'OF', '–', '–', '*PO', '*PO', '*PO', '*PO', '*PO', '*PO', 'WO']),
    ROW('ADD', 3, ['IF', 'ID', 'OF', '–', '–', '–', '–', '–', '–', '–', '*PO', 'WO']),
    ROW('SUB', 4, ['IF', 'ID', 'OF', '–', '–', '–', '–', '–', '–', '–', '*PO', 'WO'])]), 'DIV ka PO 7-12, ADD 13, SUB 14, aakhri WO 15') + """
Answer: **(B) 15**""",
o=['13', '15', '17', '19'], a=1)

# ================= 2009 =================
Q('pp09a', P, HAZ, 'GATE CSE 2009', 2,
"""Consider a 4 stage pipeline processor. The number of cycles needed by the four instructions I1, I2, I3, I4 in stages S1, S2, S3, S4 is shown below:

| | S1 | S2 | S3 | S4 |
|---|---|---|---|---|
| I1 | 2 | 1 | 1 | 1 |
| I2 | 1 | 3 | 2 | 2 |
| I3 | 2 | 1 | 1 | 3 |
| I4 | 1 | 2 | 2 | 2 |

What is the number of cycles needed to execute the following loop?
for (i = 1 to 2) {I1; I2; I3; I4;}""",
"""Har stage ek waqt me ek instruction. Instruction agle stage me tab jaati hai jab apna kaam khatam ho aur agla stage khaali ho.

| Instr | S1 | S2 | S3 | S4 |
|---|---|---|---|---|
| I1 | 1-2 | 3 | 4 | 5 |
| I2 | 3 | 4-6 | 7-8 | 9-10 |
| I3 | 4-5 | 7 | 9 | 11-13 |
| I4 | 6 | 8-9 | 10-11 | 14-15 |
| I1 | 7-8 | 10 | 12 | 16 |
| I2 | 9 | 11-13 | 14-15 | 17-18 |
| I3 | 10-11 | 14 | 16 | 19-21 |
| I4 | 12 | 15-16 | 17-18 | 22-23 |

Aakhri instruction cycle 23 pe khatam.
Answer: **(B) 23**""",
o=['16', '23', '28', '30'], a=1)

# ================= 2008 =================
Q('pp08a', P, HAZ, 'GATE CSE 2008', 2,
"""In an instruction execution pipeline, the earliest that the data TLB (Translation Lookaside Buffer) can be accessed is""",
"""Data TLB ko virtual address chahiye, aur wo address calculation se hi banta hai. Address poora bane bina translate nahi kar sakte.

Answer: **(C) after effective address calculation has completed**""",
o=['before effective address calculation has started', 'during effective address calculation', 'after effective address calculation has completed', 'after data cache lookup has completed'], a=2)

Q('pp08b', P, HAZ, 'GATE CSE 2008', 2,
"""Which of the following are NOT true in a pipelined processor?
I. Bypassing can handle all RAW hazards.
II. Register renaming can eliminate all register carried WAR hazards.
III. Control hazard penalties can be eliminated by dynamic branch prediction.""",
"""| Statement | Sach? | Kyun |
|---|---|---|
| I | ✗ | Load-use me bypass ke baad bhi 1 stall |
| II | ✓ | WAR naam ka takraav hai, renaming poora hata deta hai |
| III | ✗ | Prediction galat bhi hoti hai, penalty kam hoti hai, khatam nahi |

NOT true: I aur III.
Answer: **(B) I and III only**""",
o=['I and II only', 'I and III only', 'II and III only', 'I, II and III'], a=1)

Q('pp08c', P, HAZ, 'GATE CSE 2008', 2,
"""The use of multiple register windows with overlap causes a reduction in the number of memory accesses for
I. Function locals and parameters
II. Register saves and restores
III. Instruction fetches""",
"""1. Overlap wale windows me caller ke output registers hi callee ke input registers ban jaate hain → parameters aur locals memory (stack) me nahi jaate. I ✓
2. Window bhar jaane (overflow) pe save/restore ab bhi memory me hota hai, overlap ise khatam nahi karta. II ✗
3. Instruction fetch pe asar nahi. III ✗

GATE Overflow ka answer bhi I only.
Answer: **(A) I only**""",
o=['I only', 'II only', 'III only', 'I, II and III'], a=0)

Q('pp08d', P, BR, 'GATE CSE 2008', 2,
"""The following code is to run on a pipelined processor with one branch delay slot:
I1: ADD R2 ← R7 + R8
I2: SUB R4 ← R5 − R6
I3: ADD R1 ← R2 + R3
I4: STORE Memory[R4] ← R1
BRANCH to Label if R1 == 0
Which of the instructions I1, I2, I3 or I4 can legitimately occupy the delay slot without any other program modification?""",
"""Delay slot wali instruction branch ke baad chalegi. Usse branch condition (R1) ya baaki ka result nahi badalna chahiye.

| Instr | Delay slot me rakh sakte? | Kyun |
|---|---|---|
| I1 | ✗ | I3 ko R2 chahiye, I1 baad me chala to I3 ko galat R2 |
| I2 | ✗ | I4 ko R4 chahiye |
| I3 | ✗ | Branch R1 check karta hai, I3 R1 banata hai |
| I4 | ✓ | Koi register nahi badalta, branch ke baad chalna theek |

Answer: **(D) I4**""",
o=['I1', 'I2', 'I3', 'I4'], a=3)

Q('pp08e', P, BR, 'GATE CSE 2008', 2,
"""For all delayed conditional branch instructions, irrespective of whether the condition evaluates to true or false""",
"""Delayed branch ka matlab: branch ke turant baad memory me jo instruction hai (delay slot), wo hamesha chalti hai, condition kuch bhi ho.

Answer: **(A) The instruction following the conditional branch instruction in memory is executed**""",
o=['The instruction following the conditional branch instruction in memory is executed', 'The first instruction in the fall through path is executed', 'The first instruction in the taken path is executed', 'The branch takes longer to execute than any other instruction'], a=0)

# ================= 2007 =================
Q('pp07a', P, FWD, 'GATE CSE 2007', 2,
"""Consider a pipelined processor with the following four stages:
IF: Instruction Fetch
ID: Instruction Decode and Operand Fetch
EX: Execute
WB: Write Back
The IF, ID and WB stages take one clock cycle each to complete the operation. The number of clock cycles for the EX stage depends on the instruction. The ADD and SUB instructions need 1 clock cycle and the MUL instruction needs 3 clock cycles in the EX stage. Operand forwarding is used in the pipelined processor. What is the number of clock cycles taken to complete the following sequence of instructions?
ADD R2, R1, R0    R2 ← R0 + R1
MUL R4, R3, R2    R4 ← R3 * R2
SUB R6, R5, R4    R6 ← R5 − R4""",
"""""" + F(figs.pipeline([
    ROW('ADD', 1, ['IF', 'ID', '*EX', 'WB']),
    ROW('MUL', 2, ['IF', 'ID', '*EX', '*EX', '*EX', 'WB']),
    ROW('SUB', 3, ['IF', 'ID', '–', '–', '*EX', 'WB'])]), 'MUL ka EX 4-6; SUB ko R4 forwarding se cycle 7 me milta hai') + """
1. ADD ka result cycle 3 ke end pe → MUL ka EX cycle 4 se (forwarding).
2. MUL ka EX 4-6, SUB ka EX 7 (EX khaali bhi aur R4 bhi tab milta hai), WB 8.

Answer: **(B) 8**""",
o=['7', '8', '10', '14'], a=1)

# ================= 2006 =================
Q('pp06a', P, BR, 'GATE CSE 2006', 2,
"""A CPU has a five-stage pipeline and runs at 1 GHz frequency. Instruction fetch happens in the first stage of the pipeline. A conditional branch instruction computes the target address and evaluates the condition in the third stage of the pipeline. The processor stops fetching new instructions following a conditional branch until the branch outcome is known. A program executes 10^9 instructions out of which 20% are conditional branches. If each instruction takes one cycle to complete on average, the total execution time of the program is:""",
"""1. Branch stage 3 me resolve → uske baad 2 cycle fetch ruka (stall 2).
2. Average CPI = 1 + 0.2 × 2 = 1.4.
3. Time = 10^9 × 1.4 × 1 ns = **1.4 s**.

Answer: **(C) 1.4 seconds**""",
o=['1.0 second', '1.2 seconds', '1.4 seconds', '1.6 seconds'], a=2)

# ================= 2005 =================
Q('pp05a', P, FWD, 'GATE CSE 2005', 2,
"""A 5 stage pipelined CPU has the following sequence of stages:
IF — Instruction fetch from instruction memory,
RD — Instruction decode and register read,
EX — Execute: ALU operation for data and address computation,
MA — Data memory access - for write access, the register read at RD stage is used,
WB — Register write back.
Consider the following sequence of instructions:
I1: L R0, loc1      ; R0 <= M[loc1]
I2: A R0, R0        ; R0 <= R0 + R0
I3: S R2, R0        ; R2 <= R2 − R0
Let each stage take one clock cycle. What is the number of clock cycles taken to complete the above sequence of instructions starting from the fetch of I1?""",
"""Operand forwarding maan ke (GATE Overflow aur examside dono yahi lete hain):
""" + F(figs.pipeline([
    ROW('I1 L', 1, ['IF', 'RD', 'EX', '*MA', 'WB']),
    ROW('I2 A', 2, ['IF', 'RD', '–', '*EX', 'MA', 'WB']),
    ROW('I3 S', 3, ['IF', '–', 'RD', '*EX', 'MA', 'WB'])]), 'Load ka data MA (cycle 4) ke baad milta hai, isliye I2 ka EX cycle 5 me (1 stall)') + """
Aakhri WB cycle 8 me.
Answer: **(A) 8**""",
o=['8', '10', '12', '15'], a=0)

# ================= 2004 =================
Q('pp04a', P, SPD, 'GATE CSE 2004', 2,
"""A 4-stage pipeline has the stage delays as 150, 120, 160 and 140 nanoseconds respectively. Registers that are used between the stages have a delay of 5 nanoseconds each. Assuming constant clocking rate, the total time taken to process 1000 data items on this pipeline will be""",
"""Clock = 160 + 5 = 165 ns. Cycles = 4 + 1000 − 1 = 1003.
Time = 1003 × 165 = 165495 ns ≈ **165.5 µs**.

Answer: **(C) 165.5 microseconds**""",
o=['120.4 microseconds', '160.5 microseconds', '165.5 microseconds', '590.0 microseconds'], a=2)

# ================= 2003 =================
Q('pp03a', P, HAZ, 'GATE CSE 2003', 1,
"""For a pipelined CPU with a single ALU, consider the following situations
1. The j + 1-st instruction uses the result of the j-th instruction as an operand
2. The execution of a conditional jump instruction
3. The j-th and j + 1-st instructions require the ALU at the same time
Which of the above can cause a hazard?""",
"""| Situation | Hazard |
|---|---|
| 1 | Data hazard (RAW) |
| 2 | Control hazard |
| 3 | Structural hazard (ek hi ALU) |

Answer: **(D) All the three**""",
o=['1 and 2 only', '2 and 3 only', '3 only', 'All the three'], a=3)

# ================= 2002 =================
Q('pp02a', P, HAZ, 'GATE CSE 2002', 2,
"""The performance of a pipelined processor suffers if""",
"""1. Stages ke delay alag → clock sabse slow stage pe chalega, baaki stages idle.
2. Instructions ek doosre pe depend → data hazard stalls.
3. Stages hardware share karte hain → structural hazard stalls.

Teeno performance girate hain.
Answer: **(D) all of the above**""",
o=['the pipeline stages have different delays', 'consecutive instructions are dependent on each other', 'the pipeline stages share hardware resources', 'all of the above'], a=3)

# ================= 2000 =================
Q('pp00a', P, SPD, 'GATE CSE 2000', 1,
"""Comparing the time T1 taken for a single instruction on a pipelined CPU with time T2 taken on a non-pipelined but identical CPU, we can say that""",
"""Pipeline ek instruction ko tez nahi karta, sirf throughput badhata hai. Ulta stage registers aur sabse slow stage ke barabar clock se ek instruction ka time (latency) badh sakta hai.

T1 ≥ T2
Answer: **(B)**""",
o=['T1 ≤ T2', 'T1 ≥ T2', 'T1 < T2', 'T1 is T2 plus the time taken for one instruction fetch cycle'], a=1)
