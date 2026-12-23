/* demos for coa-io */
(function({S,B,A,L,G,K,P,X,row,TT,VALID,tf}){
/* groups: [["Programmed I/O",0,3],["Memory-mapped and isolated",3,10],["Interrupts",10,13],["DMA modes",13,15]] */
/* I/O demos: full hardware view */
const DIO=[];
const T_=(k,y,s,t,fs,x,an)=>L(k,x||260,y,s,{t:t||'b',fs:fs||14,an:an||'middle'});
const c_=(k,x,y,v,w,t,o)=>B(k,x,y,v,Object.assign({w:w||90,h:36,rx:7,fs:13,t:t||''},o||{}));
const slot=(k,i,y,v,t,w)=>B(k,60+i*(w||38),y,v,{w:(w||38)-3,h:28,rx:4,fs:11,t:t||''});
/* register / pin / bus / vertical wire */
const rg=(k,x,y,v,w,t)=>B(k,x,y,v,{w:w||74,h:28,rx:5,fs:11,t:t||''});
const bus=(k,y,v,t)=>B(k,6,y,v,{w:508,h:22,rx:4,fs:11,t:t||'fr'});
const BUSES=(y)=>[bus('ab',y,'address bus (16 lines)'),bus('db',y+28,'data bus (8 lines)'),bus('cb',y+56,'control bus')];
const wire=(k,from,fx,to,tx,c)=>A(k,from,to,{v:1,ox:0,tx:fx-tx,c:c||'ink'});
const bx=(k,x,y,w,h,v,t,fs)=>B(k,x,y,v,{w,h,rx:6,fs:fs||12,t:t||''});

/* interface unit */
DIO.push({title:'Inside an I/O interface unit',H:360,code:['the interface sits between the CPU buses and the device','CS selects this chip; S1 S0 pick one register inside it','S1 S0 = 10, WR: CPU writes a command into the control register','S1 S0 = 11, RD: CPU reads the status register','S1 S0 = 00, RD: CPU reads the data that arrived at Port A','so one device needs only four addresses'],steps:[
 S(0,[bx('cpu',6,20,56,290,'CPU','hi',13),G('gi',92,0,338,330,'interface unit'),bx('dbf',104,30,104,44,'data buffer'),bx('log',104,150,104,128,'','',11),L('lg',156,272,'control logic',{fs:11,t:'b'}),bx('ib',240,20,44,290,'bus','fr',11),
   bx('pa',308,26,110,38,'Port A'),bx('pb',308,82,110,38,'Port B'),bx('cr',308,170,110,38,'control reg'),bx('sr',308,238,110,38,'status reg'),bx('dev',458,20,56,290,'device','fr',11),
   A('d1','cpu','dbf',{hz:1}),A('d2','dbf','ib',{hz:1}),A('a1','pa','dev',{hz:1}),A('a2','pb','dev',{hz:1}),A('a3','cr','dev',{hz:1}),A('a4','dev','sr',{hz:1})],'blocks'),
 S(1,[rg('cs',110,188,'CS  S1  S0',92,'hi'),rg('rw',110,224,'RD  WR',92),A('s1','cpu','log',{hz:1,oy:60})],'select'),
 S(2,[P('cs',{v:'CS=1  10'}),P('rw',{v:'WR',t:'bad'}),P('cr',{v:'control: 01H',t:'bad'}),P('dbf',{v:'01H',t:'bad'}),T_('t1',352,'write command: "start reading"','b',12)],'write control'),
 S(3,[P('cs',{v:'CS=1  11'}),P('rw',{v:'RD',t:'ok'}),P('cr',{t:''}),P('sr',{v:'status: ready',t:'ok'}),P('dbf',{v:'ready bit',t:'ok'}),P('t1',{s:'read status: has data arrived?',t:'ok'})],'read status'),
 S(4,[P('cs',{v:'CS=1  00'}),P('sr',{t:''}),P('pa',{v:'Port A: 4BH',t:'hi'}),P('dbf',{v:'4BH',t:'hi'}),P('t1',{s:'read Port A: the byte travels to the CPU',t:'b'})],'read data'),
 S(5,[P('t1',{s:'S1S0: 00 Port A, 01 Port B, 10 control, 11 status'})],'four addresses')]});

/* 1 programmed I/O on the hardware */
DIO.push({title:'Programmed I/O: registers, pins and buses in one loop',H:384,code:['CPU has registers; the device interface has its own registers','IN status: CPU puts the port address on the address bus, IOR active','interface answers on the data bus → CPU register A','ready bit = 0 → jump back and read status again','ready = 1 → IN data: device byte travels to register A','then A is stored into memory with a normal memory write'],steps:[
 S(0,[G('gc',6,0,250,96,'CPU'),rg('ra',16,12,'A = ?'),rg('pc',96,12,'PC'),rg('fl',176,12,'flags'),rg('p1',16,48,'IOR pin'),rg('p2',96,48,'MEMW pin'),
   ...BUSES(112),G('gm',6,216,200,92,'memory'),rg('m1',56,232,'buffer: empty',120),
   G('gi',270,216,244,92,'device interface'),rg('dr',280,232,'data: 41H',108),rg('sr',398,232,'status: 0',106,'bad'),rg('dv',398,312,'device (keyboard)',116,'fr'),A('w0','dv','sr',{v:1})],'parts'),
 S(1,[P('ab',{v:'address bus: port 01H (status)',t:'hi'}),P('p1',{v:'IOR = on',t:'hi'}),P('cb',{v:'control bus: IOR',t:'hi'})],'IN status'),
 S(2,[P('db',{v:'data bus: status = 0',t:'bad'}),P('ra',{v:'A = 0',t:'bad'})],'read'),
 S(3,[T_('t1',372,'ready = 0 → loop again. CPU does no other work','bad',12)],'busy wait'),
 S(1,[P('sr',{v:'status: 1',t:'ok'}),P('db',{v:'data bus: status = 1',t:'ok'}),P('ra',{v:'A = 1',t:'ok'}),P('t1',{s:'device filled its data register → ready = 1',t:'ok'})],'ready'),
 S(4,[P('ab',{v:'address bus: port 00H (data)'}),P('db',{v:'data bus: 41H',t:'hi'}),P('ra',{v:'A = 41H',t:'hi'}),P('dr',{t:'hi'})],'IN data'),
 S(5,[P('ab',{v:'address bus: buffer address in memory'}),P('p1',{v:'IOR pin',t:''}),P('p2',{v:'MEMW = on',t:'hi'}),P('cb',{v:'control bus: MEMW'}),P('m1',{v:'buffer: 41H',t:'ok'}),P('t1',{s:'every byte passes through the CPU: port → A → memory',t:'b'})],'store')]});

/* polling worked example */
{const bits=(k,x,y,str,hi)=>str.split('').map((b,i)=>B(k+i,x+i*19,y,b,{w:17,h:26,rx:3,fs:12,t:(7-i)===hi?'bad':''}));
const tm=(i)=>B('r'+i,30+i*118,262,'read → '+(i<3?'0':'1'),{w:96,h:28,rx:5,fs:11,t:i<3?'':'ok'});
DIO.push({title:'Polling worked example: bits, loop and timeline',H:370,code:['three device registers, each has its own address','step 1: write 01H to CONTROL → the input operation starts','loop: read STATUS, test bit 0 (READY)','here one poll takes 50 ns: reads at 0, 50, 100 ns see READY = 0','device sets READY at 130 ns; CPU notices only at the 150 ns read','delay = 150 − 130 = 20 ns; in general 0 ≤ delay < one poll time'],steps:[
 S(0,[L('h1',82,14,'STATUS C000H',{fs:12,t:'b'}),L('h2',258,14,'DATA C001H',{fs:12,t:'b'}),L('h3',434,14,'CONTROL C002H',{fs:12,t:'b'}),...bits('s',8,22,'00000000',0),...bits('d',184,22,'00000000',-1),...bits('c',360,22,'00000000',-1),L('h4',160,64,'bit 0 = READY',{fs:11,t:'m'})],'registers'),
 S(1,[P('c7',{v:'1',t:'hi'}),bx('f1',6,112,110,40,'CONTROL ← 01H','hi',11)],'start'),
 S(2,[bx('f2',146,112,100,40,'read STATUS','',11),bx('f3',276,112,90,40,'bit 0 = 1?','bad',11),bx('f4',396,112,118,40,'value ← DATA','',11),A('g1','f1','f2',{hz:1}),A('g2','f2','f3',{hz:1}),A('g3','f3','f4',{hz:1,c:'ok'}),A('g4','f3','f2',{arc:34,c:'bad'}),L('no',262,82,'no: read again',{fs:11,t:'bad'})],'loop'),
 S(3,[G('gt',6,196,508,122,'timeline'),L('t0',78,232,'0 ns',{fs:12,t:'b'}),L('t1',196,232,'50 ns',{fs:12,t:'b'}),L('t2',314,232,'100 ns',{fs:12,t:'b'}),tm(0),tm(1),tm(2)],'3 polls'),
 S(4,[L('t3',432,232,'150 ns',{fs:12,t:'b'}),tm(3),L('rd',373,214,'ready at 130 ns ▼',{fs:11,t:'bad'}),P('s7',{v:'1',t:'ok'}),...'01001011'.split('').map((b,i)=>P('d'+i,{v:b,t:'hi'}))],'ready'),
 S(5,[T_('z1',332,'data = 0100 1011 = 4BH, read at 150 ns','b',13),T_('z2',356,'detection delay 20 ns (always less than 50 ns here)','ok',13)],'delay')]})}

/* memory mapped */
DIO.push({title:'Memory-mapped I/O: a slice of memory space is I/O',H:360,code:['one address space of 64 KB (0000H–FFFFH)','the designer reserves one slice of it for devices','zoom in: each device register gets its own memory address','LDA 2000H reads memory; LDA E000H reads the keyboard','pins are identical; the address decoder picks the chip','cost: that slice can never be used as memory'],steps:[
 S(0,[L('s0',126,14,'address space',{fs:12,t:'b'}),bx('m1',70,24,112,300,'memory','ok'),L('a0',62,34,'0000H',{an:'end',fs:11}),L('a3',62,322,'FFFFH',{an:'end',fs:11})],'one space'),
 S(1,[P('m1',{h:130,v:'memory'}),bx('io',70,158,112,62,'I/O devices','hi'),bx('m2',70,224,112,100,'memory','ok'),L('a1',62,168,'E000H',{an:'end',fs:11}),L('a2',62,218,'EFFFH',{an:'end',fs:11})],'reserve'),
 S(2,[L('s1',420,14,'inside the slice',{fs:12,t:'b'}),bx('k',326,60,188,34,'E000H keyboard data','hi',11),bx('k2',326,98,188,34,'E001H keyboard status','',11),bx('dp',326,136,188,34,'E100H display data','',11),bx('tmr',326,174,188,34,'E200H timer','',11),bx('dk',326,212,188,34,'E300H disk control','',11),A('z1','io','k',{hz:1}),A('z2','io','dk',{hz:1})],'registers'),
 S(3,[bx('op',326,270,188,34,'LDA 2000H → memory','ok',11),P('m1',{t:'hi'})],'memory read'),
 S(3,[P('op',{v:'LDA E000H → keyboard',t:'bad'}),P('m1',{t:'ok'}),P('k',{t:'bad'})],'device read'),
 S(5,[T_('t1',352,'lose 4 KB; gain: every memory instruction works on devices','b',12)],'trade-off')]});

/* real chip map */
DIO.push({title:'A real chip: ARM Cortex-M memory map (32-bit)',H:370,code:['32 address lines → 4 GB of addresses, most of them unused','fixed regions: code, SRAM, peripherals, external memory, system','peripheral region starts at 40000000H','zoom: on an STM32L4, each GPIO port gets 1 KB of addresses','writing to such an address changes real pins of the chip'],steps:[
 S(0,[bx('sy',120,12,150,40,'system','bad'),bx('ed',120,54,150,62,'external device','fr'),bx('er',120,118,150,62,'external RAM','fr'),bx('pe',120,182,150,44,'peripherals'),bx('sr',120,228,150,44,'SRAM','ok'),bx('cd',120,274,150,44,'code (flash)','ok'),
   L('a7',112,22,'FFFFFFFFH',{an:'end',fs:11}),L('a5',112,58,'E0000000H',{an:'end',fs:11}),L('a4',112,122,'A0000000H',{an:'end',fs:11}),L('a3',112,186,'60000000H',{an:'end',fs:11}),L('a2',112,232,'40000000H',{an:'end',fs:11}),L('a1',112,278,'20000000H',{an:'end',fs:11}),L('a0',112,318,'00000000H',{an:'end',fs:11})],'regions'),
 S(2,[P('pe',{t:'hi'})],'peripherals'),
 S(3,[bx('gc',384,90,130,34,'GPIO C (1 KB)','',11),bx('gb',384,128,130,34,'GPIO B (1 KB)','',11),bx('ga',384,166,130,34,'GPIO A (1 KB)','hi',11),L('b0',376,196,'48000000H',{an:'end',fs:11}),L('b1',376,158,'48000400H',{an:'end',fs:11}),L('b2',376,120,'48000800H',{an:'end',fs:11})],'GPIO'),
 S(4,[bx('w',300,250,214,40,'store to 480000xxH → LED pin','bad',11),A('z2','ga','w',{v:1,c:'bad'}),T_('t1',356,'memory-mapped I/O: a normal store instruction drives hardware','b',12)],'pins change')]});

/* isolated */
DIO.push({title:'Isolated (port-mapped) I/O: two separate spaces',H:360,code:['memory space keeps all 64 KB','ports live in their own space of 256 addresses','the IO/M pin says which of the two the address means','LDA 0005H → memory; IN 05H → port 05H','OUT 06H sends register A to a device port'],steps:[
 S(0,[L('s0',96,14,'memory space 64 KB',{fs:12,t:'b'}),bx('mm',40,24,112,300,'memory','ok'),L('a0',32,34,'0000H',{an:'end',fs:10}),L('a1',32,322,'FFFFH',{an:'end',fs:10})],'memory'),
 S(1,[L('s1',420,14,'I/O space: 256 ports',{fs:12,t:'b'}),G('gp',326,24,188,190,'ports 00H–FFH'),bx('p0',336,36,168,30,'00H keyboard data','',11),bx('p1',336,70,168,30,'01H keyboard status','',11),bx('p5',336,104,168,30,'05H switches','',11),bx('p6',336,138,168,30,'06H LEDs','',11)],'ports'),
 S(2,[bx('cpu',186,100,96,44,'CPU','hi'),bx('pin',186,170,96,40,'IO/M pin','',11),A('w0','cpu','pin',{v:1})],'pin'),
 S(3,[P('pin',{v:'IO/M = 0',t:'ok'}),P('cpu',{v:'LDA 0005H'}),A('w1','cpu','mm',{hz:1,c:'ok'}),P('mm',{v:'byte 0005H',t:'ok'})],'memory read'),
 S(3,[P('pin',{v:'IO/M = 1',t:'bad'}),P('cpu',{v:'IN 05H'}),X('w1'),P('mm',{v:'memory',t:'ok'}),A('w2','cpu','p5',{hz:1,c:'bad'}),P('p5',{t:'bad'})],'port read'),
 S(4,[P('cpu',{v:'OUT 06H'}),X('w2'),P('p5',{t:''}),A('w3','cpu','p6',{hz:1,c:'bad'}),P('p6',{t:'bad',v:'06H LEDs ← A'}),T_('t1',352,'05H the port and 0005H the memory byte are different things','b',12)],'port write')]});

/* which bit makes the difference */
{const bit=(k,i,y,v,t)=>B(k+i,104+(15-i)*25,y,v,{w:23,h:28,rx:4,fs:13,t:t||''});
const word=(k,y,n)=>Array.from({length:16},(_,i)=>bit(k,15-i,y,String((n>>(15-i))&1)));
DIO.push({title:'The extra bit: where the second address space comes from',H:370,code:['the CPU sends 16 address bits: A15–A0 → 65536 combinations','isolated I/O adds one more signal, IO/M: it works like a 17th bit','same address bits 0005H: IO/M = 0 means memory, 1 means port','memory-mapped has no extra signal: a normal address bit must be spent','example: A15 = 0 → memory, A15 = 1 → devices','so memory-mapped pays in memory space, isolated pays one pin + IN/OUT'],steps:[
 S(0,[L('t',304,14,'A15 … A0',{fs:12,t:'m'}),...word('a',24,5),L('h',52,43,'0005H',{fs:13,t:'b'})],'16 bits'),
 S(1,[rg('io',8,70,'IO/M = 0',86,'ok'),L('pl',304,90,'one extra wire from the CPU, outside the 16 address bits',{fs:11,t:'m'})],'IO/M'),
 S(2,[bx('m',104,112,196,40,'memory byte 0005H','ok'),P('io',{v:'IO/M = 0',t:'ok'})],'memory'),
 S(2,[P('io',{v:'IO/M = 1',t:'bad'}),bx('q',308,112,196,40,'I/O port 05H','bad'),P('m',{t:'fr'}),T_('t1',176,'total places: 65536 memory + 256 input + 256 output ports','b',12)],'port'),
 S(3,[L('mm',304,210,'memory-mapped: no IO/M decision',{fs:12,t:'b'}),...word('b',220,0x0005),L('h2',52,239,'0005H',{fs:13,t:'b'}),bx('r1',104,256,196,34,'A15 = 0 → memory','ok'),P('b15',{t:'ok'})],'no extra wire'),
 S(4,[...Array.from({length:16},(_,i)=>P('b'+(15-i),{v:String((0x8005>>(15-i))&1)})),P('b15',{v:'1',t:'bad'}),P('h2',{s:'8005H'}),bx('r2',308,256,196,34,'A15 = 1 → device','bad'),P('r1',{v:'A15 = 0 → 32 KB memory'}),P('r2',{v:'A15 = 1 → 32 KB I/O'})],'A15 spent'),
 S(5,[T_('t2',322,'using only A15 is simple hardware but costs half the space','bad',12),T_('t3',346,'decoding more bits reserves a smaller I/O block','b',12)],'price')]})}

/* decoding */
{const bit=(k,i,y,v,t)=>B(k+i,54+(15-i)*27,y,v,{w:25,h:28,rx:4,fs:13,t:t||''});
const A0=0xE001;
DIO.push({title:'Address decoding: which bits pick the device, which the register',H:360,code:['a device has 4 registers → 2 bits (A1 A0) pick the register','the remaining bits must match this device → chip select','full decoding: A15–A2 all checked → each register has one address','partial decoding: A3 A2 ignored → cheaper hardware','then one register answers at 4 addresses (mirroring)','GATE asks this as: which address range enables the chip?'],steps:[
 S(0,[...Array.from({length:16},(_,i)=>bit('a',15-i,30,String((A0>>(15-i))&1))),...[15,12,11,8,7,4,3,0].map(i=>L('n'+i,66+(15-i)*27,22,String(i),{fs:9,t:'m'})),P('a1',{t:'hi'}),P('a0',{t:'hi'}),L('h',27,49,'E001H',{fs:11,t:'b'}),K('kr',54+14*27,54+16*27-2,70,'register 01',{up:true})],'register bits'),
 S(2,[...Array.from({length:14},(_,i)=>P('a'+(15-i),{t:'ok'})),K('kc',54,54+14*27-2,70,'chip select: A15–A2 = 11100000000000',{up:true}),bx('dec',150,110,220,36,'decoder says: this device','ok'),T_('t1',172,'registers: E000H, E001H, E002H, E003H','b',12)],'full decode'),
 S(3,[P('a3',{t:'fr',v:'x'}),P('a2',{t:'fr',v:'x'}),X('kc'),K('kc2',54,54+12*27-2,70,'chip select: only A15–A4',{up:true}),P('t1',{s:'A3 A2 = x (don’t care): any value selects the device',t:'b'})],'partial'),
 S(4,[...['E001H','E005H','E009H','E00DH'].map((v,i)=>bx('mr'+i,30+i*122,200,100,34,v,'hi')),T_('t2',262,'all four reach the SAME register 01','bad',12),T_('t3',286,'block used: E000H–E00FH (16 addresses for 4 registers)','b',12)],'mirrors'),
 S(5,[T_('t4',326,'ignored bits = k → every register appears 2^k times','b',13),T_('t5',350,'range = fix the checked bits, let all other bits run 0…1','m',12)],'rule')]})}

/* counting numericals */
{const xs=[6,196,350],ws=[186,150,164];const r=(p,y,v,t)=>v.map((q,i)=>B(p+i,xs[i],y,q,{w:ws[i],h:34,rx:5,fs:12,t:t||''}));
DIO.push({title:'GATE-style counting: how much space is left?',H:330,code:['example: 16 address lines, 8 devices, 4 registers each = 32 registers','memory-mapped, each register one address: memory loses those 32','if the designer reserves a whole 4 KB block, memory loses 4096','isolated: memory loses nothing; registers use ports','register bits = log₂(registers); the rest select the device','limit on devices = size of the space ÷ registers per device'],steps:[
 S(0,[r('h',6,['question','memory-mapped','isolated (8-bit port)'],'hd')],'example'),
 S(1,[r('a',44,['memory left, exact decode','65536 − 32 = 65504','65536'])],'exact'),
 S(2,[r('b',82,['memory left, 4 KB block','65536 − 4096 = 61440','65536'])],'block'),
 S(3,[r('c',120,['ports used of 256','none (no ports)','32'])],'ports'),
 S(4,[r('d',158,['bits for register','2','2']),r('e',196,['bits for device select','16 − 2 = 14','8 − 2 = 6'])],'bits'),
 S(5,[r('f',234,['max devices (4 regs each)','65536 ÷ 4 = 16384','256 ÷ 4 = 64']),T_('t1',296,'16384 would leave no memory at all: it is only the upper bound','m',12),T_('t2',320,'read the question: memory-mapped or I/O-mapped changes the answer','bad',12)],'limits')]})}

/* 4 compare */
{const xs=[6,160,344],ws=[150,180,170];const r=(p,y,v,t)=>v.map((s,i)=>B(p+i,xs[i],y,s,{w:ws[i],h:34,rx:5,fs:12,t:Array.isArray(t)?t[i]:t||''}));
 DIO.push({title:'Memory-mapped vs isolated: what exactly differs',H:250,code:['space: how many addresses each side gets','pins: how the hardware knows what is addressed','instructions: what software may use','protection'],steps:[
  S(0,[r('h',6,['point','memory-mapped','isolated'],'hd'),r('a',44,['memory space','64 KB minus devices','full 64 KB']),r('b',82,['I/O space','part of memory map','256 in + 256 out'])],'space'),
  S(1,[r('c',120,['deciding signal','address bits only','IO/M pin'])],'pins'),
  S(2,[r('d',158,['instructions','LDA, STA, ADD …','only IN, OUT'])],'instructions'),
  S(3,[r('e',196,['protection','via memory mapping','IN/OUT privileged'])],'protection')]})}

/* 5 interrupt on hardware */
DIO.push({title:'Interrupt: INTR pin, stack and PC step by step',H:340,code:['main program runs; PC points to the next instruction','device raises the INTR pin; CPU checks it after finishing the instruction','CPU answers INTA and disables further interrupts (IE = 0)','PC and flags are pushed on the stack; SP moves down','PC is loaded with the ISR address; the ISR runs','return: flags and PC popped back, IE = 1, program continues'],steps:[
 S(0,[G('gc',6,0,270,120,'CPU'),rg('pc',16,12,'PC = 2004H',94,'hi'),rg('sp',116,12,'SP = F000H',94),rg('fl',216,12,'flags',50),rg('ie',16,48,'IE = 1',70,'ok'),rg('p1',96,48,'INTR pin',80),rg('p2',186,48,'INTA pin',80),
   G('gm',300,0,214,320,'memory'),bx('pg',312,16,190,48,'2000H: program','fr'),bx('isr',312,90,190,48,'5000H: ISR','fr'),bx('stk',312,220,190,56,'stack (EFFDH…)','fr'),
   rg('dv',60,180,'device',100,'fr')],'running'),
 S(1,[A('i1','dv','p1',{v:1,c:'bad'}),P('p1',{v:'INTR = 1',t:'bad'}),P('dv',{t:'bad'})],'request'),
 S(2,[P('p2',{v:'INTA = on',t:'hi'}),P('ie',{v:'IE = 0',t:'bad'}),A('i2','p2','dv',{v:1,tx:30,ox:0})],'acknowledge'),
 S(3,[P('stk',{v:'PC 2004H + flags saved',t:'ok'}),P('sp',{v:'SP = EFFDH',t:'ok'}),A('i3','gc','stk',{hz:1,oy:30,c:'ok'})],'push'),
 S(4,[X('i1','i2','i3'),P('p1',{v:'INTR = 0',t:''}),P('p2',{v:'INTA pin',t:''}),P('dv',{t:'fr'}),P('pc',{v:'PC = 5000H',t:'bad'}),P('isr',{t:'hi'}),A('i4','pc','isr',{hz:1,c:'bad'})],'ISR'),
 S(5,[X('i4'),P('pc',{v:'PC = 2004H',t:'ok'}),P('sp',{v:'SP = F000H',t:''}),P('ie',{v:'IE = 1',t:'ok'}),P('stk',{v:'stack (empty again)',t:'fr'}),P('isr',{t:'fr'}),P('pg',{t:'ok'}),T_('t1',240,'textbook model; real 8085 pushes','m',12,140),T_('t4',258,'only PC, the ISR saves flags','m',12,140)],'return')]});

/* 6 vectored */
DIO.push({title:'Vectored interrupt: from vector number to ISR address',H:350,code:['several devices share the INTR pin','CPU answers with INTA','the winning device puts its vector number on the data bus','CPU computes: table base + vector × 2 (each entry is a 2-byte address)','that entry holds the ISR address, which goes into PC','non-vectored: fixed address, then software polls every device'],steps:[
 S(0,[G('gc',6,0,250,96,'CPU'),rg('p1',16,12,'INTR pin',80),rg('p2',106,12,'INTA pin',80),rg('pc',16,48,'PC',170),bx('db',6,126,246,24,'data bus','fr',11),
   rg('d1',16,190,'disk, vec 3',110,'fr'),rg('d2',136,190,'keyboard, vec 5',116,'fr'),G('gm',290,0,224,320,'memory'),
   bx('t0',302,16,200,30,'table base 0040H','hd',11)],'setup'),
 S(1,[P('d2',{t:'bad'}),P('p1',{v:'INTR = 1',t:'bad'}),P('p2',{v:'INTA = on',t:'hi'})],'INTA'),
 S(2,[P('db',{v:'data bus: vector = 5',t:'hi'}),A('w1','d2','db',{v:1})],'vector'),
 S(3,[bx('e3',302,60,200,30,'0046H: 6000H (disk)','',11),bx('e5',302,96,200,30,'004AH: 7000H (keyboard)','hi',11),T_('t1',250,'0040H + 5 × 2 = 004AH','b',13,140)],'lookup'),
 S(4,[P('pc',{v:'PC = 7000H',t:'ok'}),bx('i7',302,200,200,50,'7000H: keyboard ISR','ok'),A('w2','e5','i7',{v:1,c:'ok'})],'jump'),
 S(5,[T_('t2',280,'vector: no polling, ISR starts at once','ok',12,140),T_('t3',340,'fixed-address method is simpler hardware but slower','m',12)],'compare')]});

/* 5 daisy chain */
DIO.push({title:'Daisy chain: priority by position',H:200,code:['all devices share one INTR line','CPU sends INTA (acknowledge) to the first device in the chain','a device that did not request passes INTA on','the requesting device blocks INTA and puts its vector','the device nearest the CPU has the highest priority'],steps:[
 S(0,[c_('cpu',10,50,'CPU',70,'hi'),L('pn',66,30,'INTR / INTA pins',{fs:11,t:'m'}),c_('d1',130,50,'D1',80,''),c_('d2',260,50,'D2',80,''),c_('d3',390,50,'D3',80,'')],'chain'),
 S(1,[P('d2',{t:'bad',v:'D2 (INTR)'}),P('d3',{t:'bad',v:'D3 (INTR)'})],'D2, D3 request'),
 S(2,[A('i1','cpu','d1',{hz:1,c:'ok'}),T_('t1',130,'D1 did not request → passes on','m',12,170)],'INTA'),
 S(3,[A('i2','d1','d2',{hz:1,c:'ok'}),P('d2',{t:'ok',v:'D2 ✓'}),P('t1',{s:'D2 blocked INTA, sent its vector',t:'ok'})],'D2 wins'),
 S(4,[T_('t2',170,'D3 waits: farther means lower priority (non-uniform)','m',12)],'priority')]});

/* 8 DMA on hardware */
DIO.push({title:'DMA: HOLD, HLDA and who drives the buses',H:360,code:['CPU writes start address, count and direction into DMA registers (ports)','device asks the DMA controller: DREQ','controller asks the CPU for the buses: HOLD','CPU finishes the bus cycle, releases the buses and answers HLDA','DMA puts the address on the bus; data goes device → memory directly','count = 0 → HOLD dropped, one interrupt to the CPU'],steps:[
 S(0,[G('gc',6,0,200,96,'CPU'),rg('ra',16,12,'A, PC …',84),rg('cs',110,12,'bus: CPU',86,'ok'),rg('h1',16,48,'HOLD pin',84),rg('h2',110,48,'HLDA pin',86),
   G('gd',300,0,214,96,'DMA controller'),rg('ad',310,12,'addr = 3000H',96),rg('ct',410,12,'count = 4',96),rg('h3',310,48,'DREQ / DACK',196),
   ...BUSES(120),bx('mem',60,240,150,50,'memory 3000H…','fr'),bx('dev',330,240,150,50,'disk','fr')],'setup by CPU'),
 S(1,[P('h3',{v:'DREQ = 1',t:'bad'}),P('dev',{t:'bad'})],'DREQ'),
 S(2,[P('h1',{v:'HOLD = 1',t:'bad'}),A('w1','gd','gc',{hz:1,c:'bad'})],'HOLD'),
 S(3,[P('h2',{v:'HLDA = 1',t:'hi'}),P('cs',{v:'bus: free',t:'bad'}),X('w1'),A('w2','gc','gd',{hz:1}),T_('t1',318,'CPU pins to the buses are now tri-stated (disconnected)','m',12)],'HLDA'),
 S(4,[X('w2'),P('h3',{v:'DACK = 1',t:'ok'}),P('ab',{v:'address bus: 3000H (from DMA)',t:'hi'}),P('cb',{v:'control bus: IOR + MEMW (from DMA)',t:'hi'}),P('db',{v:'data bus: byte 1, disk → memory',t:'ok'}),A('w3','dev','mem',{hz:1,c:'ok'})],'transfer'),
 S(4,[P('ad',{v:'addr = 3003H'}),P('ct',{v:'count = 1'}),P('ab',{v:'address bus: 3003H (from DMA)'}),P('db',{v:'data bus: byte 4, disk → memory'})],'bytes 2 to 4'),
 S(5,[P('ct',{v:'count = 0',t:'ok'}),P('h1',{v:'HOLD = 0',t:''}),P('h2',{v:'HLDA = 0',t:''}),P('cs',{v:'bus: CPU',t:'ok'}),X('w3'),P('h3',{v:'DMA sends INT',t:'ok'}),P('ab',{v:'address bus (CPU again)',t:'fr'}),P('db',{v:'data bus',t:'fr'}),P('cb',{v:'control bus',t:'fr'}),P('t1',{s:'bytes never passed through register A',t:'ok'})],'done')]});

/* burst vs cycle stealing, worked example */
{const N=20,cw=23,X0=46;
const row=(k,y,fn)=>Array.from({length:N},(_,i)=>{const [v,t]=fn(i);return B(k+i,X0+i*cw,y,v,{w:cw-2,h:26,rx:3,fs:11,t})});
const nums=(k,y)=>[1,5,10,15,20].map(n=>L(k+n,X0+(n-1)*cw+10,y,String(n),{fs:10,t:'m'}));
DIO.push({title:'Burst vs cycle stealing: a 4-word workflow',H:390,code:['example: device needs 4 cycles to get one word ready; moving it on the bus takes 1 cycle','assume preparing and moving do not overlap','burst: collect all 4 words in the DMA buffer first, CPU runs meanwhile','then HOLD once: 4 bus cycles in a row, CPU waits','cycle stealing: as soon as 1 word is ready, HOLD, move it, release','both block 4 of 20 cycles = 20%; what differs is the longest wait'],steps:[
 S(0,[L('h1',8,16,'BURST mode',{an:'start',fs:13,t:'b'}),L('l1',40,46,'device',{an:'end',fs:10}),L('l2',40,76,'bus',{an:'end',fs:10}),...nums('n',26)],'setup'),
 S(2,[...row('bd',30,i=>i<16?['p','fr']:['','']),...row('bb',60,i=>i<16?['C','']:['',''])],'prepare 4 words'),
 S(3,[...[16,17,18,19].map(i=>P('bb'+i,{v:'D',t:'bad'})),...[16,17,18,19].map(i=>P('bd'+i,{v:'→',t:'hi'})),T_('t1',108,'one HOLD / HLDA, bus lost for 4 cycles together (17–20)','bad',11)],'burst'),
 S(4,[L('h2',8,154,'CYCLE STEALING',{an:'start',fs:13,t:'b'}),L('l3',40,184,'device',{an:'end',fs:10}),L('l4',40,214,'bus',{an:'end',fs:10}),...row('sd',168,i=>i%5<4?['p','fr']:['→','hi']),...row('sb',198,i=>i%5<4?['C','']:['D','bad']),T_('t2',246,'four HOLDs, each only 1 cycle (5, 10, 15, 20)','bad',11)],'stealing'),
 S(5,[bx('r1',20,270,230,56,'burst: 4 / 20 = 20%','hi',13),bx('r2',270,270,230,56,'stealing: 4 / 20 = 20%','hi',13)],'same share'),
 S(5,[P('r1',{v:'CPU waits 4 cycles at once'}),P('r2',{v:'CPU waits 1 cycle at a time'}),T_('t3',352,'formula here: moving ÷ (preparing + moving) = 1 ÷ (4 + 1)','b',12),T_('t4',374,'burst suits fast disks; stealing keeps the CPU responsive','m',12)],'difference')]})}

BVD.add("coa-io",[["Programmed I/O", 0, 3], ["Memory-mapped and isolated", 3, 10], ["Interrupts", 10, 13], ["DMA modes", 13, 15]],DIO);
})(BVD.h);
