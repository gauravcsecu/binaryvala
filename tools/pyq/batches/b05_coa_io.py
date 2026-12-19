"""Batch 5 (plan day 24 Dec): COA I/O, interrupts, DMA.
Source list: examside COA chapter 'IO Interface' (30) + practicepyq Input Output list.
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
IO = 'coa-io'
PIO, INT, DMA = 'Programmed I/O', 'Interrupts', 'DMA modes'

Q('io26s2a', IO, INT, 'GATE CSE 2026 Set 2', 1,
"""Consider the following two statements about interrupt handling by a CPU.
S1: A non-vectored interrupt usually takes more time to start the execution of the interrupt service routine (ISR) than a vectored interrupt.
S2: In the daisy chain mechanism, the CPU polls each input device individually to identify the source of the interrupt.
Which one of the following options is correct?""",
"""| Statement | Sahi? | Kyun |
|---|---|---|
| S1 | ✓ | Non-vectored me ISR ka address pehle se nahi pata, CPU ko dhoondhna padta hai (polling/software) → der |
| S2 | ✗ | Daisy chain me polling nahi hoti. INTA signal device se device aage jaata hai, jo device interrupt kar raha hai wo signal rok ke apna vector deta hai |

Answer: **(C) S1 is true and S2 is false**""",
o=['Both S1 and S2 are true', 'Both S1 and S2 are false', 'S1 is true and S2 is false', 'S1 is false and S2 is true'], a=2)

Q('io25s1a', IO, INT, 'GATE CSE 2025 Set 1', 1,
"""Suppose a program is running on a non-pipelined single processor computer system. The computer is connected to an external device that can interrupt the processor asynchronously. The processor needs to execute the interrupt service routine (ISR) to serve this interrupt. The following steps (not necessarily in order) are taken by the processor when the interrupt arrives:
(i) The processor saves the content of the program counter.
(ii) The program counter is loaded with the start address of the ISR.
(iii) The processor finishes the present instruction.
Which ONE of the following is the CORRECT sequence of steps?""",
"""""" + F(figs.flow(['(Interrupt aata hai', 'Step iii: chal rahi instruction poori', 'Step i: PC save karo', 'Step ii: PC = ISR ka address', '(ISR chalta hai'])) + """
PC pehle save karna zaroori hai, warna ISR ka address daalte hi purana PC kho jaata.
Answer: **(A) (iii), (i), (ii)**""",
o=['(iii), (i), (ii)', '(i), (iii), (ii)', '(i), (ii), (iii)', '(iii), (ii), (i)'], a=0)

Q('io24s2a', IO, DMA, 'GATE CSE 2024 Set 2', 1,
"""Consider a computer with a 4 MHz processor. Its DMA controller can transfer 8 bytes in 1 cycle from a device to main memory through cycle stealing at regular intervals. Which one of the following is the data transfer rate (in bits per second) of the DMA controller if 1% of the processor cycles are used for DMA?""",
"""1. Cycles per second = 4 × 10^6. DMA ko 1% → 40,000 cycles/sec.
2. Har cycle 8 bytes = 64 bits.
3. Rate = 40,000 × 64 = **25,60,000 bits/sec**.

Answer: **(C)**""",
o=['2,56,000', '3,200', '25,60,000', '32,000'], a=2)

Q('io24s1a', IO, DMA, 'GATE CSE 2024 Set 1', 1,
"""Which one of the following statements is FALSE?""",
"""| Option | Sach? | Kyun |
|---|---|---|
| A. Cycle stealing me ek stolen cycle me ek word | ✓ | Cycle stealing ki definition |
| B. Bulk transfer me burst mode ka throughput zyada | ✓ | Burst me bus lagataar DMA ke paas |
| C. Programmed I/O ka CPU utilization interrupt I/O se behtar | ✗ | Programmed I/O me CPU ruk ke device check karta rehta hai → utilization kharab |
| D. Vectored interrupt me ISR jaldi shuru | ✓ | Address seedha milta hai |

FALSE wala: **(C)**""",
o=['In the cycle stealing mode of DMA, one word of data is transferred between an I/O device and main memory in a stolen cycle', 'For bulk data transfer, the burst mode of DMA has a higher throughput than the cycle stealing mode', 'Programmed I/O mechanism has a better CPU utilization than the interrupt driven I/O mechanism', 'The CPU can start executing an interrupt service routine faster with vectored interrupts than with non-vectored interrupts'], a=2)

Q('io23a', IO, PIO, 'GATE CSE 2023', 1,
"""A keyboard connected to a computer is used at a rate of 1 keystroke per second. The computer system polls the keyboard every 10 ms (milli seconds) to check for a keystroke and consumes 100 µs (micro seconds) for each poll. If it is determined after polling that a key has been pressed, the system consumes an additional 200 µs to process the keystroke. Let T1 denote the fraction of a second spent in polling and processing a keystroke.
In an alternative implementation, the system uses interrupts instead of polling. An interrupt is raised for every keystroke. It takes a total of 1 ms for servicing an interrupt and processing a keystroke. Let T2 denote the fraction of a second spent in servicing the interrupt and processing a keystroke.
The ratio T1/T2 is ____. (Rounded off to one decimal place)""",
"""| Design | Ek second me kaam | Time |
|---|---|---|
| Polling | 100 polls × 100 µs + 1 keystroke × 200 µs | 10 ms + 0.2 ms = 10.2 ms |
| Interrupt | 1 keystroke × 1 ms | 1 ms |

T1 / T2 = 10.2 / 1 = **10.2**
Seekh: kam aane wale events ke liye polling bahut time barbaad karta hai.
Answer: **10.2**""", n=10.2, tol=0.05)

Q('io22a', IO, DMA, 'GATE CSE 2022', 1,
"""Which one of the following facilitates transfer of bulk data from hard disk to main memory with the highest throughput?""",
"""DMA me data seedha disk se memory jaata hai, har byte ke liye CPU ki zaroorat nahi. Interrupt, polling, programmed I/O sab me CPU har word chhoota hai → dheema.

Answer: **(A) DMA based I/O transfer**""",
o=['DMA based I/O transfer', 'Interrupt driven I/O transfer', 'Polling based I/O transfer', 'Programmed I/O transfer'], a=0)

Q('io21s2a', IO, DMA, 'GATE CSE 2021 Set 2', 1,
"""Consider a computer system with DMA support. The DMA module is transferring one 8-bit character in one CPU cycle from a device to memory through cycle stealing at regular intervals. Consider a 2 MHz processor. If 0.5% processor cycles are used for DMA, the data transfer rate of the device is ____ bits per second.""",
"""1. 2 MHz → 2 × 10^6 cycles/sec. 0.5% → 10,000 cycles/sec DMA ko.
2. Har cycle 8 bits → 10,000 × 8 = **80,000 bits/sec**.

Answer: **80000**""", n=80000)

Q('io18a', IO, INT, 'GATE CSE 2018', 1,
"""The following are some events that occur after a device controller issues an interrupt while process L is under execution.
(P) The processor pushes the process status of L onto the control stack.
(Q) The processor finishes the execution of the current instruction.
(R) The processor executes the interrupt service routine.
(S) The processor pops the process status of L from the control stack.
(T) The processor loads the new PC value based on the interrupt.
Which one of the following is the correct order in which the events above occur?""",
"""| Step | Event |
|---|---|
| 1 | Q: chal rahi instruction poori |
| 2 | P: L ka status stack pe |
| 3 | T: PC = ISR ka address |
| 4 | R: ISR chalta hai |
| 5 | S: L ka status wapas |

Answer: **(A) QPTRS**""",
o=['QPTRS', 'PTRSQ', 'TRPQS', 'QTPRS'], a=0)

Q('io16s1a', IO, DMA, 'GATE CSE 2016 Set 1', 2,
"""The size of the data count register of a DMA controller is 16 bits. The processor needs to transfer a file of 29,154 kilobytes from disk to main memory. The memory is byte addressable. The minimum number of times the DMA controller needs to get the control of the system bus from the processor to transfer the file from the disk to main memory is ____.""",
"""1. 16-bit count → ek baar me max 2^16 bytes = 64 KB.
2. Baar = ⌈29154 / 64⌉ = ⌈455.53⌉ = **456**.

Answer: **456**""", n=456)

Q('io11a', IO, INT, 'GATE CSE 2011', 1,
"""A computer handles several interrupt sources of which the following are relevant for this question.
Interrupt from CPU temperature sensor (raises interrupt if CPU temperature is too high)
Interrupt from Mouse (raises interrupt if the mouse is moved or a button is pressed)
Interrupt from Keyboard (raises interrupt when a key is pressed or released)
Interrupt from Hard Disk (raises interrupt when a disk read is completed)
Which one of these will be handled at the HIGHEST priority?""",
"""CPU zyada garam = hardware kharab hone ka khatra → sabse zaroori. Mouse/keyboard/disk thoda ruk sakte hain.

Answer: **(D) Interrupt from CPU temperature sensor**""",
o=['Interrupt from Hard Disk', 'Interrupt from Mouse', 'Interrupt from Keyboard', 'Interrupt from CPU temperature sensor'], a=3)

Q('io11b', IO, DMA, 'GATE CSE 2011', 2,
"""On a non-pipelined sequential processor, a program segment, which is a part of the interrupt service routine, is given to transfer 500 bytes from an I/O device to memory.
Initialize the address register
Initialize the count to 500
LOOP: Load a byte from device
Store in memory at address given by address register
Increment the address register
Decrement the count
If count != 0 go to LOOP
Assume that each statement in this program is equivalent to a machine instruction which takes one clock cycle to execute if it is a non-load/store instruction. The load-store instructions take two clock cycles to execute.
The designer of the system also has an alternate approach of using the DMA controller to implement the same transfer. The DMA controller requires 20 clock cycles for initialization and other overheads. Each DMA transfer cycle takes two clock cycles to transfer one byte of data from the device to the memory.
What is the approximate speedup when the DMA controller based design is used in place of the interrupt driven program based input-output?""",
"""| Design | Cycles |
|---|---|
| Program | 2 (init) + 500 × (2 load + 2 store + 1 + 1 + 1) = 2 + 3500 = 3502 |
| DMA | 20 + 500 × 2 = 1020 |

Speedup = 3502 / 1020 ≈ **3.4**
Answer: **(A) 3.4**""",
o=['3.4', '4.4', '5.1', '6.7'], a=0)

Q('io09a', IO, INT, 'GATE CSE 2009', 1,
"""A CPU generally handles an interrupt by executing an interrupt service routine""",
"""Instruction beech me nahi rok sakte (aadhi bani state). Isliye CPU har instruction poori karke interrupt line/register dekhta hai.

Answer: **(C) By checking the interrupt register after finishing the execution of the current instruction**""",
o=['As soon as an interrupt is raised', 'By checking the interrupt register at the end of fetch cycle', 'By checking the interrupt register after finishing the execution of the current instruction', 'By checking the interrupt register at fixed time intervals'], a=2)

Q('io05a', IO, PIO, 'GATE CSE 2005', 1,
"""Normally user programs are prevented from handling I/O directly by I/O instructions in them. For CPUs having explicit I/O instructions, such I/O protection is ensured by having the I/O instructions privileged. In a CPU with memory mapped I/O, there is no explicit I/O instruction. Which one of the following is true for a CPU with memory mapped I/O?""",
"""Memory mapped I/O me device ke registers memory addresses jaise hain. OS un addresses ko user process ke address space me map hi nahi karta (page table / protection se) → user program unhe chhoo nahi sakta. Ye kaam OS ke routines karte hain.

Answer: **(A) I/O protection is ensured by operating system routine(s)**""",
o=['I/O protection is ensured by operating system routine(s)', 'I/O protection is ensured by a hardware trap', 'I/O protection is ensured during system configuration', 'I/O protection is not possible'], a=0)

Q('io05b', IO, INT, 'GATE CSE 2005', 2,
"""A device with data transfer rate 10 KB/sec is connected to a CPU. Data is transferred byte-wise. Let the interrupt overhead be 4 µsec. The byte transfer time between the device interface register and CPU or memory is negligible. What is the minimum performance gain of operating the device under interrupt mode over operating it under program controlled mode?""",
"""1. Ek byte har 1/10K sec = 100 µs pe aata hai.
2. Program controlled: CPU poore 100 µs device ka intezaar karta hai.
3. Interrupt: CPU sirf 4 µs kharch karta hai.
4. Gain = 100 / 4 = **25**.

Answer: **(B) 25**""",
o=['15', '25', '35', '45'], a=1)

Q('io05c', IO, DMA, 'GATE CSE 2005', 2,
"""Consider a disk drive with the following specifications:
16 surfaces, 512 tracks/surface, 512 sectors/track, 1 KB/sector, rotation speed 3000 rpm. The disk is operated in cycle stealing mode whereby whenever one 4 byte word is ready it is sent to memory; similarly, for writing, the disk interface reads a 4 byte word from the memory in each DMA cycle. Memory cycle time is 40 nsec. The maximum percentage of time that the CPU gets blocked during DMA operation is:""",
"""1. Ek rotation = 60 / 3000 s = 20 ms. Ek track = 512 × 1 KB = 512 KB per 20 ms.
2. Ek 4-byte word kitni der me: 20 ms / (512 KB / 4) = 20 ms / 131072 ≈ 152.6 ns.
3. Har 152.6 ns me CPU 40 ns ke liye rukta hai → 40 / 152.6 ≈ 26%.

Sabse paas option **25**.
Answer: **(B) 25**""",
o=['10', '25', '40', '50'], a=1)

Q('io04a', IO, INT, 'GATE CSE 2004', 1,
"""Which one of the following is true for a CPU having a single interrupt request line and a single interrupt grant line?""",
"""Ek request line pe kai devices OR karke jod sakte hain, aur grant line ko daisy chain me ek se doosre tak bhej sakte hain. Grant milne pe device apna vector data bus pe daal deta hai → vectored bhi possible.

Answer: **(C) Vectored interrupts and multiple interrupting devices are both possible.**""",
o=['Neither vectored interrupt nor multiple interrupting devices are possible.', 'Vectored interrupts are not possible but multiple interrupting devices are possible.', 'Vectored interrupts and multiple interrupting devices are both possible.', 'Vectored interrupt is possible but multiple interrupting devices are not possible.'], a=2)

Q('io04b', IO, PIO, 'GATE CSE 2004', 1,
"""How many 8-bit characters can be transmitted per second over a 9600 baud serial communication link using asynchronous mode of transmission with one start bit, eight data bits, two stop bits, and one parity bit?""",
"""Ek character = 1 + 8 + 2 + 1 = 12 bits.
Characters per second = 9600 / 12 = **800**.

Answer: **(B) 800**""",
o=['600', '800', '876', '1200'], a=1)

Q('io04c', IO, DMA, 'GATE CSE 2004', 2,
"""A hard disk with a transfer rate of 10 Mbytes/second is constantly transferring data to memory using DMA. The processor runs at 600 MHz, and takes 300 and 900 clock cycles to initiate and complete DMA transfer respectively. If the size of the transfer is 20 Kbytes, what is the percentage of processor time consumed for the transfer operation?""",
"""1. Ek transfer ka time = 20 KB / 10 MB/s = 2 ms.
2. CPU ka kaam = 300 + 900 = 1200 cycles / 600 MHz = 2 µs.
3. Percentage = 2 µs / 2 ms × 100 = **0.1%**.

Answer: **(D) 0.1%**""",
o=['5.0%', '1.0%', '0.5%', '0.1%'], a=3)

Q('io02a', IO, PIO, 'GATE CSE 2002', 1,
"""In serial data transmission, every byte of data is padded with a '0' in the beginning and one or two '1's at the end of byte because""",
"""Asynchronous line pe koi common clock nahi. Start bit (0) receiver ko batata hai "byte shuru", stop bit (1) "byte khatam". Isse receiver har byte pe sync hota hai.

Answer: **(A) Receiver is to be synchronized for byte reception**""",
o=['Receiver is to be synchronized for byte reception', "Receiver recovers lost '0's and '1's from these padded bits", 'Padded bits are useful in parity computation', 'None of the above'], a=0)

Q('io02b', IO, INT, 'GATE CSE 2002', 1,
"""A device employing INTR line for device interrupt puts the CALL instruction on the data bus while""",
"""CPU interrupt maanta hai to INTA (interrupt acknowledge) active karta hai. Usi waqt device data bus pe CALL/vector daalta hai.

Answer: **(A) INTA is active**""",
o=['INTA is active', 'HOLD is active', 'READY is active', 'None of the above'], a=0)

Q('io01a', IO, INT, 'GATE CSE 2001', 1,
"""A processor needs software interrupt to""",
"""User program privileged kaam (I/O, memory allocation) khud nahi kar sakta. Software interrupt (trap / system call) se kernel mode me jaake OS se service maangta hai.

Answer: **(C) obtain system services which need execution of privileged instructions**""",
o=['test the interrupt system of the processor', 'implement co-routines', 'obtain system services which need execution of privileged instructions', 'return from subroutine'], a=2)

Q('io00a', IO, PIO, 'GATE CSE 2000', 2,
"""A graphics card has on board memory of 1 MB. Which of the following modes can the card not support?""",
"""256 colours = 1 byte/pixel, 16 million colours = 3 bytes/pixel. Monitor ka size farak nahi dalta. 1 MB = 1,048,576 bytes.

| Mode | Bytes |
|---|---|
| A. 1600 × 400, 256 col | 640,000 ✓ |
| B. 1600 × 400, 16M col | 1,920,000 ✗ |
| C. 800 × 400, 16M col | 960,000 ✓ |
| D. 800 × 800, 256 col | 640,000 ✓ |

Answer: **(B)**""",
o=['1600 × 400 resolution with 256 colours on a 17 inch monitor', '1600 × 400 resolution with 16 million colours on a 14 inch monitor', '800 × 400 resolution with 16 million colours on a 17 inch monitor', '800 × 800 resolution with 256 colours on a 14 inch monitor'], a=1)

Q('io98a', IO, INT, 'GATE CSE 1998', 1,
"""Which of the following devices should get higher priority in assigning interrupts?""",
"""Hard disk sabse tez data deta hai; turant service na mile to data chhoot (overrun) sakta hai. Printer, keyboard, floppy dheeme hain.

Answer: **(A) Hard disk**""",
o=['Hard disk', 'Printer', 'Keyboard', 'Floppy disk'], a=0)

Q('io98b', IO, INT, 'GATE CSE 1998', 1,
"""Which of the following is true?""",
"""| Option | Sach? | Kyun |
|---|---|---|
| A. Enable na ho to CPU interrupt process nahi karega | ✗ | Non-maskable interrupt (NMI) enable ke bina bhi aata hai |
| B. Loop instructions poori hone tak interrupt nahi hoti | ✗ | Har iteration ke beech interrupt aa sakta hai |
| C. Nayi instruction se pehle CPU interrupt check karta hai | ✓ | Instruction cycle ka hissa |
| D. Sirf level triggered | ✗ | Edge triggered bhi hote hain |

Note: kuch jagah (A) bhi likha milta hai, par NMI ki wajah se (C) hi hamesha sahi.
Answer: **(C)**""",
o=['Unless enabled, a CPU will not be able to process interrupts.', 'Loop instructions cannot be interrupted till they complete.', 'A processor checks for interrupts before executing a new instruction.', 'Only level triggered interrupts are possible on microprocessors.'], a=2)

Q('io97a', IO, DMA, 'GATE CSE 1997', 1,
"""The correct matching for the following pairs is

| List I | List II |
|---|---|
| (a) DMA I/O | (1) High speed RAM |
| (b) Cache | (2) Disk |
| (c) Interrupt I/O | (3) Printer |
| (d) Condition Code Register | (4) ALU |""",
"""| Item | Match | Kyun |
|---|---|---|
| a. DMA I/O | 2. Disk | Bade block tez transfer |
| b. Cache | 1. High speed RAM | CPU ke paas tez memory |
| c. Interrupt I/O | 3. Printer | Dheema device, kabhi kabhi service |
| d. Condition code register | 4. ALU | Flags ALU ke result se |

Answer: **(B) a-2, b-1, c-3, d-4**""",
o=['a-4, b-3, c-1, d-2', 'a-2, b-1, c-3, d-4', 'a-4, b-3, c-2, d-1', 'a-2, b-3, c-4, d-1'], a=1)

Q('io96a', IO, INT, 'GATE CSE 1996', 1,
"""For the daisy chain scheme of connecting I/O devices, which of the following statements is true?""",
"""Grant (INTA) signal CPU ke sabse paas wale device se shuru hota hai. Wo khud interrupt kar raha ho to aage nahi jaane deta → paas wale ki priority zyada, door wale ki kam.
""" + F(figs.blocks({'c': (6, 30, 60, 34, 'CPU', 'h'), 'd1': (100, 30, 74, 34, 'Device 1', 'n'), 'd2': (208, 30, 74, 34, 'Device 2', 'n'), 'd3': (316, 30, 74, 34, 'Device 3', 'n')},
    [('c', 'd1', ''), ('d1', 'd2', ''), ('d2', 'd3', '')]), 'INTA chain: Device 1 sabse oonchi priority') + """
Answer: **(A) It gives non-uniform priority to various devices**""",
o=['It gives non-uniform priority to various devices', 'It gives uniform priority to all devices', 'It is only useful for connecting slow devices to a processor device', 'It requires a separate interrupt pin on the processor for each device'], a=0)

Q('io95a', IO, INT, 'GATE CSE 1995', 1,
"""In a vectored interrupt:""",
"""Vectored = interrupt karne wala device khud batata hai ki ISR kahan hai (vector bhej ke). CPU ko dhoondhna nahi padta.

Answer: **(B) The interrupting source supplies the branch information to the processor through an interrupt vector**""",
o=['The branch address is assigned to a fixed location in memory', 'The interrupting source supplies the branch information to the processor through an interrupt vector', 'The branch address is obtained from a register in the processor', 'None of the above'], a=1)

Q('io92a', IO, PIO, 'GATE CSE 1992', 1,
"""Start and stop bits do not contain any 'information' but are used in serial communication for""",
"""Asynchronous serial me ye bits receiver ko har character ki shuruaat aur ant batate hain → **synchronization**.

Answer: **(C) Synchronization**""",
o=['Error detection', 'Error correction', 'Synchronization', 'Slowing down the communications'], a=2)
