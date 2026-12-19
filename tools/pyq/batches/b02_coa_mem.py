"""Batch 2 (plan days 21-22 Dec): COA memory hierarchy / cache + memory interfacing.
Source list: examside COA chapter 'Memory Interfacing' (all 75) + practicepyq 'Memory Hierarchy' (2012-2026, 47).
Answers checked with examside explanation, GATE Overflow, and own working."""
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
def SPLIT(parts, hl=(), title=None):
    return F(figs.fields(parts, hl=list(hl), title=title))
MEM, INTF = 'coa-mem', 'coa-intf'
HIER, DM, SA, WR = 'Hierarchy, AMAT', 'Direct mapping', 'Set and fully associative', 'Write and replacement policies'
CHIP, DEC, ORG = 'Memory chip interfacing', 'Address decoding', 'Organisation numericals'

# ================= 2026 =================
Q('cm26s1a', MEM, SA, 'GATE CSE 2026 Set 1', 2,
"""The size of the physical address space of a processor is 2^32 bytes. The capacity of the cache memory is 2^23 bytes and the cache block size is 128 bytes. Assume that the cache is K-way set associative, where K = 2^L.
The length of the tag (in bits) for a direct mapped cache is M, and for the K-way set associative cache it is N. Which one of the following is correct?""",
"""1. Offset = log2(128) = 7 bits. Blocks in cache = 2^23 / 2^7 = 2^16.
2. Direct mapped: index = 16 bits → M = 32 − 16 − 7 = **9**.
3. K-way: sets = 2^16 / 2^L → index = 16 − L bits → N = 32 − (16 − L) − 7 = **9 + L**.

| Mapping | Index bits | Tag bits |
|---|---|---|
| Direct | 16 | M = 9 |
| K = 2^L way | 16 − L | N = 9 + L |

Rule yaad rakho: associativity 2 guna → index 1 bit kam → tag 1 bit zyada.
Answer: **(A) N = M + L**""",
o=['N = M + L', 'N = M − L', 'N = M + K', 'N = M − K'], a=0)

Q('cm26s2a', MEM, DM, 'GATE CSE 2026 Set 2', 2,
"""Consider a system with a processor and a 4 KB direct mapped cache with block size of 16 bytes. The system has a 16 MB physical memory. Four words P, Q, R and S are accessed by the processor in the same order 10 times. That is, there are a total of 40 memory references in the sequence.
Assume that the cache memory is initially empty. The physical addresses of the words are given below (1 word = 1 byte).
P: 0x845B32, Q: 0x845B26, R: 0x845B36, S: 0x846B32
Which of the following statements is/are true?""",
"""1. 16 MB → 24-bit address. Lines = 4 KB / 16 B = 256 → index 8 bits, offset 4 bits, tag 12 bits.
""" + SPLIT([('Tag', 12), ('Index (line)', 8), ('Offset', 4)], hl=['Index (line)']) + """
2. Hex me split seedha dikhta hai: pehle 3 hex digit = tag, agle 2 = line, last 1 = offset.

| Word | Address | Tag | Line | Offset |
|---|---|---|---|---|
| P | 845B32 | 845 | B3 | 2 |
| Q | 845B26 | 845 | B2 | 6 |
| R | 845B36 | 845 | B3 | 6 |
| S | 846B32 | 846 | B3 | 2 |

3. P aur R ek hi block (tag 845, line B3). S bhi line B3 pe aata hai par tag 846 → P/R ke block ko nikal deta hai.
4. Har round: P (miss, S ne nikala tha / pehli baar), Q (line B2, sirf pehli baar miss), R (P ka block abhi aaya → hit), S (miss, P ka block nikalta hai).

| Word | Round 1 | Round 2-10 |
|---|---|---|
| P | Miss | Miss |
| Q | Miss | Hit |
| R | Hit | Hit |
| S | Miss | Miss |

- (A) P har baar miss ✓
- (B) R har baar hit ✓
- (C) Q har baar miss ✗ (sirf pehli baar)
- (D) S baad me hit ✗ (S har baar miss)

Answer: **(A), (B)**""",
o=['Every access to P results in a cache miss', 'Every access to R results in a cache hit', 'Every access to Q results in a cache miss', 'Except the first access to S, all subsequent accesses to S result in cache hits'], a=[0, 1])

Q('cm26s2b', MEM, DM, 'GATE CSE 2026 Set 2', 2,
"""Consider a system with 1 MB physical memory and a word length of 1 byte. The system uses a direct mapped cache, with block numbers starting from 0.
The word with physical address 0xA2C28 is mapped to the cache block number 176 (decimal).
The maximum possible size of the cache (in KB) for this configuration is ____. (answer in integer)
Note: 1 K = 2^10 and 1 M = 2^20""",
"""1. 1 MB → 20-bit address. 0xA2C28 binary me:

| Hex | A | 2 | C | 2 | 8 |
|---|---|---|---|---|---|
| Bits | 1010 | 0010 | 1100 | 0010 | 1000 |

2. Line number = address ke beech ka hissa (offset ke upar wale index bits). 176 = **1011 0000**.
3. Address ke bits (19 se 0): 1010 0010 **1011 0000** 10 1000 → "10110000" bits 13 se 6 pe milta hai. Matlab offset = 6 bits (block 64 B), index kam se kam 8 bits.
4. Cache bada karna = index ko upar badhana. Bits 14, 15, 16 = 0, 0, 0 → index me shaamil karne pe bhi value 176 hi rehti hai. Bit 17 = 1 → shaamil kiya to value badal jaayegi.
5. To max index = bits 16..6 = 11 bits, offset 6 bits.
""" + SPLIT([('Tag', 3), ('Index = 00010110000', 11), ('Offset', 6)], hl=['Index = 00010110000']) + """
6. Max cache = 2^11 blocks × 2^6 B = 2^17 B = **128 KB**.

Answer: **128**""", n=128)

# ================= 2025 =================
Q('cm25s2a', MEM, DM, 'GATE CSE 2025 Set 2', 2,
"""For a direct-mapped cache, 4 bits are used for the tag field and 12 bits are used to index into a cache block. The size of each cache block is one byte. Assume that there is no other information stored for each cache block than the tag field.
The size of the main memory and the size of the cache memory in bytes, respectively, are""",
"""1. Block = 1 byte → offset = 0 bits. Address = tag + index = 4 + 12 = 16 bits.
2. Main memory = 2^16 B = **64 KB**.
3. Cache = 2^12 blocks × 1 B = **4 KB** (tag storage nahi gina, sirf data).

Answer: **(A) 64 KB and 4 KB**""",
o=['64 KB and 4 KB', '128 KB and 16 KB', '64 KB and 8 KB', '128 KB and 6 KB'], a=0)

Q('cm25s1a', MEM, DM, 'GATE CSE 2025 Set 1', 2,
"""Consider a memory system with 1 M bytes of main memory and 16 K bytes of cache memory. Assume that the processor generates 20-bit memory address, and the cache block size is 16 bytes. If the cache uses direct mapping, how many bits will be required to store all the tag values?
[Assume memory is byte addressable, 1 K = 2^10, 1 M = 2^20]""",
"""1. Lines = 16 KB / 16 B = 2^10 → index 10 bits. Offset = 4 bits.
2. Tag = 20 − 10 − 4 = 6 bits.
""" + SPLIT([('Tag', 6), ('Index', 10), ('Offset', 4)], hl=['Tag']) + """
3. Har line ka ek tag → total = 2^10 × 6 = **6 × 2^10 bits**.

Answer: **(A)**""",
o=['6 × 2^10', '8 × 2^10', '2^12', '2^14'], a=0)

Q('cm25s2b', MEM, HIER, 'GATE CSE 2025 Set 2', 2,
"""Given a computing system with two levels of cache (L1 and L2) and a main memory. The first level (L1) cache access time is 1 nanosecond (ns) and the 'hit rate' for L1 cache is 90% while the processor is accessing the data from L1 cache. Whereas, for the second level (L2) cache, the 'hit rate' is 80% and the 'miss penalty' for transferring data from L2 cache to L1 cache is 10 ns. The 'miss penalty' for the data to be transferred from main memory to L2 cache is 100 ns. Then the average memory access time in this system in nanoseconds is ____ (rounded off to one decimal place).""",
"""Yahan "miss penalty" diya hai, to hierarchical formula lagta hai: har access L1 dekhta hai, miss pe penalty judti hai.

AMAT = T(L1) + m1 × (Penalty L2→L1 + m2 × Penalty MM→L2)

| Quantity | Value |
|---|---|
| T(L1) | 1 ns |
| m1 = 1 − 0.9 | 0.1 |
| m2 = 1 − 0.8 | 0.2 |
| Penalty L2→L1 | 10 ns |
| Penalty MM→L2 | 100 ns |

AMAT = 1 + 0.1 × (10 + 0.2 × 100) = 1 + 0.1 × 30 = **4.0 ns**

Answer: **4.0**""", n=4.0, tol=0.05)

Q('cm25s1b', MEM, HIER, 'GATE CSE 2025 Set 1', 2,
"""A computer has a memory hierarchy consisting of two-level cache (L1 and L2) and a main memory. If the processor needs to access data from memory, it first looks into L1 cache. If the data is not found in L1 cache, it goes to L2 cache. If it fails to get the data from L2 cache, it goes to main memory, where the data is definitely available. Hit rates and access times of various memory units are shown in the figure.

| Unit | Hit rate | Access time |
|---|---|---|
| L1 cache | 0.95 | 10 ns |
| L2 cache | 0.85 | 20 ns |
| Main memory | 1.0 | 200 ns |

The average memory access time in nanoseconds (ns) is ____ (rounded off to two decimal places).""",
"""GATE key ne yahan har level ka time **khud me poora** maana hai (jo access jahan khatam hota hai, utna hi time). Is model me:

| Access kahan khatam | Fraction | Time | Contribution |
|---|---|---|---|
| L1 | 0.95 | 10 | 9.50 |
| L2 | 0.05 × 0.85 = 0.0425 | 20 | 0.85 |
| Main memory | 0.05 × 0.15 = 0.0075 | 200 | 1.50 |

AMAT = 9.50 + 0.85 + 1.50 = **11.85 ns**

Note: agar times jodte (10, 10+20, 10+20+200) to 12.5 aata; official range 11.83 se 11.87 hai, isliye simultaneous model.
Answer: **11.85**""", n=11.85, tol=0.02)

# ================= 2024 =================
Q('cm24s1a', MEM, WR, 'GATE CSE 2024 Set 1', 2,
"""Consider two set-associative cache memory architectures: WBC, which uses the write back policy, and WTC, which uses the write through policy. Both of them use the LRU (Least Recently Used) block replacement policy. The cache memory is connected to the main memory. Which of the following statements is/are TRUE?""",
"""| Option | Sach ya jhooth | Kyun |
|---|---|---|
| A. Read miss in WBC never evicts a dirty block | ✗ | LRU victim dirty ho sakta hai, read miss pe bhi use likhna padega |
| B. Read miss in WTC never triggers a write back | ✓ | Write through me memory hamesha updated, koi dirty block nahi |
| C. Write hit in WBC can modify the dirty bit | ✓ | Clean block pe write → dirty bit 0 se 1 |
| D. Write miss in WTC always writes victim to memory first | ✗ | WTC ka victim already memory me same hai, likhne ki zaroorat nahi |

Answer: **(B), (C)**""",
o=['A read miss in WBC never evicts a dirty block', 'A read miss in WTC never triggers a write back operation of a cache block to main memory', 'A write hit in WBC can modify the value of the dirty bit of a cache block', 'A write miss in WTC always writes the victim cache block to main memory before loading the missed block to the cache'], a=[1, 2])

Q('cm24s1b', MEM, HIER, 'GATE CSE 2024 Set 1', 2,
"""A given program has 25% load/store instructions. Suppose the ideal CPI (cycles per instruction) without any memory stalls is 2. The program exhibits 2% miss rate on instruction cache and 8% miss rate on data cache. The miss penalty is 100 cycles. The speedup (rounded off to two decimal places) achieved with a perfect cache (i.e., with NO data or instruction cache misses) is ____""",
"""1. Har instruction ka fetch → I-cache: stall = 1 × 0.02 × 100 = 2 cycles.
2. Sirf 25% instructions data access karte hain → D-cache: stall = 0.25 × 0.08 × 100 = 2 cycles.

| Part | Cycles per instruction |
|---|---|
| Ideal CPI | 2 |
| I-cache stalls | 2 |
| D-cache stalls | 2 |
| Real CPI | 6 |

Speedup = 6 / 2 = **3.00**
Answer: **3**""", n=3.0, tol=0.01)

# ================= 2023 =================
Q('mi23a', INTF, DEC, 'GATE CSE 2023', 2,
"""A 4 kilobyte (KB) byte-addressable memory is realized using four 1 KB memory blocks. Two input address lines (IA4 and IA3) are connected to the chip select (CS) port of these memory blocks through a decoder as shown in the figure. The remaining ten input address lines from IA11–IA0 are connected to the address port of these blocks. The chip select (CS) is active high.
(Figure: IA4, IA3 → 2-to-4 decoder; outputs 0, 1, 2, 3 → CS of blocks X1, X2, X3, X4; IA11–IA5 and IA2–IA0 → address port of every block.)
The input memory address (IA11–IA0), in decimal, for the starting locations (Addr = 0) of each block (indicated as X1, X2, X3, X4 in the figure) are among the options given below. Which one of the following options is CORRECT?""",
""""Addr = 0" matlab block ke andar ke 10 address bits sab 0 (IA11–IA5, IA2–IA0 = 0). Block sirf IA4, IA3 se chuna jaata hai.

| Block | IA4 IA3 | Address (sirf ye bits 1) | Decimal |
|---|---|---|---|
| X1 | 0 0 | 0 | 0 |
| X2 | 0 1 | 2^3 | 8 |
| X3 | 1 0 | 2^4 | 16 |
| X4 | 1 1 | 2^3 + 2^4 | 24 |

Seekh: chip select ke liye beech ke bits (IA4, IA3) liye gaye hain, isliye blocks interleaved hain, lagataar 1 KB ke tukde nahi.
Answer: **(C) (0, 8, 16, 24)**""",
o=['(0, 1, 2, 3)', '(0, 1024, 2048, 3072)', '(0, 8, 16, 24)', '(0, 0, 0, 0)'], a=2)

Q('cm23a', MEM, SA, 'GATE CSE 2023', 2,
"""An 8-way set associative cache of size 64 KB (1 KB = 1024 bytes) is used in a system with 32-bit address. The address is sub-divided into TAG, INDEX, and BLOCK OFFSET.
The number of bits in the TAG is ____.""",
"""Block size diya hi nahi, phir bhi chalega: index + offset = log2(cache size / ways).

1. Ek "way" ka size = 64 KB / 8 = 8 KB = 2^13 B.
2. Index + Offset = 13 bits (block size jo bhi ho, dono milke 13).
3. Tag = 32 − 13 = **19**.
""" + SPLIT([('Tag', 19), ('Index + Offset', 13)], hl=['Tag']) + """
Answer: **19**""", n=19)

# ================= 2022 =================
Q('cm22a', MEM, WR, 'GATE CSE 2022', 1,
"""Let WB and WT be two set associative cache organizations that use LRU algorithm for cache block replacement. WB is a write back cache and WT is a write through cache. Which of the following statements is/are FALSE?""",
"""| Option | Sahi? | Kyun |
|---|---|---|
| A. Each block in WB and WT has a dirty bit | ✗ (FALSE) | Dirty bit sirf write back me chahiye |
| B. Every write hit in WB leads to transfer to main memory | ✗ (FALSE) | WB sirf eviction pe likhta hai |
| C. Eviction from WT will not lead to transfer to memory | ✓ | WT me memory pehle se updated |
| D. A read miss in WB will never evict a dirty block | ✗ (FALSE) | LRU victim dirty ho sakta hai |

Sawaal FALSE pooch raha hai → **(A), (B), (D)**""",
o=['Each cache block in WB and WT has a dirty bit.', 'Every write hit in WB leads to a data transfer from cache to main memory.', 'Eviction of a block from WT will not lead to data transfer from cache to main memory.', 'A read miss in WB will never lead to eviction of a dirty block from WB.'], a=[0, 1, 3])

Q('cm22b', MEM, HIER, 'GATE CSE 2022', 2,
"""A cache memory that has a hit rate of 0.8 has an access latency 10 ns and miss penalty 100 ns. An optimization is done on the cache to reduce the miss rate. However, the optimization results in an increase of cache access latency to 15 ns, whereas the miss penalty is not affected. The minimum hit rate (rounded off to two decimal places) needed after the optimization such that it should not increase the average memory access time is ____.""",
"""AMAT = hit time + miss rate × miss penalty

| | Hit time | Miss rate | AMAT |
|---|---|---|---|
| Pehle | 10 | 0.2 | 10 + 0.2 × 100 = 30 ns |
| Baad me | 15 | 1 − h | 15 + (1 − h) × 100 |

Shart: 15 + (1 − h) × 100 ≤ 30 → 1 − h ≤ 0.15 → h ≥ **0.85**
Answer: **0.85**""", n=0.85, tol=0.005)

Q('cm22c', MEM, DM, 'GATE CSE 2022', 2,
"""Consider a system with 2 KB direct mapped data cache with a block size of 64 bytes. The system has a physical address space of 64 KB and a word length of 16 bits. During the execution of a program, four data words P, Q, R, and S are accessed in that order 10 times (i.e., PQRSPQRS...). Hence, there are 40 accesses to data cache altogether. Assume that the data cache is initially empty and no other data words are accessed by the program. The addresses of the first bytes of P, Q, R, and S are 0xA248, 0xC28A, 0xCA8A, and 0xA262, respectively. For the execution of the above program, which of the following statements is/are TRUE with respect to the data cache?""",
"""1. 64 KB → 16-bit address. Lines = 2 KB / 64 B = 32 → index 5 bits, offset 6 bits, tag 5 bits.
""" + SPLIT([('Tag', 5), ('Line', 5), ('Offset', 6)], hl=['Line']) + """
2. Har address ko binary me tod ke:

| Word | Address | Binary (tag . line . offset) | Line | Tag |
|---|---|---|---|---|
| P | A248 | 10100 . 01001 . 001000 | 9 | 10100 |
| Q | C28A | 11000 . 01010 . 001010 | 10 | 11000 |
| R | CA8A | 11001 . 01010 . 001010 | 10 | 11001 |
| S | A262 | 10100 . 01001 . 100010 | 9 | 10100 |

3. P aur S → ek hi block (line 9, same tag). Q aur R → line 10, alag tags → ek doosre ko nikalte hain.

| Statement | Sahi? |
|---|---|
| A. Every access to S is a hit | ✓ (P ne block la diya, S usi me) |
| B. P once brought is never evicted | ✓ (line 9 pe koi aur nahi aata) |
| C. At end only R and S in cache | ✗ (P bhi hai, P aur S ek hi block) |
| D. Every access to R evicts Q | ✓ |

Answer: **(A), (B), (D)**""",
o=['Every access to S is a hit.', 'Once P is brought to the cache it is never evicted.', 'At the end of the execution only R and S reside in the cache.', 'Every access to R evicts Q from the cache.'], a=[0, 1, 3])

# ================= 2021 =================
Q('cm21s2a', MEM, SA, 'GATE CSE 2021 Set 2', 1,
"""Consider a set-associative cache of size 2KB (1KB = 2^10 bytes) with cache block size of 64 bytes. Assume that the cache is byte-addressable and a 32-bit address is used for accessing the cache. If the width of the tag field is 22 bits, the associativity of the cache is ____.""",
"""1. Offset = 6 bits. Index = 32 − 22 − 6 = 4 bits → 16 sets.
2. Total blocks = 2 KB / 64 B = 32.
3. Associativity = blocks / sets = 32 / 16 = **2**.
""" + SPLIT([('Tag', 22), ('Set', 4), ('Offset', 6)], hl=['Set']) + """
Answer: **2**""", n=2)

Q('cm21s1a', MEM, DM, 'GATE CSE 2021 Set 1', 1,
"""Consider a computer system with a byte-addressable primary memory of size 2^32 bytes. Assume the computer system has a direct-mapped cache of size 32 KB (1 KB = 2^10 bytes), and each cache block is of size 64 bytes.
The size of the tag field is ____ bits.""",
"""Direct mapped: index + offset = log2(cache size) = log2(2^15) = 15.
Tag = 32 − 15 = **17** (block size se farak nahi padta).
""" + SPLIT([('Tag', 17), ('Line', 9), ('Offset', 6)], hl=['Tag']) + """
Answer: **17**""", n=17)

Q('cm21s2b', MEM, WR, 'GATE CSE 2021 Set 2', 2,
"""Assume a two-level inclusive cache hierarchy, L1 and L2, where L2 is the larger of the two. Consider the following statements.
S1: Read misses in a write through L1 cache do not result in writebacks of dirty lines to the L2.
S2: Write allocate policy must be used in conjunction with write through caches and no-write allocate policy is used with writeback caches.
Which of the following statements is correct?""",
"""| Statement | Sahi? | Kyun |
|---|---|---|
| S1 | ✓ | Write through L1 me koi line dirty hoti hi nahi, to read miss pe writeback ka sawaal nahi |
| S2 | ✗ | Ulta hai: aam taur pe write back + write allocate, aur write through + no-write allocate. "Must" to bilkul nahi |

Answer: **(D) S1 is true and S2 is false**""",
o=['S1 is true and S2 is true', 'S1 is false and S2 is true', 'S1 is false and S2 is false', 'S1 is true and S2 is false'], a=3)

# ================= 2020 =================
Q('cm20a', MEM, HIER, 'GATE CSE 2020', 1,
"""A direct mapped cache memory of 1 MB has a block size of 256 bytes. The cache has an access time of 3 ns and a hit rate of 94%. During a cache miss, it takes 20 ns to bring the first word of a block from the main memory, while each subsequent word takes 5 ns. The word size is 64 bits. The average memory access time in ns (round off to 1 decimal place) is ____.""",
"""1. Word = 64 bits = 8 B → ek block me 256 / 8 = 32 words.
2. Block lana (miss penalty) = 20 + 31 × 5 = 175 ns.
3. AMAT = hit time + miss rate × penalty = 3 + 0.06 × 175 = 3 + 10.5 = **13.5 ns**.

| Step | Value |
|---|---|
| Words per block | 32 |
| Miss penalty | 175 ns |
| Miss rate | 0.06 |
| AMAT | 13.5 ns |

Answer: **13.5**""", n=13.5, tol=0.05)

Q('cm20b', MEM, SA, 'GATE CSE 2020', 2,
"""A computer system with a word length of 32 bits has a 16 MB byte-addressable main memory and a 64 KB, 4-way set associative cache memory with a block size of 256 bytes. Consider the following four physical addresses represented in hexadecimal notation.
A1 = 0x42C8A4, A2 = 0x546888, A3 = 0x6A289C, A4 = 0x5E4880
Which one of the following is TRUE?""",
"""1. 16 MB → 24 bits. Offset = 8 bits (256 B). Sets = 64 KB / (256 B × 4) = 64 → set = 6 bits.
""" + SPLIT([('Tag', 10), ('Set', 6), ('Offset', 8)], hl=['Set']) + """
2. Last 2 hex digit = offset. Set = uske upar ke 6 bits = beech wale byte ke lower 6 bits.

| Address | Beech ka byte | Binary | Lower 6 bits → Set |
|---|---|---|---|
| A1 42C8A4 | C8 | 1100 1000 | 001000 = 8 |
| A2 546888 | 68 | 0110 1000 | 101000 = 40 |
| A3 6A289C | 28 | 0010 1000 | 101000 = 40 |
| A4 5E4880 | 48 | 0100 1000 | 001000 = 8 |

3. A1, A4 → set 8. A2, A3 → set 40.
Answer: **(D) A2 and A3 are mapped to the same cache set**""",
o=['A1 and A4 are mapped to different cache sets.', 'A1 and A3 are mapped to the same cache set.', 'A3 and A4 are mapped to the same cache set.', 'A2 and A3 are mapped to the same cache set.'], a=3)

Q('mi20a', INTF, DEC, 'GATE CSE 2020', 1,
"""If there are m input lines and n output lines for a decoder that is used to uniquely address a byte addressable 1 KB RAM, then the minimum value of m + n is ____.""",
"""1. 1 KB = 2^10 bytes → har byte alag chunna hai → decoder ke 2^10 = 1024 outputs.
2. 1024 outputs ke liye kam se kam 10 input lines.
3. m + n = 10 + 1024 = **1034**.

Answer: **1034**""", n=1034)

# ================= 2019 =================
Q('cm19a', MEM, SA, 'GATE CSE 2019', 1,
"""A certain processor uses a fully associative cache of size 16 kB. The cache block size is 16 bytes. Assume that the main memory is byte addressable and uses a 32-bit address. How many bits are required for the Tag and the Index fields respectively in the addresses generated by the processor?""",
"""Fully associative = ek hi set → index ki zaroorat nahi (0 bits).
Offset = log2(16) = 4 → Tag = 32 − 4 = **28**.
""" + SPLIT([('Tag', 28), ('Offset', 4)], hl=['Tag']) + """
Answer: **(D) 28 bits and 0 bits**""",
o=['24 bits and 0 bits', '28 bits and 4 bits', '24 bits and 4 bits', '28 bits and 0 bits'], a=3)

Q('mi19a', INTF, DEC, 'GATE CSE 2019', 1,
"""The chip select logic for a certain DRAM chip in a memory system design is shown below. Assume that the memory system has 16 address lines denoted by A15 to A0. What is the range of addresses (in hexadecimal) of the memory system that can get enabled by the chip select (CS) signal?
(Figure: A15, A14, A13, A12, A11 go into a 5-input AND gate whose output is CS; A13 and A12 pass through inverters, the others go in directly. So CS = A15 · A14 · A13' · A12' · A11.)""",
"""1. CS = 1 tab jab A15 A14 A13 A12 A11 = 1 1 0 0 1. Baaki A10–A0 kuch bhi.
2. Sabse chhota: 1100 1000 0000 0000 = C800. Sabse bada: 1100 1111 1111 1111 = CFFF.

| | A15–A12 | A11–A8 | A7–A0 | Hex |
|---|---|---|---|---|
| Start | 1100 | 1000 | 0000 0000 | C800 |
| End | 1100 | 1111 | 1111 1111 | CFFF |

Chip ka size = 2^11 = 2 KB.
Answer: **(A) C800 to CFFF**""",
o=['C800 to CFFF', 'CA00 to CAFF', 'C800 to C8FF', 'DA00 to DFFF'], a=0)

Q('cm19b', MEM, HIER, 'GATE CSE 2019', 2,
"""A certain processor deploys a single-level cache. The cache block size is 8 words and the word size is 4 bytes. The memory system uses a 60-MHz clock. To service a cache miss, the memory controller first takes 1 cycle to accept the starting address of the block, it then takes 3 cycles to fetch all the eight words of the block, and finally transmits the words of the requested block at the rate of 1 word per cycle. The maximum bandwidth for the memory system when the program running on the processor issues a series of read operations is ____ × 10^6 bytes/sec.""",
"""1. Ek block ke liye cycles = 1 (address) + 3 (fetch) + 8 (8 words bhejna) = 12 cycles.
2. Ek block = 8 × 4 = 32 bytes.
3. 60 MHz → 60 × 10^6 cycles/sec → blocks/sec = 60 × 10^6 / 12 = 5 × 10^6.
4. Bandwidth = 5 × 10^6 × 32 = **160 × 10^6 bytes/sec**.

Answer: **160**""", n=160)

# ================= 2018 =================
Q('mi18a', INTF, ORG, 'GATE CSE 2018', 1,
"""A 32-bit wide main memory unit with a capacity of 1 GB is built using 256M × 4-bit DRAM chips. The number of rows of memory cells in the DRAM chip is 2^14. The time taken to perform one refresh operation is 50 nanoseconds. The refresh period is 2 milliseconds. The percentage (rounded to the closest integer) of the time available for performing the memory read/write operations in the main memory unit is ____.""",
"""1. Saare chips ek saath (parallel) refresh hote hain, isliye ek chip ka hisaab kaafi hai.
2. Ek chip: 2^14 rows × 50 ns = 16384 × 50 ns = 819.2 µs har 2 ms me.
3. Refresh me gaya = 819.2 / 2000 = 40.96 %.
4. Read/write ke liye bacha = 100 − 40.96 = 59.04 % ≈ **59**.

Answer: **59**""", n=59)

Q('cm18a', MEM, SA, 'GATE CSE 2018', 2,
"""The size of the physical address space of a processor is 2^P bytes. The word length is 2^W bytes. The capacity of cache memory is 2^N bytes. The size of each cache block is 2^M words. For a K-way set-associative cache memory, the length (in number of bits) of the tag field is""",
"""1. Block = 2^M words × 2^W bytes = 2^(M+W) bytes → offset = M + W.
2. Blocks = 2^N / 2^(M+W). Sets = blocks / K → index = N − M − W − log2K.
3. Tag = P − index − offset = P − (N − M − W − log2K) − (M + W) = **P − N + log2K**.

Short trick: tag = address bits − log2(ek way ka size) = P − (N − log2K).
Answer: **(B)**""",
o=['P − N − log2K', 'P − N + log2K', 'P − N − M − W − log2K', 'P − N − M − W + log2K'], a=1)

# ================= 2017 =================
Q('cm17s1a', MEM, HIER, 'GATE CSE 2017 Set 1', 1,
"""Consider a two-level cache hierarchy with L1 and L2 caches. An application incurs 1.4 memory accesses per instruction on average. For this application, the miss rate of L1 cache is 0.1; the L2 cache experiences, on average, 7 misses per 1000 instructions. The miss rate of L2 expressed correct to two decimal places is ____.""",
"""L2 ka miss rate = L2 misses / L2 tak pahunche accesses (local miss rate).

| Per 1000 instructions | Count |
|---|---|
| Memory accesses | 1.4 × 1000 = 1400 |
| L1 misses (= L2 accesses) | 0.1 × 1400 = 140 |
| L2 misses | 7 |

L2 miss rate = 7 / 140 = **0.05**
Answer: **0.05**""", n=0.05, tol=0.001)

Q('cm17s1b', MEM, WR, 'GATE CSE 2017 Set 1', 2,
"""Consider a 2-way set associative cache with 256 blocks and uses LRU replacement. Initially the cache is empty. Conflict misses are those misses which occur due to contention of multiple blocks for the same cache set. Compulsory misses occur due to first time access to the block. The following sequence of accesses to memory blocks
(0, 128, 256, 128, 0, 128, 256, 128, 1, 129, 257, 129, 1, 129, 257, 129)
is repeated 10 times. The number of conflict misses experienced by the cache is ____.""",
"""1. Sets = 256 / 2 = 128 → set = block mod 128. 0, 128, 256 → set 0. 1, 129, 257 → set 1. Dono set ka pattern same.
2. Set 0 pehli baar (LRU, 2 jagah):

| Access | Set 0 me (LRU pehle) | Result |
|---|---|---|
| 0 | 0 | Miss (compulsory) |
| 128 | 0, 128 | Miss (compulsory) |
| 256 | 128, 256 | Miss (compulsory), 0 gaya |
| 128 | 256, 128 | Hit |
| 0 | 128, 0 | Miss (conflict) |
| 128 | 0, 128 | Hit |
| 256 | 128, 256 | Miss (conflict) |
| 128 | 256, 128 | Hit |

3. Agle rounds me shuru me {256, 128} hai → 0 miss, 128 hit, 256 miss, 128 hit, 0 miss, 128 hit, 256 miss, 128 hit → har round 4 conflict misses.
4. Set 0: 2 + 9 × 4 = 38. Set 1 bhi 38.

Total conflict misses = **76**
Answer: **76**""", n=76)

Q('cm17s1c', MEM, SA, 'GATE CSE 2017 Set 1', 2,
"""A cache memory unit with capacity of N words and block size of B words is to be designed. If it is designed as a direct mapped cache, the length of the TAG field is 10 bits. If the cache unit is now designed as a 16-way set-associative cache, the length of the TAG field is ____ bits.""",
"""Associativity ×16 → sets ÷16 → index 4 bits kam → wo 4 bits tag me chale gaye.
Tag = 10 + log2(16) = 10 + 4 = **14**.

| Mapping | Index | Tag |
|---|---|---|
| Direct | x | 10 |
| 16-way | x − 4 | 14 |

Answer: **14**""", n=14)

Q('cm17s2a', MEM, HIER, 'GATE CSE 2017 Set 2', 2,
"""In a two-level cache system, the access times of L1 and L2 caches are 1 and 8 clock cycles, respectively. The miss penalty from the L2 cache to main memory is 18 clock cycles. The miss rate of L1 cache is twice that of L2. The average memory access time (AMAT) of this cache system is 2 cycles. The miss rates of L1 and L2 respectively are:""",
"""AMAT = T1 + m1 (T2 + m2 × P), aur m1 = 2 m2.

1. 2 = 1 + 2m2 (8 + 18 m2) → 36 m2² + 16 m2 − 1 = 0.
2. m2 = (−16 + √(256 + 144)) / 72 = (−16 + 20) / 72 = 0.0556.
3. m1 = 2 × 0.0556 = 0.111.

Check: 1 + 0.111 × (8 + 0.0556 × 18) = 1 + 0.111 × 9 = 2 ✓
Answer: **(A) 0.111 and 0.056**""",
o=['0.111 and 0.056', '0.056 and 0.111', '0.0892 and 0.1784', '0.1784 and 0.0892'], a=0)

Q('cm17s2b', MEM, HIER, 'GATE CSE 2017 Set 2', 2,
"""The read access times and the hit ratios for different caches in a memory hierarchy are as given below.

| Cache | Read access time (in nanoseconds) | Hit ratio |
|---|---|---|
| I-cache | 2 | 0.8 |
| D-cache | 2 | 0.9 |
| L2-cache | 8 | 0.9 |

The read access time of main memory is 90 nanoseconds. Assume that the caches use the referred-word-first read policy and the write back policy. Assume that all the caches are direct mapped caches. Assume that the dirty bit is always 0 for all the blocks in the caches. In execution of a program, 60% of memory reads are for instruction fetch and 40% are for memory operand fetch. The average read access time in nanoseconds (up to 2 decimal places) is ____.""",
"""Hierarchical: L1 (I ya D) → miss → L2 → miss → memory. Dirty bit 0 → writeback ka time nahi.

1. L2 ke neeche ka time = 8 + 0.1 × 90 = 17 ns.
2. I-cache read = 2 + 0.2 × 17 = 5.4 ns.
3. D-cache read = 2 + 0.1 × 17 = 3.7 ns.

| Read type | Share | Time | Contribution |
|---|---|---|---|
| Instruction | 0.6 | 5.4 | 3.24 |
| Operand | 0.4 | 3.7 | 1.48 |

Average = 3.24 + 1.48 = **4.72 ns**
Answer: **4.72**""", n=4.72, tol=0.01)

Q('cm17s2c', MEM, DM, 'GATE CSE 2017 Set 2', 2,
"""Consider a machine with a byte addressable main memory of 2^32 bytes divided into blocks of size 32 bytes. Assume that a direct mapped cache having 512 cache lines is used with this machine. The size of the tag field in bits is ____.""",
"""Offset = 5 (32 B), Line = 9 (512 lines), Tag = 32 − 9 − 5 = **18**.
""" + SPLIT([('Tag', 18), ('Line', 9), ('Offset', 5)], hl=['Tag']) + """
Answer: **18**""", n=18)

# ================= 2016 =================
Q('mi16s1a', INTF, ORG, 'GATE CSE 2016 Set 1', 1,
"""A processor can support a maximum memory of 4 GB, where the memory is word-addressable (a word consists of two bytes). The size of the address bus of the processor is at least ____ bits.""",
"""Word-addressable → har address ek word (2 B) ko point karta hai.
Words = 4 GB / 2 B = 2^32 / 2 = 2^31 → address bus = **31 bits**.

Answer: **31**""", n=31)

Q('cm16s2a', MEM, SA, 'GATE CSE 2016 Set 2', 2,
"""The width of the physical address on a machine is 40 bits. The width of the tag field in a 512 KB 8-way set associative cache is ____ bits.""",
"""Ek way = 512 KB / 8 = 64 KB = 2^16 → index + offset = 16 bits.
Tag = 40 − 16 = **24**.

Answer: **24**""", n=24)

# ================= 2015 =================
Q('cm15s3a', MEM, DM, 'GATE CSE 2015 Set 3', 1,
"""Consider a machine with a byte addressable main memory of 2^20 bytes, block size of 16 bytes and a direct mapped cache having 2^12 cache lines. Let the addresses of two consecutive bytes in main memory be (E201F)16 and (E2020)16. What are the tag and cache line address (in hex) for main memory address (E201F)16?""",
"""Offset = 4 bits (1 hex digit), Line = 12 bits (3 hex digit), Tag = 20 − 16 = 4 bits (1 hex digit).
""" + SPLIT([('Tag = E', 4), ('Line = 201', 12), ('Offset = F', 4)], hl=['Line = 201']) + """
E201F → Tag **E**, Line **201**, Offset F.
Answer: **(A) E, 201**""",
o=['E, 201', 'F, 201', 'E, E20', '2, 01F'], a=0)

Q('cm15s3b', MEM, HIER, 'GATE CSE 2015 Set 3', 2,
"""Consider the following two C code segments. Y and X are one and two dimensional arrays of size n and n × n respectively, where 2 ≤ n ≤ 10. Assume that in both code segments, elements of Y are initialized to 0 and each element X[i][j] of array X is initialized to i+j. Further assume that when stored in main memory all elements of X are in same main memory page frame.

Code segment 1:
```c
// initialize elements of Y to 0
// initialize elements X[i][j] of X to i+j
for (i = 0; i < n; i++)
    Y[i] += X[0][i];
```
Code segment 2:
```c
// initialize elements of Y to 0
// initialize elements X[i][j] of X to i+j
for (i = 0; i < n; i++)
    Y[i] += X[i][0];
```
Which of the following statements is/are correct?
S1: Final contents of array Y will be same in both code segments
S2: Elements of array X accessed inside the for loop shown in code segment 1 are contiguous in main memory
S3: Elements of array X accessed inside the for loop shown in code segment 2 are contiguous in main memory""",
"""| Statement | Sahi? | Kyun |
|---|---|---|
| S1 | ✓ | X[0][i] = 0 + i = i, aur X[i][0] = i + 0 = i. Dono me Y[i] = i |
| S2 | ✓ | X[0][0], X[0][1], ... ek hi row → C row-major me lagataar |
| S3 | ✗ | X[0][0], X[1][0], ... column → har element n jagah door |

Answer: **(C) Only S1 and S2 are correct**""",
o=['Only S2 is correct', 'Only S3 is correct', 'Only S1 and S2 are correct', 'Only S1 and S3 are correct'], a=2)

Q('cm15s2a', MEM, HIER, 'GATE CSE 2015 Set 2', 1,
"""Assume that for a certain processor, a read request takes 50 nanoseconds on a cache miss and 5 nanoseconds on a cache hit. Suppose while running a program, it was observed that 80% of the processor's read requests result in a cache hit. The average read access time in nanoseconds is ____.""",
"""Yahan 50 ns = miss pe poora time (hit time pehle se usme shaamil).
Average = 0.8 × 5 + 0.2 × 50 = 4 + 10 = **14 ns**.

Answer: **14**""", n=14)

# ================= 2014 =================
Q('cm14s2a', MEM, SA, 'GATE CSE 2014 Set 2', 1,
"""A 4-way set-associative cache memory unit with a capacity of 16 KB is built using a block size of 8 words. The word length is 32 bits. The size of the physical address space is 4 GB. The number of bits for the TAG field is ____.""",
"""1. Block = 8 words × 4 B = 32 B → offset 5 bits.
2. Sets = 16 KB / (32 B × 4) = 128 → index 7 bits.
3. 4 GB → 32 bits → Tag = 32 − 7 − 5 = **20**.
""" + SPLIT([('Tag', 20), ('Set', 7), ('Offset', 5)], hl=['Tag']) + """
Answer: **20**""", n=20)

Q('cm14s2b', MEM, HIER, 'GATE CSE 2014 Set 2', 2,
"""In designing a computer's cache system, the cache block (or cache line) size is an important parameter. Which one of the following statements is correct in this context?""",
"""| Option | Sahi? | Kyun |
|---|---|---|
| A. Smaller block → better spatial locality | ✗ | Bada block hi paas ke words saath laata hai |
| B. Smaller block → smaller tag, lower overhead | ✗ | Block chhota → blocks zyada → tag overhead zyada |
| C. Smaller block → larger tag → lower hit time | ✗ | Tag bada hone se hit time kam nahi hota |
| D. Smaller block → lower miss penalty | ✓ | Kam bytes laane hain → miss pe kam time |

Answer: **(D)**""",
o=['A smaller block size implies better spatial locality', 'A smaller block size implies a smaller cache tag and hence lower cache tag overhead', 'A smaller block size implies a larger cache tag and hence lower cache hit time', 'A smaller block size incurs a lower cache miss penalty'], a=3)

Q('cm14s2c', MEM, SA, 'GATE CSE 2014 Set 2', 2,
"""If the associativity of a processor cache is doubled while keeping the capacity and block size unchanged, which one of the following is guaranteed to be NOT affected?""",
"""Associativity ×2 (capacity, block same):

| Cheez | Asar |
|---|---|
| A. Tag comparator width | Tag 1 bit badhta hai → badla |
| B. Set index decoder width | Sets aadhe → index 1 bit kam → badla |
| C. Way selection mux width | Ways double → mux bada → badla |
| D. Processor–memory data bus width | Isse koi lena dena nahi → **same** |

Answer: **(D)**""",
o=['Width of tag comparator', 'Width of set index decoder', 'Width of way selection multiplexor', 'Width of processor to main memory data bus'], a=3)

Q('mi14s2a', INTF, ORG, 'GATE CSE 2014 Set 2', 2,
"""A main memory system has 8 memory modules attached to the system bus, which is one word wide. When a write request is made, the bus is occupied for 100 nanoseconds (ns) by the data, address, and control signals. During the same 100 ns, and for 500 ns thereafter, the addressed memory module executes one cycle accepting and storing the data. The (internal) operation of different memory modules may overlap in time, but only one request can be on the bus at any time. The maximum number of stores (of one word each) that can be initiated in 1 millisecond is ____.""",
"""1. Ek module ek store me 600 ns busy (100 bus + 500 andar).
2. Bus pe ek request = 100 ns. 600 ns me bus 6 requests le sakti hai, aur 8 modules hain (6 se zyada) → modules kabhi rukawat nahi banenge.
3. To rukawat sirf bus: har 100 ns me ek store.
4. 1 ms / 100 ns = 10^-3 / 10^-7 = **10000**.

Answer: **10000**""", n=10000)

Q('cm14s1a', MEM, WR, 'GATE CSE 2014 Set 1', 2,
"""An access sequence of cache block addresses is of length N and contains n unique block addresses. The number of unique block addresses between two consecutive accesses to the same block address is bounded above by k. What is the miss ratio if the access sequence is passed through a cache of associativity A ≥ k exercising least-recently-used replacement policy?""",
"""1. Kisi block ke do accesses ke beech max k doosre blocks aate hain, aur set me A ≥ k jagah hai.
2. LRU me wo block kabhi nikalega nahi (k se zyada naye aaye bina wo LRU nahi banta). To dobara access hamesha hit.
3. Miss sirf pehli baar (compulsory) → n misses.

Miss ratio = **n / N**
Answer: **(A)**""",
o=['n/N', '1/N', '1/A', 'k/n'], a=0)

Q('cm14s3a', MEM, HIER, 'GATE CSE 2014 Set 3', 2,
"""The memory access time is 1 nanosecond for a read operation with a hit in cache, 5 nanoseconds for a read operation with a miss in cache, 2 nanoseconds for a write operation with a hit in cache and 10 nanoseconds for a write operation with a miss in cache. Execution of a sequence of instructions involves 100 instruction fetch operations, 60 memory operand read operations and 40 memory operand write operations. The cache hit-ratio is 0.9. The average memory access time (in nanoseconds) in executing the sequence of instructions is ____.""",
"""Instruction fetch bhi read hai → reads = 100 + 60 = 160, writes = 40, total 200.

| Type | Count | Avg time | Total |
|---|---|---|---|
| Read | 160 | 0.9 × 1 + 0.1 × 5 = 1.4 | 224 |
| Write | 40 | 0.9 × 2 + 0.1 × 10 = 2.8 | 112 |

AMAT = (224 + 112) / 200 = **1.68 ns**
Answer: **1.68**""", n=1.68, tol=0.01)

# ================= 2013 =================
Q('cm13a', MEM, SA, 'GATE CSE 2013', 1,
"""In a k-way set associative cache, the cache is divided into v sets, each of which consists of k lines. The lines of a set are placed in sequence one after another. The lines in set s are sequenced before the lines in set (s+1). The main memory blocks are numbered 0 onwards. The main memory block numbered j must be mapped to any one of the cache lines from""",
"""1. Block j ka set = j mod v.
2. Set s ki lines lagataar: s × k se s × k + (k − 1) tak.
3. To lines: (j mod v) × k se (j mod v) × k + (k − 1).

Example v = 4, k = 2, j = 6: set = 2 → lines 4, 5 ✓
Answer: **(A)**""",
o=['(j mod v) * k to (j mod v) * k + (k − 1)', '(j mod v) to (j mod v) + (k − 1)', '(j mod k) to (j mod k) + (v − 1)', '(j mod k) * v to (j mod k) * v + (v − 1)'], a=0)

Q('mi13a', INTF, CHIP, 'GATE CSE 2013', 2,
"""A RAM chip has a capacity of 1024 words of 8 bits each (1K × 8). The number of 2 × 4 decoders with enable line needed to construct a 16K × 16 RAM from 1K × 8 RAM is""",
"""1. Width 16 = 2 chips side by side (ek row). Depth 16K / 1K = 16 rows.
2. 16 rows me se ek chunne ke liye 4-to-16 decoder chahiye.
3. 2 × 4 decoders se 4-to-16: pehli layer me 4 decoders (16 outputs), upar 1 decoder jo inke enable chune.
""" + F(figs.blocks({
    't': (150, 6, 120, 34, '2×4 (A13 A12)', 'h'),
    'a': (6, 84, 96, 34, 'rows 0-3', 'n'), 'b': (114, 84, 96, 34, 'rows 4-7', 'n'),
    'c': (222, 84, 96, 34, 'rows 8-11', 'n'), 'd': (330, 84, 96, 34, 'rows 12-15', 'n')},
    [('t', 'a', ''), ('t', 'b', ''), ('t', 'c', ''), ('t', 'd', '')]), 'Upar wala decoder neeche ke 4 decoders ka enable chunta hai; neeche wale A11 A10 se row chunte hain') + """
Total = 4 + 1 = **5**
Answer: **(B) 5**""",
o=['4', '5', '6', '7'], a=1)

# ================= 2012 =================
Q('mi12a', INTF, CHIP, 'GATE CSE 2012', 1,
"""The amount of ROM needed to implement a 4 bit multiplier is""",
"""1. Input = do 4-bit numbers = 8 bits → ROM me 2^8 = 256 words.
2. Output = 4 × 4 ka product max 8 bits → har word 8 bits.
3. ROM = 256 × 8 = 2048 bits = **2 Kbits**.

Answer: **(D) 2 Kbits**""",
o=['64 bits', '128 bits', '1 Kbits', '2 Kbits'], a=3)

CACHE12 = """A computer has a 256 KByte, 4-way set associative, write back data cache with block size of 32 Bytes. The processor sends 32 bit addresses to the cache controller. Each cache tag directory entry contains, in addition to address tag, 2 valid bits, 1 modified bit and 1 replacement bit."""
Q('cm12a', MEM, SA, 'GATE CSE 2012', 2, CACHE12 + """
The number of bits in the tag field of an address is""",
"""1. Offset = 5 (32 B). Blocks = 256 KB / 32 B = 2^13. Sets = 2^13 / 4 = 2^11 → index 11.
2. Tag = 32 − 11 − 5 = **16**.
""" + SPLIT([('Tag', 16), ('Set', 11), ('Offset', 5)], hl=['Tag']) + """
Answer: **(C) 16**""",
o=['11', '14', '16', '27'], a=2)

Q('cm12b', MEM, SA, 'GATE CSE 2012', 2, CACHE12 + """
The size of the cache tag directory is""",
"""1. Har entry = tag 16 + valid 2 + modified 1 + replacement 1 = 20 bits.
2. Entries = blocks = 2^13 = 8K.
3. Directory = 8K × 20 = **160 Kbits**.

Answer: **(A) 160 Kbits**""",
o=['160 Kbits', '136 Kbits', '40 Kbits', '32 Kbits'], a=0)

# ================= 2011 =================
Q('cm11a', MEM, DM, 'GATE CSE 2011', 2,
"""An 8KB direct-mapped write-back cache is organized as multiple blocks, each of size 32-bytes. The processor generates 32-bit addresses. The cache controller maintains the tag information for each cache block comprising of the following.
1 Valid bit
1 Modified bit
As many bits as the minimum needed to identify the memory block mapped in the cache.
What is the total size of memory needed at the cache controller to store meta-data (tags) for the cache?""",
"""1. Lines = 8 KB / 32 B = 256 → index 8, offset 5 → tag = 32 − 13 = 19.
2. Har line = 19 + 1 + 1 = 21 bits.
3. Total = 256 × 21 = **5376 bits**.

Answer: **(D) 5376 bits**""",
o=['4864 bits', '6144 bits', '6656 bits', '5376 bits'], a=3)

# ================= 2010 =================
L12 = """A computer system has an L1 cache, an L2 cache, and a main memory unit connected as shown below. The block size in L1 cache is 4 words. The block size in L2 cache is 16 words. The memory access times are 2 nanoseconds, 20 nanoseconds and 200 nanoseconds for L1 cache, L2 cache and main memory unit respectively.
(Figure: L1 cache ⇄ L2 cache through a data bus of 4 words; L2 cache ⇄ main memory through a data bus of 4 words.)"""
Q('cm10a', MEM, HIER, 'GATE CSE 2010', 2, L12 + """
When there is a miss in L1 cache and a hit in L2 cache, a block is transferred from L2 cache to L1 cache. What is the time taken for this transfer?""",
"""1. L1 block = 4 words, bus = 4 words → ek hi transfer.
2. Ek transfer = L2 se padhna (20) + L1 me likhna (2) = **22 ns**.

Note: GATE Overflow aur examside dono 22 ns maante hain.
Answer: **(C) 22 ns**""",
o=['2 ns', '20 ns', '22 ns', '88 ns'], a=2)

Q('cm10b', MEM, HIER, 'GATE CSE 2010', 2, L12 + """
When there is a miss in both L1 cache and L2 cache, first a block is transferred from main memory to L2 cache, and then a block is transferred from L2 cache to L1 cache. What is the total time taken for these transfers?""",
"""1. L2 block = 16 words, bus 4 words → 4 transfers. Har transfer = memory padhna (200) + L2 me likhna (20) = 220 ns → 880 ns.
2. Phir L2 → L1 = 22 ns (pichhla sawaal).

| Step | Time |
|---|---|
| MM → L2 (4 × 220) | 880 ns |
| L2 → L1 | 22 ns |
| Total | 902 ns |

Answer: **(C) 902 ns**""",
o=['222 ns', '888 ns', '902 ns', '968 ns'], a=2)

Q('mi10a', INTF, ORG, 'GATE CSE 2010', 1,
"""A main memory unit with a capacity of 4 megabytes is built using 1M × 1-bit DRAM chips. Each DRAM chip has 1K rows of cells with 1K cells in each row. The time taken for a single refresh operation is 100 nanoseconds. The time required to perform one refresh operation on all the cells in the memory unit is""",
"""1. Ek refresh operation ek poori row refresh karta hai.
2. Saare chips parallel me refresh hote hain → ek chip ka time hi total.
3. Ek chip = 1K rows × 100 ns = **100 × 2^10 ns**.

(Chips ki ginti 32 hai, par wo saath chalte hain, isliye guna nahi.)
Answer: **(B)**""",
o=['100 nanoseconds', '100 × 2^10 nanoseconds', '100 × 2^20 nanoseconds', '3200 × 2^20 nanoseconds'], a=1)

# ================= 2009 =================
Q('mi09a', INTF, CHIP, 'GATE CSE 2009', 1,
"""How many 32K × 1 RAM chips are needed to provide a memory capacity of 256K-bytes?""",
"""Chips = total bits / ek chip ke bits = (256K × 8) / (32K × 1) = 8 × 8 = **64**.
(8 chips side by side = 1 byte width, aise 8 rows.)

Answer: **(C) 64**""",
o=['8', '32', '64', '128'], a=2)

Q('cm09a', MEM, WR, 'GATE CSE 2009', 2,
"""Consider a 4-way set associative cache (initially empty) with total 16 cache blocks. The main memory consists of 256 blocks and the request for memory blocks is in the following order:
0, 255, 1, 4, 3, 8, 133, 159, 216, 129, 63, 8, 48, 32, 73, 92, 155.
Which one of the following memory block will NOT be in cache if LRU replacement policy is used?""",
"""Sets = 16 / 4 = 4 → set = block mod 4.

| Set | Requests (order me) | Kya hua |
|---|---|---|
| 0 | 0, 4, 8, 216, 8, 48, 32, 92 | 4 bhare; 8 hit; 48 ne 0 nikala; 32 ne 4 nikala; 92 ne 216 nikala (LRU) |
| 1 | 1, 133, 129, 73 | Sirf 4, sab andar |
| 2 | (koi nahi) | |
| 3 | 255, 3, 159, 63, 155 | 155 ne 255 nikala |

Aakhir me set 0 = {8, 48, 32, 92}, set 3 = {3, 159, 63, 155}.
216 cache me nahi.
Answer: **(D) 216**""",
o=['3', '8', '129', '216'], a=3)

# ================= 2008 =================
Q('cm08a', MEM, WR, 'GATE CSE 2008', 2,
"""For inclusion to hold between two cache levels L1 and L2 in a multi-level cache hierarchy, which of the following are necessary?
I. L1 must be a write-through cache
II. L2 must be a write-through cache
III. The associativity of L2 must be greater than that of L1
IV. The L2 cache must be at least as large as the L1 cache""",
"""Inclusion = L1 ka har block L2 me bhi ho.

| Statement | Zaroori? | Kyun |
|---|---|---|
| I | ✗ | Write policy sirf data kab update ho ye batati hai, kaunse blocks hain ye nahi |
| II | ✗ | Same reason |
| III | ✗ | L2 evict kare to L1 copy invalidate karke inclusion bacha sakte hain |
| IV | ✓ | L2 chhota ho to L1 ke saare blocks usme aa hi nahi sakte |

Answer: **(A) IV only**""",
o=['IV only', 'I and IV only', 'I, II and IV only', 'I, II, III and IV'], a=0)

ARR = """Consider a machine with a 2-way set associative data cache of size 64 Kbytes and block size 16 bytes. The cache is managed using 32 bit virtual addresses and the page size is 4 Kbytes. A program to be run on this machine begins as follows:"""
ARRC = """double ARR[1024][1024];
int i, j;
/* Initialize array ARR to 0.0 */
for (i = 0; i < 1024; i++)
    for (j = 0; j < 1024; j++)
        ARR[i][j] = 0.0;"""
ARR2 = """The size of double is 8 Bytes. Array ARR is located in memory starting at the beginning of virtual page 0xFF000 and stored in row major order. The cache is initially empty and no pre-fetching is done. The only data memory references made by the program are those to array ARR."""
Q('cm08b', MEM, SA, 'GATE CSE 2008', 2, ARR + "\n```c\n" + ARRC + "\n```\n" + ARR2 + """
The total size of the tags in the cache directory is""",
"""1. Blocks = 64 KB / 16 B = 4K. Sets = 4K / 2 = 2K → index 11. Offset 4. Tag = 32 − 15 = 17.
2. Tag directory = 4K × 17 = **68 Kbits**.
""" + SPLIT([('Tag', 17), ('Set', 11), ('Offset', 4)], hl=['Tag']) + """
Answer: **(D) 68 Kbits**""",
o=['32 Kbits', '34 Kbits', '64 Kbits', '68 Kbits'], a=3)

Q('cm08c', MEM, SA, 'GATE CSE 2008', 2, ARR + "\n```c\n" + ARRC + "\n```\n" + ARR2 + """
Which of the following array elements has the same cache index as ARR[0][0]?""",
"""1. Index + offset = 15 bits → har 2^15 B = 32 KB baad same index dohraata hai.
2. Ek row = 1024 × 8 B = 8 KB. 32 KB = 4 rows.
3. ARR[0][0] se theek 32 KB aage = **ARR[4][0]**.

| Element | Offset from ARR[0][0] | Same index? |
|---|---|---|
| ARR[0][4] | 32 B | Nahi |
| ARR[4][0] | 32 KB | Haan |
| ARR[0][5] | 40 B | Nahi |
| ARR[5][0] | 40 KB | Nahi |

Answer: **(B) ARR[4][0]**""",
o=['ARR[0][4]', 'ARR[4][0]', 'ARR[0][5]', 'ARR[5][0]'], a=1)

Q('cm08d', MEM, SA, 'GATE CSE 2008', 2, ARR + "\n```c\n" + ARRC + "\n```\n" + ARR2 + """
The cache hit ratio for this initialization loop is""",
"""1. Row-major me loop lagataar addresses chhoota hai.
2. Ek block = 16 B = 2 doubles → pehla element miss (block aata hai), doosra hit.
3. Hit ratio = 1 / 2 = **50%**.

Answer: **(C) 50%**""",
o=['0%', '25%', '50%', '75%'], a=2)

# ================= 2007 =================
Q('cm07a', MEM, SA, 'GATE CSE 2007', 1,
"""Consider a 4-way set associative cache consisting of 128 lines with a line size of 64 words. The CPU generates a 20-bit address of a word in main memory. The number of bits in the TAG, LINE and WORD fields are respectively:""",
"""1. WORD = log2(64) = 6.
2. Sets = 128 / 4 = 32 → set (LINE) = 5.
3. TAG = 20 − 5 − 6 = 9.
""" + SPLIT([('TAG', 9), ('SET', 5), ('WORD', 6)]) + """
Answer: **(D) 9, 5, 6**""",
o=['9, 6, 5', '7, 7, 6', '7, 5, 8', '9, 5, 6'], a=3)

ARR07 = """Consider a machine with a byte addressable main memory of 2^16 bytes. Assume that a direct mapped data cache consisting of 32 lines of 64 bytes each is used in the system. A 50 × 50 two-dimensional array of bytes is stored in the main memory starting from memory location 1100H. Assume that the data cache is initially empty. The complete array is accessed twice. Assume that the contents of the data cache do not change in between the two accesses."""
E07 = """1. Array = 2500 bytes, 1100H = 4352 se 6851 tak. Block = address / 64 → 4352 / 64 = 68 se 6851 / 64 = 107 tak → 40 blocks.
2. Line = block mod 32.

| Blocks | Lines |
|---|---|
| 68-95 | 4-31 |
| 96-99 | 0-3 |
| 100-107 | 4-11 (68-75 se takraav) |
"""
Q('cm07b', MEM, DM, 'GATE CSE 2007', 2, ARR07 + """
How many data cache misses will occur in total?""", E07 + """
3. Pehli baar: 40 misses (sab naye). Aakhir me lines 4-11 me blocks 100-107.
4. Doosri baar: 68-75 miss (8), 76-99 hit, 100-107 phir miss (8) → 16.

Total = 40 + 16 = **56**
Answer: **(C) 56**""",
o=['40', '50', '56', '59'], a=2)

Q('cm07c', MEM, DM, 'GATE CSE 2007', 2, ARR07 + """
Which of the following lines of the data cache will be replaced by new blocks in accessing the array for the second time?""", E07 + """
3. Doosri baar sirf lines 4-11 pe adla badli hoti hai (68-75 aur 100-107 baari baari).

Answer: **(A) line 4 to line 11**""",
o=['line 4 to line 11', 'line 4 to line 12', 'line 0 to line 7', 'line 0 to line 8'], a=0)

# ================= 2006 =================
Q('mi06a', INTF, ORG, 'GATE CSE 2006', 2,
"""A CPU has a cache with block size 64 bytes. The main memory has k banks, each bank being c bytes wide. Consecutive c-byte chunks are mapped on consecutive banks with wrap-around. All the k banks can be accessed in parallel, but two accesses to the same bank must be serialized. A cache block access may involve multiple iterations of parallel bank accesses depending on the amount of data obtained by accessing all the k banks in parallel. Each iteration requires decoding the bank numbers to be accessed in parallel and this takes k/2 ns. The latency of one bank access is 80 ns. If c = 2 and k = 24, the latency of retrieving a cache block starting at address zero from main memory is:""",
"""1. Ek iteration me data = k × c = 24 × 2 = 48 bytes.
2. 64 bytes ke liye ⌈64 / 48⌉ = 2 iterations.
3. Ek iteration = decode (24 / 2 = 12 ns) + bank access (80 ns) = 92 ns.
4. Total = 2 × 92 = **184 ns**.

Answer: **(D) 184 ns**""",
o=['92 ns', '104 ns', '172 ns', '184 ns'], a=3)

H06 = """Consider two cache organizations: The first one is 32 KB 2-way set associative with 32-byte block size. The second one is of the same size but direct mapped. The size of an address is 32 bits in both cases. A 2-to-1 multiplexer has a latency of 0.6 ns while a k-bit comparator has a latency of k/10 ns. The hit latency of the set associative organization is h1 while that of the direct mapped one is h2."""
Q('cm06a', MEM, SA, 'GATE CSE 2006', 2, H06 + """
The value of h1 is:""",
"""1. 2-way: blocks = 1K, sets = 512 → index 9, offset 5 → tag = 18.
2. Hit path = tag compare (18 / 10 = 1.8 ns) + 2-to-1 mux se way chunna (0.6 ns).
3. h1 = 1.8 + 0.6 = **2.4 ns**.

Answer: **(A) 2.4 ns**""",
o=['2.4 ns', '2.3 ns', '1.8 ns', '1.7 ns'], a=0)

Q('cm06b', MEM, DM, 'GATE CSE 2006', 2, H06 + """
The value of h2 is:""",
"""1. Direct mapped: lines = 1K → index 10, offset 5 → tag = 17.
2. Sirf ek comparator, mux nahi → h2 = 17 / 10 = **1.7 ns**.

Answer: **(D) 1.7 ns**""",
o=['2.4 ns', '2.3 ns', '1.8 ns', '1.7 ns'], a=3)

P06 = """A CPU has a 32 KB direct mapped cache with 128-byte block size. Suppose A is a two-dimensional array of size 512 × 512 with elements that occupy 8 bytes each. Consider the following two C code segments, P1 and P2.
P1:
```c
for (i = 0; i < 512; i++) {
    for (j = 0; j < 512; j++) {
        x += A[i][j];
    }
}
```
P2:
```c
for (i = 0; i < 512; i++) {
    for (j = 0; j < 512; j++) {
        x += A[j][i];
    }
}
```
P1 and P2 are executed independently with the same initial state, namely, the array A is not in the cache and i, j, x are in registers. Let the number of cache misses experienced by P1 be M1 and that for P2 be M2."""
E06 = """| Cheez | Value |
|---|---|
| Elements per block | 128 / 8 = 16 |
| Cache lines | 32 KB / 128 B = 256 |
| Ek row ka size | 512 × 8 = 4 KB = 32 blocks |
| Poora array | 2 MB = 16384 blocks |
"""
Q('cm06c', MEM, DM, 'GATE CSE 2006', 2, P06 + """
The value of M1 is:""", E06 + """
P1 row-wise chalta hai → har block me pehla element miss, baaki 15 hit.
M1 = 512 × 512 / 16 = **16384**.
Answer: **(C) 16384**""",
o=['0', '2048', '16384', '262144'], a=2)

Q('cm06d', MEM, DM, 'GATE CSE 2006', 2, P06 + """
The value of the ratio M1/M2 is:""", E06 + """
1. P2 column-wise: A[0][i], A[1][i], ... har agla element 4 KB door → naya block.
2. Ek column 512 blocks chhoota hai, cache me sirf 256 lines. Aur 4 KB = 32 lines ka gap → ye 512 blocks sirf 8 lines pe baar baar girte hain. Agle column tak purane blocks nikal chuke hote hain.
3. To har access miss: M2 = 512 × 512 = 262144.
4. M1 / M2 = 16384 / 262144 = **1/16**.

Answer: **(B) 1/16**""",
o=['0', '1/16', '1/8', '16'], a=1)

# ================= 2005 =================
Q('cm05a', MEM, HIER, 'GATE CSE 2005', 1,
"""Increasing the RAM of a computer typically improves performance because:""",
"""RAM badhne se zyada pages ek saath memory me reh sakte hain → disk se laane wale **page faults kam**.
- (A) Virtual memory RAM se nahi badhti.
- (B) Bada RAM tez nahi hota.
- (D) Segmentation fault program ki galti hai, RAM se nahi.

Answer: **(C) Fewer page faults occur**""",
o=['Virtual memory increases', 'Larger RAMs are faster', 'Fewer page faults occur', 'Fewer segmentation faults occur'], a=2)

Q('cm05b', MEM, DM, 'GATE CSE 2005', 2,
"""Consider a direct mapped cache of size 32 KB with block size 32 bytes. The CPU generates 32 bit addresses. The number of bits needed for cache indexing and the number of tag bits are respectively""",
"""Lines = 32 KB / 32 B = 1K → index 10. Offset 5. Tag = 32 − 15 = 17.
""" + SPLIT([('Tag', 17), ('Index', 10), ('Offset', 5)]) + """
Answer: **(A) 10, 17**""",
o=['10, 17', '10, 22', '15, 17', '5, 17'], a=0)

# ================= 2004 =================
Q('cm04a', MEM, WR, 'GATE CSE 2004', 2,
"""Consider a small two-way set-associative cache memory, consisting of four blocks. For choosing the block to be replaced, use the least recently used (LRU) scheme. The number of cache misses for the following sequence of block addresses is
8, 12, 0, 12, 8""",
"""Sets = 4 / 2 = 2 → set = block mod 2. Saare blocks even → sab set 0 me.

| Access | Set 0 (LRU pehle) | Result |
|---|---|---|
| 8 | 8 | Miss |
| 12 | 8, 12 | Miss |
| 0 | 12, 0 | Miss (8 gaya) |
| 12 | 0, 12 | Hit |
| 8 | 12, 8 | Miss (0 gaya) |

Misses = **4**
Answer: **(C) 4**""",
o=['2', '3', '4', '5'], a=2)

# ================= 2001 =================
Q('cm01a', MEM, HIER, 'GATE CSE 2001', 1,
"""More than one word are put in one cache block to""",
"""Ek word chahiye to uske paas wale words bhi jaldi chahiye honge (array, instructions) — ye **spatial locality** hai. Isliye block me kai words saath laate hain.
Temporal locality = wahi word dobara; uske liye block bada karna zaroori nahi.

Answer: **(B)**""",
o=['exploit the temporal locality of reference in a program', 'exploit the spatial locality of reference in a program', 'reduce the miss penalty', 'none of the above'], a=1)

Q('cm01b', MEM, SA, 'GATE CSE 2001', 5,
"""A CPU has 32-bit memory address and a 256 KB cache memory. The cache is organized as a 4-way set associative cache with cache block size of 16 bytes.
(a) What is the number of sets in the cache?
(b) What is the size (in bits) of the tag field per cache block?
(c) What is the number and size of comparators required for tag matching?
(d) How many address bits are required to find the byte offset within a cache block?
(e) What is the total amount of extra memory (in bytes) required for the tag bits?
(Enter the answer to part (a).)""",
"""| Part | Working | Answer |
|---|---|---|
| (a) Sets | 256 KB / (16 B × 4) = 2^12 | 4096 |
| (d) Offset | log2(16) | 4 bits |
| (b) Tag | 32 − 12 − 4 | 16 bits |
| (c) Comparators | ek set ke 4 ways ek saath | 4 comparators, 16-bit each |
| (e) Tag memory | 2^14 blocks × 16 bits = 2^18 bits | 32 KB |
""" + SPLIT([('Tag', 16), ('Set', 12), ('Offset', 4)]) + """
Answer (a): **4096**""", n=4096)

# ================= 1999 =================
Q('cm99a', MEM, SA, 'GATE CSE 1999', 1,
"""The main memory of a computer has 2cm blocks while the cache has 2c blocks. If the cache uses the set associative mapping scheme with 2 blocks per set, then block k of the main memory maps to the set""",
"""Sets = 2c / 2 = c → block k ka set = **k mod c**.

Answer: **(B)**""",
o=['(k mod m) of the cache', '(k mod c) of the cache', '(k mod 2c) of the cache', '(k mod 2cm) of the cache'], a=1)

# ================= 1996 =================
Q('mi96a', INTF, CHIP, 'GATE CSE 1996', 1,
"""A ROM is used to store the table for multiplication of two 8-bit unsigned integers. The size of ROM required is""",
"""Input = 8 + 8 = 16 bits → 2^16 = 64K words. Product of two 8-bit numbers = max 16 bits.
ROM = **64K × 16**.

Answer: **(D)**""",
o=['256 × 16', '64K × 8', '4K × 16', '64K × 16'], a=3)

# ================= 1995 =================
Q('mi95a', INTF, CHIP, 'GATE CSE 1995', 1,
"""A ROM is used to store a truth table for a binary multiplier unit that will multiply two 4-bit numbers. The size of the ROM (number of words × number of bits) that is required to accommodate the truth table is M words × N bits. Write the values of M and N.
(Enter M.)""",
"""Address = do 4-bit inputs = 8 bits → M = 2^8 = **256** words. Product max 8 bits → N = **8**.
ROM = 256 × 8.

Answer: **M = 256** (N = 8)""", n=256)

Q('mi95b', INTF, ORG, 'GATE CSE 1995', 1,
"""The capacity of a memory unit is defined by the number of words multiplied by the number of bits/word. How many separate address and data lines are needed for a memory of 4K × 16?""",
"""4K = 2^12 words → 12 address lines. Har word 16 bits → 16 data lines.

Answer: **(C) 12 address, 16 data lines**""",
o=['10 address, 16 data lines', '11 address, 8 data lines', '12 address, 16 data lines', '12 address, 12 data lines'], a=2)

Q('cm95a', MEM, SA, 'GATE CSE 1995', 1,
"""A computer system has a 4K word cache organized in a block-set-associative manner with 4 blocks per set, 64 words per block. The number of bits in the SET and WORD fields of the main memory address format is:""",
"""Blocks = 4K / 64 = 64. Sets = 64 / 4 = 16 → SET = 4 bits. WORD = log2(64) = 6 bits.

Answer: **(D) 4, 6**""",
o=['15, 4', '6, 4', '7, 2', '4, 6'], a=3)

# ================= 1990 =================
Q('cm90a', MEM, SA, 'GATE CSE 1990', 2,
"""A block-set associative cache memory consists of 128 blocks divided into four block sets. The main memory consists of 16,384 blocks and each block contains 256 eight bit words.
1. How many bits are required for addressing the main memory?
2. How many bits are needed to represent the TAG, SET and WORD fields?
(Enter the answer to part 1.)""",
""""Four block sets" = har set me 4 blocks → sets = 128 / 4 = 32.

| Field | Working | Bits |
|---|---|---|
| Address | 16384 × 256 = 2^14 × 2^8 | 22 |
| WORD | log2(256) | 8 |
| SET | log2(32) | 5 |
| TAG | 22 − 5 − 8 | 9 |
""" + SPLIT([('TAG', 9), ('SET', 5), ('WORD', 8)]) + """
Answer: **22** bits (TAG 9, SET 5, WORD 8)""", n=22)
