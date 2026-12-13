/* demos for ga-quant */
(function({S,B,A,L,G,K,P,X,row,TT,VALID,tf}){
/* groups: [["Percent, ratio, profit",0,5],["Data interpretation",5,7],["Series",7,8],["Averages",8,9],["Probability",9,12],["Counting",12,15],["Geometry & graphs",15,17]] */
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

BVD.add("ga-quant",[["Percent, ratio, profit", 0, 5], ["Data interpretation", 5, 7], ["Series", 7, 8], ["Averages", 8, 9], ["Probability", 9, 12], ["Counting", 12, 15], ["Geometry & graphs", 15, 17]],DGQ);
})(BVD.h);
