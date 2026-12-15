/* demos for ga-quant */
(function({S,B,A,L,G,K,P,X,row,TT,VALID,tf}){
/* groups: [["Percent, ratio, profit",0,5],["Data interpretation",5,7],["Series",7,8],["Averages",8,9],["Probability",9,12],["Counting",12,15],["Geometry & graphs",15,17],["Day 5: numbers & base",17,20],["Day 5: mixture, speed, work",20,24],["Day 5: % points, DI",24,27],["Day 5: sets, probability, counting",27,30],["Day 5: series & clock",30,32]] */
/* GA Quant demos (gap fill for Day 1-2 notes) */
const DGQ=[];
const tw=(s,fs)=>Math.round([...String(s)].length*(fs||16)*0.62+22);
const bar=(k,x,base,h,v,o)=>B(k,x,base-h,v,Object.assign({w:70,h},o||{}));
const chip=(k,x,y,s,o)=>B(k,x,y,s,Object.assign({t:'chip',w:tw(s,15),h:32,fs:15},o||{}));
const opt=(k,x,y,s,o)=>B(k,x,y,s,Object.assign({w:tw(s,14),h:32,fs:14},o||{}));

/* 1 */DGQ.push({title:'+20% then −20% ≠ 0  (net −4%)',H:330,code:['price = 100','+20% of 100 = +20  →  120','−20% of 120 = −24  →  96','net = −4%   (formula: −x²/100 = −400/100)'],steps:[
 S(0,[bar('a',60,290,160,100,{a:'start'})]),
 S(1,[bar('b',220,290,192,120,{a:'after +20%',t:'ok'}),A('ab','a','b',{hz:1,c:'ok'}),L('l1',175,120,'+20',{t:'ok',fs:15})]),
 S(2,[bar('c',380,290,154,96,{a:'after −20%',t:'bad'}),A('bc','b','c',{hz:1,c:'bad'}),L('l2',335,120,'−24',{t:'bad',fs:15})]),
 S(3,[K('k',60,450,40,'100 → 96 : net −4%',{t:'y'})],'−4%')]});

/* 2 */DGQ.push({title:'Successive change: a + b + ab/100',H:330,code:['Discount 20%, then 10% more on the new price','100 → 80 → 72','net = −20 + (−10) + (−20)(−10)/100','    = −30 + 2 = −28%   (not −30%)'],steps:[
 S(0,[bar('a',60,290,180,100,{a:'MRP'})]),
 S(1,[bar('b',220,290,144,80,{a:'−20%',t:'hi'}),A('ab','a','b',{hz:1}),L('l1',175,100,'−20',{t:'bad',fs:15})]),
 S(1,[bar('c',380,290,130,72,{a:'−10% of 80',t:'bad'}),A('bc','b','c',{hz:1}),L('l2',335,150,'−8',{t:'bad',fs:15})]),
 S(3,[K('k',60,450,40,'net −28%, not −30%',{t:'y'})],'−28%')]});

/* 3 */DGQ.push({title:'Base badla, % badla: A is 25% more than B',H:320,code:['B = 100, A = 125','"A is ___% more than B"  → base B: 25/100 = 25%','"B is ___% less than A"  → base A: 25/125 = 20%'],steps:[
 S(0,[bar('b',120,280,160,100,{a:'B'}),bar('a',300,280,200,125,{a:'A',t:'hi'})]),
 S(1,[P('b',{t:'ok'}),K('k1',300,370,72,'+25',{t:'y'}),L('t1',250,40,'25 ÷ 100 (base B) = 25%',{t:'ok',fs:15})]),
 S(2,[P('b',{t:''}),P('a',{t:'ok'}),P('t1',{s:'25 ÷ 125 (base A) = 20%'})],'20%')]});

/* 4 */{const C=[150,270,390],c=(k,i,y,v,t)=>B(k,C[i],y,v,{w:80,h:40,t:t||''});
DGQ.push({title:'A:B = 2:3, B:C = 4:5  →  A:B:C',H:330,code:['B appears in both ratios: make B the same','LCM(3, 4) = 12','A:B = 2:3 ×4 → 8:12','B:C = 4:5 ×3 → 12:15','A:B:C = 8:12:15'],steps:[
 S(0,[B('hA',C[0],14,'A',{t:'hd',w:80,h:28}),B('hB',C[1],14,'B',{t:'hd',w:80,h:28}),B('hC',C[2],14,'C',{t:'hd',w:80,h:28}),c('a1',0,60,2),c('b1',1,60,3),c('b2',1,130,4),c('c2',2,130,5),L('r1',130,86,'A:B',{an:'end'}),L('r2',130,156,'B:C',{an:'end'})]),
 S(1,[P('b1',{t:'hi'}),P('b2',{t:'hi'}),L('lcm',310,120,'LCM 12',{t:'y',fs:15})]),
 S(2,[P('a1',{v:8,t:'ok'}),P('b1',{v:12,t:'ok'}),L('x1',50,86,'× 4',{t:'b'})]),
 S(3,[P('b2',{v:12,t:'ok'}),P('c2',{v:15,t:'ok'}),L('x2',50,156,'× 3',{t:'b'}),X('lcm')]),
 S(4,[c('f0',0,230,8,'hi'),c('f1',1,230,12,'hi'),c('f2',2,230,15,'hi'),L('r3',130,256,'A:B:C',{an:'end',t:'b'})],'8 : 12 : 15')]})}

/* 5 */{const T=(k,x,y,v,o)=>B(k,x,y,v,Object.assign({w:90,h:38,fs:15},o||{})),cx=[20,118,216,314,412],H0=['','shares','sell at','value','P/L'];
DGQ.push({title:'GATE 2026: Stock A and B, profit = ?',H:300,code:['Buy: A at Rs 50, B at Rs 80','Invest 100 in A → 100 / 50 = 2 shares','Invest 80 in B → 80 / 80 = 1 share','Sell: A 2 × 55 = 110 (+10),  B 1 × 70 = 70 (−10)','Total 180 → 180  →  profit 0'],steps:[
 S(0,[...H0.map((h,i)=>B('h'+i,cx[i],14,h,{t:'hd',w:i===4?72:90,h:28})),T('A',cx[0],56,'A @50'),T('B',cx[0],110,'B @80')]),
 S(1,[T('a1',cx[1],56,'2',{t:'hi'})]),
 S(2,[T('b1',cx[1],110,'1',{t:'hi'})]),
 S(3,[T('a2',cx[2],56,'55'),T('a3',cx[3],56,'110'),B('a4',cx[4],56,'+10',{w:72,h:38,t:'ok'}),T('b2',cx[2],110,'70'),T('b3',cx[3],110,'70'),B('b4',cx[4],110,'−10',{w:72,h:38,t:'bad'})]),
 S(4,[K('k',cx[3],484,170,'+10 − 10 = 0',{t:'y'}),L('tr',260,250,'trap: % jodna (+10% −12.5%) galat hai',{t:'bad'})],'0')]})}

/* 6 */{const base=280,sc=3.4,yr=[['2022',40],['2023',50],['2024',45]];
DGQ.push({title:'DI: % change, base = the OLD year',H:340,code:['Sales (crore): 2022 = 40, 2023 = 50, 2024 = 45','2023 → 2024: change = 45 − 50 = −5','% change = −5 / 50 × 100 = −10%  (base 2023)','trap: −5 / 45 = 11.1% (wrong base)'],steps:[
 S(0,yr.map(([y,v],i)=>bar('y'+i,80+i*140,base,v*sc,v,{a:y}))),
 S(1,[P('y1',{t:'hi'}),P('y2',{t:'hi'}),K('k',220,430,base-170-8,'−5',{t:'y'})]),
 S(2,[P('y1',{t:'ok',m:'ok'}),L('l1',260,40,'−5 ÷ 50 = −10%',{t:'ok',fs:16})],'−10%'),
 S(3,[L('l2',260,66,'−5 ÷ 45 = 11.1%  ✗',{t:'bad',fs:14})],'−10%')]})}

/* 7 */DGQ.push({title:'Pie chart: angle → share → amount',H:280,code:['Full circle = 360° = 100%','72° → 72 / 360 = 20%','Total = Rs 50,000  →  20% = Rs 10,000','shortcut: share% × 3.6 = angle'],steps:[
 S(0,[G('pie',80,70,360,48,'',{}),L('l0',260,58,'360° = 100% = Rs 50,000',{t:'b'})]),
 S(1,[B('s',80,70,'72°',{w:72,h:48,t:'hi'}),K('k',80,152,128,'72 / 360 = 1/5 = 20%',{t:'y',up:1})]),
 S(2,[L('l2',260,200,'20% of 50,000 = 10,000',{t:'ok',fs:17})],'10000'),
 S(3,[L('l3',260,240,'check: 20 × 3.6 = 72° ✓',{})],'10000')]});

/* 8 */{const v=[2,6,12,20,30],X0=i=>40+i*80;
DGQ.push({title:'Series: 2, 6, 12, 20, 30, ?',H:340,code:['1st differences: 4, 6, 8, 10','2nd differences: 2, 2, 2  (constant)','next 1st difference = 12  →  30 + 12 = 42','pattern: n(n + 1) → 6 · 7 = 42'],steps:[
 S(0,[...v.map((x,i)=>B('v'+i,X0(i),30,x,{w:56,h:40})),B('v5',X0(5),30,'?',{w:56,h:40,t:'gh'})]),
 S(0,[4,6,8,10].map((d,i)=>B('d'+i,X0(i)+40,110,d,{w:56,h:36,t:'fr'}))),
 S(1,[2,2,2].map((d,i)=>B('e'+i,X0(i)+80,184,d,{w:56,h:32,t:'hi'}))),
 S(2,[B('e3',X0(3)+80,184,2,{w:56,h:32,t:'hi'}),B('d4',X0(4)+40,110,12,{w:56,h:36,t:'ok'})]),
 S(2,[P('v5',{v:42,t:'ok',m:'ok'})],'42'),
 S(3,[...['1·2','2·3','3·4','4·5','5·6','6·7'].map((s,i)=>L('n'+i,X0(i)+28,280,s,{t:i===5?'ok':''})),L('nn',260,312,'n(n + 1)',{t:'b'})],'42')]})}

/* 9 */DGQ.push({title:'GATE 2025: average galat entry → n = ?',H:300,code:['Marks entered 24 instead of 42','sum increases by 42 − 24 = 18','average increases 30.8 → 31.4 = 0.6','each student\'s share of the 18 = 0.6','n = 18 / 0.6 = 30'],steps:[
 S(0,[chip('w',60,30,'24 ✗'),chip('r',220,30,'42 ✓'),A('wr','w','r',{hz:1,c:'y'})]),
 S(1,[L('s',380,52,'sum + 18',{t:'b',fs:16})]),
 S(2,[L('a',260,110,'avg 30.8 → 31.4  (+0.6)',{t:'b',fs:15})]),
 S(3,[...Array.from({length:30},(_,i)=>B('c'+i,35+i*15,140,'',{w:12,h:40,t:'hi'})),K('k',35,482,190,'18 split equally, 0.6 each',{t:'y',up:1})]),
 S(4,[L('n',260,270,'n = 18 / 0.6 = 30 students',{t:'ok',fs:17})],'30')]});

/* 10 */{const fr=(k,x,y,s,t)=>B(k,x,y,s,{w:58,h:40,t:t||''});
DGQ.push({title:'GATE 2025: three dice, "6" exactly once',H:330,code:['P(6) = 1/6, P(not 6) = 5/6','one fixed position: 1/6 · 5/6 · 5/6 = 25/216','the 6 can be on die 1, 2 or 3 → 3 cases','P = 3 × 25/216 = 75/216   (3C1 · p · q²)'],steps:[
 S(0,[B('h0',80,14,'die 1',{t:'hd',w:58,h:26}),B('h1',150,14,'die 2',{t:'hd',w:58,h:26}),B('h2',220,14,'die 3',{t:'hd',w:58,h:26})]),
 S(1,[fr('a0',80,52,'6','hi'),fr('a1',150,52,'¬6'),fr('a2',220,52,'¬6'),L('pa',300,77,'1/6 · 5/6 · 5/6 = 25/216',{an:'start',fs:14})]),
 S(2,[fr('b0',80,110,'¬6'),fr('b1',150,110,'6','hi'),fr('b2',220,110,'¬6'),L('pb',300,135,'25/216',{an:'start',fs:14})]),
 S(2,[fr('c0',80,168,'¬6'),fr('c1',150,168,'¬6'),fr('c2',220,168,'6','hi'),L('pc',300,193,'25/216',{an:'start',fs:14})]),
 S(3,[L('t',260,262,'3 × 25/216 = 75/216',{t:'ok',fs:18}),L('tr',260,296,'25/216 = sirf ek position (trap)',{t:'bad'})],'75/216')]})}

/* 11 */{const ok=(f,s)=>s%f===0,cx=j=>150+j*52,ry=i=>44+i*40;let run=0;const tot=[];for(let f=1;f<=6;f++){run+=[1,2,3,4,5,6].filter(s=>ok(f,s)).length;tot.push(run)}
DGQ.push({title:'GATE 2026: second roll a multiple of the first',H:330,code:['36 equally likely (first, second) pairs','first = 1 → 6 · 2 → 3 · 3 → 2 · 4, 5, 6 → 1 each','favourable = 6 + 3 + 2 + 1 + 1 + 1 = 14','P = 14 / 36 = 7/18'],steps:[
 S(0,[L('hx',306,18,'second roll',{t:'b'}),L('hy',60,ry(3)+4,'first',{t:'b'}),...[1,2,3,4,5,6].map(j=>L('cx'+j,cx(j-1)+22,36,String(j),{})),...[1,2,3,4,5,6].map(i=>L('ry'+i,128,ry(i-1)+22,String(i),{})),
  ...[1,2,3,4,5,6].flatMap(f=>[1,2,3,4,5,6].map(s=>B('g'+f+s,cx(s-1),ry(f-1),'',{w:44,h:32,t:'fr'})))]),
 ...[1,2,3,4,5,6].map(f=>S(f<4?1:1,[...[1,2,3,4,5,6].map(s=>P('g'+f+s,{t:ok(f,s)?'ok':'fr',v:ok(f,s)?'✓':''})),L('tt',464,ry(f-1)+22,'= '+tot[f-1],{t:'b',fs:15,an:'start'})],tot[f-1]+' / 36')),
 S(3,[],'14/36 = 7/18')]})}

/* 12 */{const D=['SCCC','CSCC','CCSC','CCCS'];
DGQ.push({title:'GATE 2026: 4 days, exactly 3 cloudy',H:320,code:['each day C or S, P = 1/2 each, independent','one particular order, e.g. S C C C: (1/2)^4 = 1/16','sunny day can be any of 4 → 4C3 = 4 orders','P = 4 × 1/16 = 1/4'],steps:[
 S(0,[0,1,2,3].map(j=>B('h'+j,120+j*60,14,'day '+(j+1),{t:'hd',w:52,h:26}))),
 ...D.map((d,i)=>S(i?2:1,[...[...d].map((c,j)=>B('d'+i+j,120+j*60,50+i*52,c,{w:52,h:40,t:c==='S'?'hi':'fr'})),L('p'+i,370,76+i*52,'1/16',{an:'start',fs:15})])),
 S(3,[L('t',260,300,'4 × 1/16 = 1/4',{t:'ok',fs:18})],'1/4')]})}

/* 13 */{const R=[[64,32],[32,16],[16,8],[8,4],[4,2],[2,1]];
DGQ.push({title:'GATE 2026: knockout, 64 players → games?',H:340,code:['every game eliminates exactly 1 player','winner apart, 63 players must be eliminated','→ 63 games  (n players → n − 1 games)','check round-wise: 32+16+8+4+2+1 = 63'],steps:[
 S(0,[chip('p',190,20,'64 players')]),
 S(1,[L('e',260,84,'1 game = 1 player out',{t:'b',fs:15})]),
 S(2,[L('r',260,112,'63 out → 63 games',{t:'ok',fs:17})],'63'),
 ...R.map(([a,b],i)=>S(3,[B('r'+i,30+i*80,150+(i%2)*0,`${a}→${b}`,{w:72,h:36,fs:14,t:'fr'}),B('g'+i,30+i*80,210,b,{w:72,h:36,t:'hi',n:i===0?'games':''})],i===5?'32+16+8+4+2+1 = 63':undefined)),
 S(3,[K('k',30,502,266,'total 63',{t:'y',up:1})],'63')]})}

/* 14 */DGQ.push({title:'32 players knockout (MSQ): rounds, games',H:300,code:['games = 32 − 1 = 31','rounds: 32 → 16 → 8 → 4 → 2 → 1  = 5 rounds','winner plays one game per round = 5 (not 6)','A ✓  B ✓  C ✓  D ✗'],steps:[
 S(0,[32,16,8,4,2,1].map((v,i)=>B('r'+i,20+i*82,40,v,{w:64,h:40,t:i===5?'ok':''}))),
 S(1,[1,2,3,4,5].map(i=>A('a'+i,'r'+(i-1),'r'+i,{hz:1,c:'y'})),'5 rounds'),
 S(0,[L('g',260,130,'games = 16 + 8 + 4 + 2 + 1 = 31',{t:'b',fs:15})]),
 S(2,[L('w',260,170,'winner: 1 game per round → 5 games',{t:'b',fs:15})]),
 S(3,[opt('o0',20,210,'A ✓',{t:'ok'}),opt('o1',140,210,'B ✓',{t:'ok'}),opt('o2',260,210,'C ✓',{t:'ok'}),opt('o3',380,210,'D ✗',{t:'bad'})],'A, B, C')]});

/* 15 */{const F='ABCD';
DGQ.push({title:'GATE 2025: 4 flavours, 3 scoops (repetition)',H:340,code:['order does not matter, a flavour can repeat','all 3 same: 4   (AAA, BBB, …)','2 same + 1 other: 4 × 3 = 12','all different: C(4, 3) = 4','total 20 = C(4 + 3 − 1, 3) = C(6, 3)'],steps:[
 S(0,[...[...F].map((f,i)=>chip('f'+i,150+i*60,16,f))]),
 S(1,[opt('c1',30,70,'A A A',{t:'fr'}),L('n1',150,92,'→ 4 ways',{an:'start',fs:15})]),
 S(2,[opt('c2',30,116,'A A B',{t:'fr'}),L('n2',150,138,'→ 4 × 3 = 12',{an:'start',fs:15})]),
 S(3,[opt('c3',30,162,'A B C',{t:'fr'}),L('n3',150,184,'→ C(4,3) = 4',{an:'start',fs:15}),L('s',420,138,'= 20',{t:'ok',fs:20})],'20'),
 S(4,[...'★★|★||'.split('').map((c,i)=>B('s'+i,90+i*56,230,c,{w:48,h:40,t:c==='|'?'hi':'fr'})),L('sb',260,300,'3 stars + 3 bars: choose star places = C(6,3) = 20',{t:'b',fs:13}),L('sx',260,324,'(this one = 2 A, 1 B)',{})],'C(6,3) = 20')]})}

/* 16 */DGQ.push({title:'GATE 2025: similar figures, area = (side ratio)²',H:330,code:['ST ∥ QR, gap ST–QR = half of P–QR distance','so P–ST = h/2: triangle PST ~ PQR, side ratio 1/2','area ratio = (1/2)² = 1/4  (true for ANY similar shape)','PST = 1 part, trapezium SQRT = 4 − 1 = 3 parts','PST : SQRT = 1 : 3'],steps:[
 S(0,[G('big',60,60,200,200,'side 2',{}),L('t',160,44,'any shape, side ×2',{t:'b'})]),
 S(2,[B('q0',60,60,'1',{w:100,h:100,t:'hi'}),B('q1',160,60,'',{w:100,h:100,t:'fr'}),B('q2',60,160,'',{w:100,h:100,t:'fr'}),B('q3',160,160,'',{w:100,h:100,t:'fr'}),L('a',390,110,'side ½ → area ¼',{t:'b',fs:15})]),
 S(3,[P('q1',{v:'2',t:'ok'}),P('q2',{v:'3',t:'ok'}),P('q3',{v:'4',t:'ok'}),L('b',390,150,'small = 1 part',{t:'y'}),L('c',390,180,'rest (trapezium) = 3 parts',{t:'ok'})]),
 S(4,[L('d',390,240,'PST : SQRT = 1 : 3',{t:'ok',fs:18})],'1/3')]});

/* 17 */{const Sv=[5,10,15,20,25,30],h=(k,s)=>Math.max(s-k,0),cx=[30,110,190,270],H0=['S','H₁₀','H₂₀','N = H₁₀−H₂₀'],ry=i=>52+i*40,base=300;
DGQ.push({title:'GATE 2026: N(S) = H₁₀(S) − H₂₀(S)',H:330,code:['H_K(S) = max(S − K, 0): 0 till K, then slope 1','S ≤ 10: 0 − 0 = 0','10..20: (S − 10) − 0 → rises 0 to 10','S ≥ 20: (S−10) − (S−20) = 10, flat','matches the graph → option A'],steps:[
 S(0,[...H0.map((t,i)=>B('h'+i,cx[i],12,t,{t:'hd',w:i===3?120:72,h:28,fs:i===3?13:15})),...Sv.map((s,i)=>B('s'+i,cx[0],ry(i),s,{w:72,h:32,fs:15}))]),
 S(0,Sv.map((s,i)=>B('a'+i,cx[1],ry(i),h(10,s),{w:72,h:32,fs:15,t:'fr'}))),
 S(0,Sv.map((s,i)=>B('b'+i,cx[2],ry(i),h(20,s),{w:72,h:32,fs:15,t:'fr'}))),
 S(1,Sv.slice(0,2).map((s,i)=>B('c'+i,cx[3],ry(i),0,{w:120,h:32,fs:15,t:'hi'}))),
 S(2,Sv.slice(2,4).map((s,j)=>B('c'+(j+2),cx[3],ry(j+2),h(10,s)-h(20,s),{w:120,h:32,fs:15,t:'hi'}))),
 S(3,Sv.slice(4).map((s,j)=>B('c'+(j+4),cx[3],ry(j+4),h(10,s)-h(20,s),{w:120,h:32,fs:15,t:'hi'}))),
 S(4,[...Sv.map((s,i)=>{const v=h(10,s)-h(20,s);return B('g'+i,398+i*18,base-Math.max(v*12,4),'',{w:16,h:Math.max(v*12,4),t:'ok'})}),L('gx',451,150,'graph of N',{fs:12,t:'b'})],'A) H₁₀ − H₂₀')]})}


/* ===== Day 5 revisit ===== */
const tbl=(p,xs,ws,y,v,t)=>v.map((x,i)=>B(p+i,xs[i],y,x,{w:ws[i],h:32,fs:14,t:Array.isArray(t)?(t[i]||''):(t||'')}));
/* 18 */{const xs=[30,120,200,270,340,410],ws=[80,70,60,60,60,70];DGQ.push({title:'GATE 2018: 20, 42, 76 se remainder 7 → 7987',H:300,code:['number = k · LCM + 7','prime factors likho','har prime ki highest power lo','LCM = 4·3·5·7·19 = 7980','7980 + 7 = 7987'],steps:[
 S(1,[tbl('h',xs,ws,14,['','2','3','5','7','19'],'hd')]),
 S(1,tbl('a',xs,ws,54,['20','2²','–','5','–','–'],['hi'])),S(1,tbl('b',xs,ws,94,['42','2','3','–','7','–'],['hi'])),S(1,tbl('c',xs,ws,134,['76','2²','–','–','–','19'],['hi'])),
 S(2,tbl('d',xs,ws,190,['LCM','2²','3','5','7','19'],['hd','ok','ok','ok','ok','ok'])),
 S(3,L('r',260,254,'4 · 3 · 5 · 7 · 19 = 7980',{t:'b',fs:16}),'7980'),S(4,L('q',260,284,'+ 7 = 7987',{t:'ok',fs:18}),'7987')]})}

/* 19 */{const sq=(k,x,y,v,t)=>B(k,x,y,v,{w:44,h:40,t});DGQ.push({title:'GATE 2017: y × 162 = perfect cube → y = 36',H:260,code:['162 = 2 · 3 · 3 · 3 · 3','cube: har prime 3-3 ke groups me','2 ko do aur chahiye: 2 · 2','3⁴ → 3⁶: do aur 3 chahiye','y = 4 · 9 = 36 → 18³ = 5832'],steps:[
 S(0,[sq('t0',60,30,2,'fr'),[0,1,2,3].map(i=>sq('h'+i,60+i*52+(i===3?30:0),110,3,'fr'))]),
 S(1,[G('g1',50,20,168,60,'',{}),G('g2',50,100,168,60,'',{}),G('g3',236,100,168,60,'',{}),P('h3',{x:246})]),
 S(2,[sq('t1',112,30,2,'hi'),sq('t2',164,30,2,'hi')],'× 4'),S(3,[sq('h4',298,110,3,'hi'),sq('h5',350,110,3,'hi')],'× 36'),
 S(4,L('r',260,215,'y = 2 · 2 · 3 · 3 = 36;  cube root = 2 · 3 · 3 = 18',{t:'ok',fs:16}),'36')]})}

/* 20 */{const c=(k,i,y,v,t)=>B(k,150+i*70,y,v,{w:60,h:38,t:t||''});DGQ.push({title:'GATE 2010: 137 + 276 = 435 → base 8',H:280,code:['7 + 6 = 13, par likha 5 → 13 − 5 = 8 = base','base 8 me 13 = 8 + 5 → 5, carry 1','ab 731 + 672: 1 + 2 = 3','3 + 7 = 10 = 8 + 2 → 2, carry 1','7 + 6 + 1 = 14 = 8 + 6 → 6, carry 1'],steps:[
 S(0,[L('a',260,30,'7 + 6 = 13₁₀ = 15₈ → base 8',{t:'b',fs:16})],'base 8'),
 S(2,[['7','3','1'].map((v,i)=>c('p'+i,i+1,60,v)),['6','7','2'].map((v,i)=>c('q'+i,i+1,110,v)),L('pl',130,135,'+',{t:'b',fs:18})]),
 S(2,c('r3',3,180,3,'ok'),'3'),S(3,[c('r2',2,180,2,'ok'),L('k1',250,52,'carry 1',{t:'b'})],'23'),S(4,[c('r1',1,180,6,'ok'),c('r0',0,180,1,'ok')],'1623'),
 S(4,L('z',260,256,'731₈ + 672₈ = 1623₈',{t:'ok',fs:17}),'1623')]})}

/* 21 */{const V=[10,9,8.1,7.29];DGQ.push({title:'GATE 2011: spirit 3 baar replace → 7.29 L',H:330,code:['10 L spirit; 1 L nikaalo, 1 L paani daalo','har baar 1/10 mixture gaya → spirit × 0.9','n baar: V(1 − x/V)ⁿ','10 · 0.9³ = 7.29'],steps:V.map((v,i)=>S(i===0?0:i===3?[2,3]:1,[B('s'+i,40+i*120,290-v*24,v,{w:80,h:Math.round(v*24),t:'fr',a:i?'step '+i:'start'}),v<10?B('w'+i,40+i*120,290-240,(10-v).toFixed(i===3?2:i===2?1:0),{w:80,h:Math.round((10-v)*24),t:'',fs:12}):null,i?L('m'+i,20+i*120,30,'× 0.9',{t:'b'}):L('k',300,20,'',{})],v+' L spirit'))})}

/* 22 */{const seg=(k,x,w,s,t)=>B(k,x,60,s,{w,h:44,fs:14,t});DGQ.push({title:'GATE 2013: average speed = total distance / total time',H:270,code:['half @60, quarter @30, quarter @10','distance 120 km maano','time: 60/60 = 1, 30/30 = 1, 30/10 = 3 h','120 / 5 = 24 km/h','trap: (60 + 30 + 10)/3 = 33.3 galat'],steps:[
 S([0,1],[seg('a',20,240,'60 km @60','fr'),seg('b',260,120,'30 @30','ok'),seg('c',380,120,'30 @10','bad'),K('k',20,500,46,'120 km',{})]),
 S(2,[B('ta',20,140,'1 h',{w:96,h:40,t:'fr'}),B('tb',116,140,'1 h',{w:96,h:40,t:'ok'}),B('tc',212,140,'3 h',{w:288,h:40,t:'bad'}),L('tl',260,206,'time: sabse slow part sabse zyada time leta hai',{t:'b'})],'5 h'),
 S(3,L('r',260,240,'120 / 5 = 24 km/h',{t:'ok',fs:18}),'24'),S(4,P('tl',{s:'speeds ka seedha average 33.3 ✗',t:'bad'}),'24')]})}

/* 23 */{const xs=[15,130,272,390],ws=[110,136,110,110];DGQ.push({title:'GATE 2010: wall kitne din me? → 15',H:270,code:['ek worker ka ek din ka kaam = 1/(workers × days)','skilled 1/100, semi 1/200, unskilled 1/300','team: 2/100 + 6/200 + 5/300','= 12/600 + 18/600 + 10/600 = 40/600 = 1/15'],steps:[
 S(0,[tbl('h',xs,ws,14,['type','workers·days','team','per 600'],'hd')]),
 S([1,2],tbl('a',xs,ws,56,['skilled','5 · 20 = 100','2/100','12'],['hi'])),S([1,2],tbl('b',xs,ws,98,['semi','8 · 25 = 200','6/200','18'],['hi'])),S([1,2],tbl('c',xs,ws,140,['unskilled','10 · 30 = 300','5/300','10'],['hi'])),
 S(3,L('r',260,214,'roz 40/600 = 1/15 → 15 din',{t:'ok',fs:18}),'15')]})}

/* 24 */{DGQ.push({title:'GATE 2011: trucks aur backlog → 6',H:290,code:['B + 4x = 7·4 = 28','B + 10x = 3·10 = 30','6x = 2 → x = 1/3, B = 80/3','5 din: 5N ≥ B + 5x = 85/3 = 28.33','N ≥ 5.67 → 6 trucks'],steps:[
 S(0,[B('a',40,40,'B',{w:320,h:40,t:'fr'}),B('a4',360,40,'4x',{w:16,h:40,t:'hi',fs:11}),L('la',510,64,'= 28',{an:'end',t:'b'})],'4 din, 7 trucks'),
 S(1,[B('b',40,100,'B',{w:320,h:40,t:'fr'}),B('b10',360,100,'10x',{w:40,h:40,t:'hi',fs:13}),L('lb',510,124,'= 30',{an:'end',t:'b'})],'10 din, 3 trucks'),
 S(2,L('x',260,174,'6 din ke naye orders = 2 → x = 1/3, B = 80/3',{t:'b',fs:15}),'x = 1/3'),
 S(3,[B('c',40,196,'B',{w:320,h:40,t:'fr'}),B('c5',360,196,'5x',{w:20,h:40,t:'hi',fs:11}),L('lc',510,220,'= 28.33',{an:'end',t:'b'})],'28.33'),
 S(4,L('r',260,270,'5 trucks = 25 ✗,  6 trucks = 30 ✓',{t:'ok',fs:17}),'6')]})}

/* 25 */{const st=(p,x,a)=>{let y=270;return a.map(([n,v,t],i)=>{const h=v*2.3;y-=h;return B(p+i,x,y,n+' '+v,{w:130,h:Math.round(h),fs:v<8?9:13,t})})};DGQ.push({title:'GATE 2024: 40% → 65%: 25 points, 62.5% increase',H:310,code:['renewable = Hydro + Solar + Wind','2007: 30 + 5 + 5 = 40','2023: 35 + 20 + 10 = 65','% increase = (65 − 40)/40 = 62.5%','25% (points) trap option hai'],steps:[
 S(1,[st('a',60,[['Hydro',30,'ok'],['Solar',5,'ok'],['Wind',5,'ok'],['Coal + Gas',60,'']]),L('la',125,294,'2007',{t:'b'})],'40%'),
 S(2,[st('b',320,[['Hydro',35,'ok'],['Solar',20,'ok'],['Wind',10,'ok'],['Coal + Gas',35,'']]),L('lb',385,294,'2023',{t:'b'})],'65%'),
 S(3,[L('r',258,150,'25/40',{t:'ok',fs:17}),L('r2',258,175,'62.5%',{t:'ok',fs:17})],'62.5%'),S(4,L('t',258,215,'25 pts ✗',{t:'bad'}),'62.5%')]})}

/* 26 */{const xs=[40,170,290,400],ws=[120,110,100,90];DGQ.push({title:'GATE 2014: ratio graph se actual % → 140%',H:290,code:['graph me M:F ratio hai, M nahi','2008: ratio 2.5, F = 1 maano → M = 2.5','2009: F double = 2, ratio 3 → M = 6','% = (6 − 2.5)/2.5 = 140%'],steps:[
 S(0,[[2.5,3,2,1,1.5].map((v,i)=>[B('p'+i,50+i*92,130-v*30,v,{w:50,h:26,fs:13,t:i<2?'hi':'fr',a:String(2008+i)}),i?A('l'+i,'p'+(i-1),'p'+i,{hz:1,c:'mu'}):null])]),
 S(1,[tbl('h',xs,ws,170,['year','ratio','F','M'],'hd'),tbl('a',xs,ws,206,['2008','2.5','1','2.5'],['','','','ok'])]),
 S(2,tbl('b',xs,ws,242,['2009','3','2','6'],['','','hi','ok'])),S(3,[],'140')]})}

/* 27 */{const xs=[20,120,220,330],ws=[90,90,100,170];DGQ.push({title:'GATE 2021: SP = (profit + cost)/(1 − tax)',H:260,code:['profit = SP − cost − tax·SP','SP(1 − tax) = profit + cost','year 2: (296 + 400)/0.87 = 800','year 3: (210 + 300)/0.85 = 600','800 : 600 = 4 : 3'],steps:[
 S(0,tbl('h',xs,ws,14,['year','profit','cost','SP'],'hd')),S(1,[tbl('a',xs,ws,58,['2','296','200·2 = 400','?'],['hi']),tbl('b',xs,ws,102,['3','210','300·1 = 300','?'],['hi'])]),
 S(2,P('a3',{v:'696/0.87 = 800',t:'ok'}),'800'),S(3,P('b3',{v:'510/0.85 = 600',t:'ok'}),'600'),S(4,L('r',260,190,'4 : 3',{t:'ok',fs:20}),'4 : 3')]})}

/* 28 */{const w=4.4;DGQ.push({title:'GATE 2015: exactly 1, 2, 3 → p + m + c = 27/20',H:290,code:['at least 1 = 75, at least 2 = 50, exactly 2 = 40','exactly 3 = 50 − 40 = 10','exactly 1 = 75 − 50 = 25','p + m + c = 1·25 + 2·40 + 3·10 = 135%','pmc = 1/10 sirf independent hone pe'],steps:[
 S(0,[B('z',40,40,'0 pass',{w:25*w,h:44,fs:14,t:'gh',a:'25'}),B('r',40+25*w,40,'at least 1: 75',{w:75*w,h:44,t:'fr'})]),
 S(1,[X('r'),B('a',40+25*w,40,'?',{w:25*w-4,h:44,t:''}),B('b',40+50*w,40,'exactly 2',{w:40*w-4,h:44,fs:14,t:'fr',a:'40'}),B('c',40+90*w,40,'3',{w:10*w,h:44,t:'hi',a:'10'})],'exactly 3 = 10'),
 S(2,P('a',{v:'exactly 1',fs:14,a:'25',t:'ok'}),'exactly 1 = 25'),
 S(3,[L('q',260,150,'har student apne pass subjects jitni baar gina jaata hai',{t:'b'}),L('s',260,190,'25 + 80 + 30 = 135% = 27/20',{t:'ok',fs:18})],'27/20'),
 S(4,L('t',260,232,'sum 1.35 → pmc ≤ 0.45³ = 0.091 < 0.1 → III ✗',{t:'bad',fs:14}),'Only I')]})}

/* 29 */DGQ.push({title:'GATE 2012: Bayes ko 1000 items se karo → 1/3',H:290,code:['1000 shock absorbers','X 60% → 600, Y 40% → 400','reliable: X 96% → 576, Y 72% → 288','P(Y | reliable) = 288/(576 + 288) = 1/3'],steps:[
 S(0,B('t',210,14,1000,{w:100,h:36,t:'hd'})),S(1,[B('x',100,90,'X: 600',{w:120,h:36,t:'fr'}),B('y',300,90,'Y: 400',{w:120,h:36,t:'fr'}),A('a1','t','x',{v:1,c:'mu'}),A('a2','t','y',{v:1,c:'mu'})]),
 S(2,[B('xr',30,166,'576 ✓',{w:100,h:36,t:'ok'}),B('xb',150,166,'24 ✗',{w:90,h:36,t:'gh'}),B('yr',280,166,'288 ✓',{w:100,h:36,t:'ok'}),B('yb',400,166,'112 ✗',{w:90,h:36,t:'gh'}),A('a3','x','xr',{v:1,c:'mu'}),A('a4','x','xb',{v:1,c:'mu'}),A('a5','y','yr',{v:1,c:'mu'}),A('a6','y','yb',{v:1,c:'mu'})]),
 S(3,[P('yr',{t:'hi'}),L('r',260,250,'288 / (576 + 288) = 288/864 = 1/3 ≈ 0.334',{t:'ok',fs:16})],'0.334')]});

/* 30 */{const gx=i=>120+i*70,gy=i=>40+i*60;DGQ.push({title:'GATE 2016: 2 × 4 grid me rectangles → 30',H:260,code:['rectangle = 2 horizontal + 2 vertical lines','horizontal lines 3 → C(3, 2) = 3','vertical lines 5 → C(5, 2) = 10','3 × 10 = 30'],steps:[
 S(0,[0,1].map(r=>[0,1,2,3].map(c=>B('g'+r+c,gx(c)+2,gy(r)+2,'',{w:66,h:56,t:''})))),
 S(0,[[1,2].map(c=>[0,1].map(r=>P('g'+r+c,{t:'hi'}))),L('c',260,190,'example: vertical lines 2, 4 aur horizontal 1, 3',{t:'b'})]),
 S(1,[[0,1].map(r=>[0,1,2,3].map(c=>P('g'+r+c,{t:''}))),[0,1,2].map(i=>L('h'+i,100,gy(i)+5,'h'+(i+1),{t:'ok'})),P('c',{s:'C(3, 2) = 3'})],'3'),
 S(2,[[0,1,2,3,4].map(i=>L('v'+i,gx(i),28,'v'+(i+1),{t:'ok'})),P('c',{s:'C(5, 2) = 10'})],'10'),S(3,P('c',{s:'3 × 10 = 30',t:'ok',fs:18}),'30')]})}

/* 31 */DGQ.push({title:'GATE 2013: telescoping sum → 8',H:250,code:['1/(√k + √(k+1)) = √(k+1) − √k','sab terms likho','beech wale cut jaate hain','√81 − √1 = 9 − 1 = 8'],steps:[
 S(0,[['√2 − √1','√3 − √2','√4 − √3','…','√81 − √80'].map((s,i)=>B('t'+i,10+i*102,40,s,{w:94,h:40,fs:14}))]),
 S(1,[['−√1','+√2','−√2','+√3','−√3','+√4','…','+√81'].map((s,i)=>B('u'+i,8+i*64,120,s,{w:58,h:36,fs:14,t:i===0||i===7?'hi':''}))]),
 S(2,[1,2,3,4,5,6].map(i=>P('u'+i,{t:'gh',m:i<5?'x':null}))),
 S(3,[P('u0',{t:'ok'}),P('u7',{t:'ok'}),L('r',260,215,'√81 − √1 = 8',{t:'ok',fs:18})],'8')]});

/* 32 */{const xs=[60,190,320],ws=[110,110,140];DGQ.push({title:'GATE 2014: ghadi ka angle |30H − 5.5M|',H:290,code:['hour hand: 30° per hour + 0.5° per minute','minute hand: 6° per minute','angle = |30·6 − 5.5M| = |180 − 5.5M|','60° ke sabse paas: 59° (6:22)'],steps:[
 S([0,1,2],tbl('h',xs,ws,14,['time','5.5 M','angle'],'hd')),
 ...[[22,121],[27,148.5],[38,209],[45,247.5]].map(([m,v],i)=>S(2,tbl('r'+i,xs,ws,58+i*44,['6:'+m,v+'°',Math.abs(180-v)+'°'],['hi']),Math.abs(180-v)+'°')),
 S(3,[P('r02',{t:'ok',m:'ok'}),L('r',260,264,'|59 − 60| = 1 sabse kam → 6:22',{t:'ok',fs:16})],'6:22')]})}

BVD.add("ga-quant",[["Percent, ratio, profit", 0, 5], ["Data interpretation", 5, 7], ["Series", 7, 8], ["Averages", 8, 9], ["Probability", 9, 12], ["Counting", 12, 15], ["Geometry & graphs", 15, 17], ["Day 5: numbers & base", 17, 20], ["Day 5: mixture, speed, work", 20, 24], ["Day 5: % points, DI", 24, 27], ["Day 5: sets, probability, counting", 27, 30], ["Day 5: series & clock", 30, 32]],DGQ);
})(BVD.h);
