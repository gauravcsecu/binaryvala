/* demos for ga-reason */
(function({S,B,A,L,G,K,P,X,row,TT,VALID,tf}){
/* groups: [["If-then & inference",0,3],["Syllogism (Venn)",3,6],["Coding, relations, counterexamples",6,10],["Puzzles",10,15],["Day 6: logic & data sufficiency",15,19],["Day 6: ordering, seating, directions",19,24],["Day 6: grids & networks",24,30]] */
/* GA Reasoning demos (gap fill for Day 2 notes) */
const DGR=[];
const tw=(s,fs)=>Math.round([...String(s)].length*(fs||16)*0.62+22);
const chip=(k,x,y,s,o)=>B(k,x,y,s,Object.assign({t:'chip',w:tw(s,15),h:32,fs:15},o||{}));
const opt=(k,x,y,s,o)=>B(k,x,y,s,Object.assign({w:tw(s,14),h:32,fs:14},o||{}));
const set=(k,x,y,w,h,n)=>B(k,x,y,'',{t:'gh',w,h,n});
const im=(a,b)=>!a||b;

/* 1 */{const t=TT(['R','D'],[['R→D',e=>im(e.R,e.D)],['¬D→¬R',e=>im(!e.D,!e.R)],['D→R',e=>im(e.D,e.R)],['¬R→¬D',e=>im(!e.R,!e.D)]],{min:56}),a=t.api;
DGR.push({title:'GATE 2026: "When it is raining, peacocks dance"',H:t.H+30,code:['given: Rain → Dance  (R → D)','C: ¬D → ¬R  (contrapositive)  → always true ✓','B: D → R  (converse)  → can fail ✗','D: ¬R → ¬D  (inverse)  → can fail ✗','A: "only when raining" = D → R  ✗'],steps:[...t.steps.slice(0,2).map(s=>({...s,l:0})),
 ...t.steps.slice(2).map(s=>({...s,l:0})),
 S(0,[P('h2',{t:'hd hi'}),a.rowp(1,{dm:1}),L('nb',260,a.bottom+16,'row R=T, D=F is impossible (given)',{fs:12})]),
 S(1,[P('h3',{t:'hd hi'}),[0,2,3].map(r=>P(a.k(3,r),{s:1,m:'ok'}))],'C'),
 S(2,[P('h4',{t:'hd hi'}),P(a.k(4,2),{s:1,m:'x',sh:1}),P('nb',{s:'dance without rain: B fails'})],'C'),
 S(3,[P('h5',{t:'hd hi'}),P(a.k(5,2),{s:1,m:'x',sh:1}),P('nb',{s:'same row: D (inverse) fails'})],'C) ¬Dance → ¬Rain')]})}

/* 2 */{const v=VALID('GATE 2026: teacher in room → students stand silently',['T','St','Si'],[['T→St∧Si',e=>im(e.T,e.St&&e.Si)]],['St→T',e=>im(e.St,e.T)],'T → (Standing ∧ Silent).  Is option C "Standing → T" necessarily true?');
v.code=['T → (Standing ∧ Silent)   (given)','option C: Standing → Teacher  (converse)','dim rows where the given is false','check C on the remaining rows','T=F, St=T: students stand, no teacher → C false → not necessarily true'];
v.steps=v.steps.map((s,i)=>({...s,l:[0,0,1,2,3,4][i]}));v.steps[v.steps.length-1].o='C is NOT necessarily true';
DGR.push(v)}

/* 3 */DGR.push({title:'GATE 2025: "Even if I had known …" (counterfactual)',H:320,code:['"Even if I had known that you were in the hospital,','  I would not have gone there to see you."','"had known" = imaginary past → in reality she did NOT know','A ✗   B ✓   C, D: no basis in the sentence ✗'],steps:[
 S(0,[opt('s1',20,30,'Even if I had known …',{t:'hi'}),opt('s2',270,30,'I would not have gone',{t:'fr'})]),
 S(2,[L('im',150,104,'imaginary (did not happen)',{t:'b',an:'start'}),A('rr','s1','r',{v:1,c:'y'}),opt('r',30,130,'reality: Ramya did NOT know',{t:'ok'})]),
 S(3,[opt('o0',20,200,'A) knew',{t:'bad',m:'x'}),opt('o1',150,200,'B) did not know',{t:'ok',m:'ok'}),opt('o2',20,250,'C) were close friends',{t:'bad',m:'x'}),opt('o3',260,250,'D) leg injury',{t:'bad',m:'x'})],'B')]});

/* 4 */DGR.push({title:'All pens are books · Some books are tables',H:330,code:['Draw the case with the LEAST overlap','pens inside books; tables touch books but miss pens','I. Some pens are tables → not in this case ✗','II. Some tables are books → in every case ✓','Answer: only II'],steps:[
 S(0,[set('bk',130,50,250,190,'books')]),
 S(1,[set('pn',150,90,100,120,'pens'),set('tb',320,120,170,130,'tables'),L('ov',350,200,'overlap',{t:'y',fs:12})]),
 S(2,[L('c1',260,280,'I. pens ∩ tables = empty here → does not follow ✗',{t:'bad'})]),
 S(3,[L('c2',260,304,'II. tables ∩ books always non-empty → follows ✓',{t:'ok'})]),
 S(4,[],'Only II')]});

/* 5 */DGR.push({title:'No cat is a dog · All dogs are animals',H:330,code:['dogs inside animals; cats never touch dogs','cats may still be inside animals (allowed)','I. Some animals are not cats → the dogs ✓','II. No animal is a cat → fails in this case ✗','Answer: only I'],steps:[
 S(0,[set('an',30,50,460,200,'animals'),set('dg',60,90,150,130,'dogs')]),
 S(1,[set('ct',300,90,160,130,'cats'),L('al',380,236,'allowed: no cat is a dog',{fs:12})]),
 S(2,[L('c1',260,282,'I. dogs are animals that are not cats ✓',{t:'ok'})]),
 S(3,[L('c2',260,306,'II. here cats ARE animals → ✗',{t:'bad'})]),
 S(4,[],'Only I')]});

/* 6 */DGR.push({title:'Chains: All A→B + All B→C, Some A→B + All B→C',H:330,code:['All A are B, All B are C  ⇒  All A are C','Some A are B, All B are C  ⇒  Some A are C','All A are B, Some B are C  ⇒  nothing certain about A, C'],steps:[
 S(0,[set('c',40,40,240,200,'C'),set('b',70,80,180,140,'B'),set('a',100,120,110,80,'A'),L('t1',160,316,'All A are C ✓',{t:'ok'})]),
 S(1,[X('a'),set('a2',200,110,110,80,'A'),L('t2',400,60,'A partly in B',{t:'b'}),P('t1',{s:'Some A are C ✓'}),L('sh',225,170,'here',{t:'y',fs:12})]),
 S(2,[X('a2','sh'),set('a4',85,110,80,80,'A'),P('c',{x:200,y:150,w:290,h:140}),P('t1',{x:260,s:'All A→B, Some B→C: A and C need not meet ✗',t:'bad'}),P('t2',{s:''})],'Some B→C: nothing certain')]});

/* 7 */{const W=['I','M','A','G','E'],X0=i=>130+i*60,row=(p,y,ws,t,n)=>ws.map((c,i)=>B(p+i,X0(i),y,c,{w:50,h:40,t:t||'',n:i===0?n:''}));
const up=(p,ws,t)=>ws.map((c,i)=>P(p+i,{v:c,t:t||''}));
DGR.push({title:'GATE 2025: IMAGE → FHBNJ, BEACH → ?',H:270,code:['Step 1: reverse the word','Step 2: shift every letter by +1','IMAGE → EGAMI → FHBNJ ✓   FIELD → DLEIF → EMFJG ✓','BEACH → HCAEB → IDBFC  (option B)'],steps:[
 S(0,[...row('w',30,W,'',''),L('n0',110,55,'word',{an:'end'})]),
 S(0,[...row('r',110,[...W].reverse(),'fr'),L('n1',110,135,'reverse',{an:'end'})]),
 S(1,[...row('s',190,'FHBNJ'.split(''),'ok'),L('n2',110,215,'+1',{an:'end'}),L('ck',260,256,'= given code FHBNJ ✓',{t:'ok'})]),
 S(2,[up('w','FIELD'.split('')),up('r','DLEIF'.split(''),'fr'),up('s','EMFJG'.split(''),'ok'),P('ck',{s:'= given code EMFJG ✓'})],'rule confirmed'),
 S(3,[up('w','BEACH'.split(''),'hi'),up('r','HCAEB'.split(''),'fr'),up('s','IDBFC'.split(''),'ok'),P('ck',{s:'BEACH → IDBFC'})],'IDBFC')]})}

/* 8 */DGR.push({title:'GATE 2025: P, Q, R, S, T family tree',H:380,code:['P is the brother of Q  (P male)','R is the mother of Q (so of P too)','S is the daughter of Q, T is the sister of S','(1) R grandmother of S ✓  (2) P uncle of S, T ✓','(3) R has only one son? Q gender unknown ✗  (4) Q one daughter ✗'],steps:[
 S(0,[chip('P',120,110,'P ♂'),chip('Q',330,110,'Q ?'),L('pq',245,130,'siblings',{fs:12})]),
 S(1,[chip('R',230,20,'R ♀'),A('rp','R','P',{v:1}),A('rq','R','Q',{v:1})]),
 S(2,[chip('S',280,200,'S ♀'),chip('T',400,200,'T ♀'),A('qs','Q','S',{v:1}),A('qt','Q','T',{v:1})]),
 S(3,[opt('s1',20,270,'(1) grandmother ✓',{t:'ok'}),opt('s2',220,270,'(2) uncle ✓',{t:'ok'})]),
 S(4,[opt('s3',20,320,'(3) only one son ✗',{t:'bad'}),opt('s4',220,320,'(4) one daughter ✗',{t:'bad'}),P('Q',{t:'hi'})],'A) (1) and (2)')]});

/* 9 */{const R=[['A) p1 + p2 not prime','2 + 3 = 5 prime','bad'],['B) p1·p2 not prime','p1 divides it → never prime','ok'],['C) p1 + p2 + 1 prime','2 + 3 + 1 = 6','bad'],['D) p1·p2 + 1 prime','2·7 + 1 = 15','bad']];
DGR.push({title:'GATE 2025: true for ALL primes p1, p2?',H:290,code:['"for all" claim: one counterexample kills it','test with 2 (the only even prime) first','A ✗  C ✗  D ✗  — B always true'],steps:[
 S(0,R.map((r,i)=>opt('o'+i,20,24+i*60,r[0],{w:220}))),
 ...R.map((r,i)=>S(r[2]==='ok'?2:1,[L('e'+i,256,46+i*60,r[1],{an:'start',fs:14,t:r[2]}),P('o'+i,{t:r[2],m:r[2]==='ok'?'ok':'x'})])),
 S(2,[],'B')]})}

/* 10 */{const pt=(k,x,y,s,t)=>B(k,x,y,s,{w:40,h:30,fs:14,t:t||'chip'});
DGR.push({title:'Direction: 6 N, right 8, right 6',H:310,code:['start O, walk 6 km North','turn right (clockwise) → East, 8 km','turn right → South, 6 km','net: 0 N-S, 8 km East → 8 km'],steps:[
 S(0,[pt('O',80,240,'O'),L('nn',40,30,'N ↑',{t:'b'})]),
 S(0,[pt('A',80,90,'A'),A('oa','O','A',{v:1}),L('l1',60,170,'6',{an:'end',t:'b'})]),
 S(1,[pt('Bp',400,90,'B'),A('ab','A','Bp',{hz:1}),L('l2',260,80,'8 (East)',{t:'b'})]),
 S(2,[pt('E',400,240,'E','hi'),A('be','Bp','E',{v:1}),L('l3',460,170,'6',{t:'b'})]),
 S(3,[A('oe','O','E',{hz:1,c:'ok',ds:1}),L('l4',260,232,'8 km',{t:'ok',fs:16})],'8')]})}

/* 11 */{const X0=i=>60+i*84,seat=(i,v,t)=>P('p'+i,{v,t:t||'ok'});
DGR.push({title:'Seating: A B C D E in a line',H:280,code:['A at the left end','C exactly in the middle','B immediately right of C','E somewhere right of D','left: seats 2 and 5 → D = 2, E = 5'],steps:[
 S(0,[0,1,2,3,4].map(i=>B('p'+i,X0(i),80,'',{w:64,h:44,a:String(i+1)}))),
 S(0,seat(0,'A')),
 S(1,seat(2,'C')),
 S(2,seat(3,'B')),
 S(4,[seat(1,'D','hi'),seat(4,'E','hi'),L('r',260,200,'E right of D → D at 2',{t:'b'})],'2')]})}

/* 12 */{const N=['A','B','C','D','E','F'],pos=i=>{const t=-Math.PI/2+i*Math.PI/3;return [Math.round(150+105*Math.cos(t)-22),Math.round(150+105*Math.sin(t)-17)]};
DGR.push({title:'Circle: 6 people → (n − 1)! = 120',H:320,code:['rotating everyone by one seat = SAME arrangement','so fix A; arrange the other 5 in a line','5 × 4 × 3 × 2 × 1 = 120','line: n! ,  circle: (n − 1)!'],steps:[
 S(0,N.map((c,i)=>{const [x,y]=pos(i);return B('s'+c,x,y,c,{w:44,h:34})})),
 S(0,N.map((c,i)=>{const [x,y]=pos((i+1)%6);return P('s'+c,{x,y})})),
 S(1,[...N.map((c,i)=>{const [x,y]=pos(i);return P('s'+c,{x,y,t:c==='A'?'hi':''})}),L('fx',150,150,'A fixed',{t:'y'})]),
 S(2,[...['B','C','D','E','F'].map((c,i)=>P('s'+c,{v:String(5-i),t:'fr'})),L('ch',400,110,'choices',{t:'b'}),L('ch2',400,140,'5·4·3·2·1',{t:'b',fs:15})]),
 S(3,[L('ans',400,190,'= 120',{t:'ok',fs:20})],'120')]})}

/* 13 */{const X0=[150,250,350],row=(p,y,v)=>v.map((t,i)=>B(p+i,X0[i],y,t?'truth':'liar',{w:84,h:36,fs:14,t:t?'T':'F'}));
DGR.push({title:'Truth-teller / liar: case analysis',H:310,code:['Amit: "Bina lies"   Bina: "Chetan lies"','Chetan: "Amit and Bina both lie"','Case 1: Bina truthful → Chetan liar → Amit liar: consistent ✓','Case 2: Bina liar → Chetan truthful → Amit liar → "Bina lies" false','         → Bina truthful: contradiction ✗'],steps:[
 S(0,[...['Amit','Bina','Chetan'].map((n,i)=>B('h'+i,X0[i],20,n,{t:'hd',w:84,h:28}))]),
 S(2,[...row('a',64,[0,1,0]),L('c1',140,86,'case 1',{an:'end'})]),
 S(2,[P('a1',{m:'ok'}),L('k1',300,124,'every statement checks out ✓',{t:'ok'})]),
 S(3,[...row('b',150,[0,0,1]),L('c2',140,172,'case 2',{an:'end'})]),
 S(4,[P('b1',{m:'x',sh:1}),L('k2',300,210,'Amit lies → Bina truthful ✗ contradiction',{t:'bad'})]),
 S(2,[L('ans',260,270,'Only Bina tells the truth',{t:'ok',fs:17})],'Sirf Bina')]})}

/* 14 */{const u=6,x0=40,sg=(k,x,c,s,t)=>B(k,x0+x*u,90,s,{w:c*u,h:50,t,fs:14,a:c+''});
DGR.push({title:'GATE 2026: maximum elective credits',H:270,code:['total ≤ 70 (and ≥ 60)','core exactly 15, project exactly 20','specialization ≥ 10 → keep it at its minimum','elective max = 70 − 15 − 20 − 10 = 25'],steps:[
 S(0,[G('tot',x0,90,70*u,50,'',{}),K('k',x0,x0+70*u,74,'max 70 credits',{t:'y'})]),
 S(1,[sg('c',0,15,'core','fr'),sg('p',15,20,'project','fr')]),
 S(2,sg('s',35,10,'spec','hi')),
 S(3,[sg('e',45,25,'elective','ok'),L('ans',260,200,'70 − 45 = 25',{t:'ok',fs:18})],'25')]})}

/* 15 */{const X0=i=>40+i*76,rd=(i,t,m)=>P('r'+i,{t,m});
DGR.push({title:'GATE 2026: Vesely\'s best throw — which round?',H:300,code:['(i) rounds 1, 2: no medal throw by Vesely','(ii) round 6: his throw was a foul','(iii) after round 4 he was 2nd and never improved later → not 5','(iv) round 4: Jakub\'s throw was best → if Vesely\'s best were in 4,','     Jakub would lead him after 4 rounds, contradicting (iii)','→ best throw in round 3'],steps:[
 S(0,[0,1,2,3,4,5].map(i=>B('r'+i,X0(i),90,'R'+(i+1),{w:64,h:48}))),
 S(0,[rd(0,'bad','x'),rd(1,'bad','x')]),
 S(1,[rd(5,'bad','x')]),
 S(2,[rd(4,'bad','x')]),
 S(3,[rd(3,'bad','x'),L('w',X0(3)+32,180,'Jakub > Vesely here',{fs:12,t:'bad'})]),
 S(5,[rd(2,'ok','ok'),L('ans',260,240,'Round 3 → option A (Third)',{t:'ok',fs:17})],'Third')]})}

/* ===== Day 6 revisit ===== */
const t6=(k,y,s,t,fs,x)=>L(k,x||260,y,s,{t:t||'b',fs:fs||14});
const cel=(k,x,y,v,w,t,o)=>B(k,x,y,v,Object.assign({w:w||60,h:32,fs:13,rx:7,t:t||''},o||{}));
/* 16 bacteria */DGR.push({title:'GATE 2021 Set 1: bacteria / pathogens',H:300,code:['dono microorganisms ke andar, aapas ka rishta pata nahi','case 1: alag-alag → "Some P are B" false','case 2: P ⊂ B → "No P is B" false','dono tootte hain → Neither'],steps:[
 S(0,[set('m1',20,50,230,170,'microorganisms'),set('m2',270,50,230,170,'microorganisms')]),
 S(1,[B('b1',36,100,'B',{w:90,h:80,rx:40,t:'hi'}),B('p1',142,100,'P',{w:90,h:80,rx:40,t:'ok'}),t6('c1',244,'I fail ✗','bad',14,135)],'case 1'),
 S(2,[B('b2',300,76,'',{w:170,h:126,rx:60,t:'hi',n:''}),L('bl',324,124,'B',{t:'b',fs:16}),B('p2',360,104,'P',{w:80,h:70,rx:35,t:'ok'}),t6('c2',244,'II fail ✗','bad',14,385)],'case 2'),
 S(3,t6('a',282,'D) Neither conclusion I nor II','ok',15),'D')]});
/* 17 DS poles */DGR.push({title:'GATE 2015 Set 2: 10 poles, kaunsa statement kaafi?',H:270,code:['Statement I akela: w/4 = 5','Statement II akela (I bhool jao!): 10w = 2w + 160','dono akele se unique answer → "Either alone"'],steps:[
 S(0,[cel('a0',30,40,'I: w/4 = 5',150,'hi'),cel('a1',210,40,'w = 20',110),cel('a2',350,40,'10w = 200',130,'ok',{m:'ok'}),A('x1','a0','a1',{hz:1}),A('x2','a1','a2',{hz:1})],'I kaafi'),
 S(1,[cel('b0',30,110,'10w = 2w + 160',150,'hi'),cel('b1',210,110,'8w = 160',110),cel('b2',350,110,'10w = 200',130,'ok',{m:'ok'}),A('y1','b0','b1',{hz:1}),A('y2','b1','b2',{hz:1})],'II bhi kaafi'),
 S(2,t6('t',200,'C) Either I or II alone is sufficient','ok',15),'C')]});
/* 18 DS steps */DGR.push({title:'GATE 2015 Set 1: seedhi ki steps',H:270,code:['floors 9 feet door','I: har step 3/4 foot UNCHI → 9 ÷ 3/4 = 12','II: har step 1 foot CHAUDI → height nahi batati','I alone sufficient'],steps:[
 S(0,[0,1,2,3,4,5].map(i=>B('s'+i,60+i*40,200-i*26,'',{w:40,h:26+i*26-0,rx:2,t:'fr'})),'6 steps dikhaye, asli 12'),S(1,[L('hl',390,120,'rise 3/4 ft',{t:'ok',fs:14}),L('h2',390,144,'9 ÷ 0.75 = 12 ✓',{t:'ok',fs:14})],'12'),S(2,[L('w',390,186,'width 1 ft: height?',{t:'bad',fs:14}),L('w2',390,208,'kaam ki nahi ✗',{t:'bad',fs:13})],'II ✗'),S(3,t6('a',256,'A) Statement I alone','ok'),'A')]});
/* 19 dengue */DGR.push({title:'GATE 2014: conclusion support ya contradict?',H:290,code:['conclusion: cases double → machhar control FAIL','A, B, C: badhne ki doosri wajah → conclusion kamzor','D: malaria bhi badha → machhar badhe → support','"does not contradict" = D'],steps:[
 S(0,[cel('c',110,20,'dengue ×2 → mosquito control failed',300,'hi')]),...['A) bahar ke desh se laute log','B) behtar reporting','C) naya behtar test'].map((s,i)=>S(1,[cel('o'+i,40,80+i*44,s,280,'bad',{m:'x'}),L('r'+i,420,101+i*44,'doosri wajah',{t:'bad',fs:13})],'contradict')),S([2,3],[cel('o3',40,212,'D) malaria bhi badha',280,'ok',{m:'ok'}),L('r3',420,233,'usi wajah ka saboot',{t:'ok',fs:13})],'D')]});
/* 20 buildings */{const x=i=>50+i*86,bx=(o)=>o.map((c,i)=>c?cel('b'+c,x(i),90,c,64,'hi'):null);DGR.push({title:'GATE 2017 Set 2: V W X Y Z ek row me',H:210,code:['V west of W: V < W','Z east of X, west of V: X < Z < V','W west of Y: W < Y','X < Z < V < W < Y'],steps:[S(0,[L('w',26,30,'West',{an:'start',fs:12}),L('e',494,30,'East',{an:'end',fs:12}),cel('bV',x(0),90,'V',64,'hi'),cel('bW',x(1),90,'W',64,'hi')],'V < W'),S(1,[P('bV',{x:x(2)}),P('bW',{x:x(3)}),cel('bX',x(0),90,'X',64,'hi'),cel('bZ',x(1),90,'Z',64,'hi')],'X < Z < V < W'),S(2,cel('bY',x(4),90,'Y',64,'hi'),'X Z V W Y'),S(3,[P('bV',{t:'ok',m:'ok'}),t6('t',176,'beech me V → option A','ok')],'A) V')]})}
/* 21 square table */{const ps=[[218,36],[384,116],[218,196],[52,116]];const q=(k,i,t)=>cel('p'+k,ps[i][0],ps[i][1],k,84,t||'hi');DGR.push({title:'GATE 2017 Set 1: square table, kaun opposite?',H:270,code:['sab centre ki taraf: right = anticlockwise agla','Rahul, Murali ke LEFT → Rahul ka right = Murali','Arul ka right = Srinivas','opposite = saamne wali seat'],steps:[
 S(0,[G('tb',190,80,140,104,'table',{}),q('Rahul',0)]),S(1,[q('Murali',3),A('a1','pRahul','pMurali',{st:1,c:'y',bd:24})],'Rahul → Murali'),S(2,[q('Arul',2),q('Srinivas',1),A('a2','pArul','pSrinivas',{st:1,c:'y',bd:24})],'Arul → Srinivas'),S(3,[P('pMurali',{t:'ok',m:'ok'}),P('pSrinivas',{t:'ok',m:'ok'}),t6('t',258,'Murali aur Srinivas aamne-saamne → C','ok')],'C')]})}
/* 22 directions */{DGR.push({title:'GATE 2015 Set 2: M aur P ki doori → 5.34 km',H:330,code:['O = (0, 0); north = upar, east = right','N: southeast 1 km = (0.707, −0.707)','M = N se 4 km north; P = O se 2 km south','√(0.707² + 5.293²) = 5.34 (28.5 = MP² trap)'],steps:[
 S(0,[B('O',150,210,'O',{w:30,h:30,rx:15,t:'hi'}),L('n',480,40,'N ↑',{t:'b'})],'O (0, 0)'),S(1,[B('N',182,242,'N',{w:30,h:30,rx:15,t:'hi'}),A('a1','O','N',{st:1,c:'y'}),L('l1',240,236,'1 km SE',{fs:12})],'N (0.707, −0.707)'),
 S(2,[B('M',182,60,'M',{w:30,h:30,rx:15,t:'ok'}),A('a2','N','M',{st:1,c:'y'}),L('l2',232,150,'4 km',{fs:12}),B('P_',150,292,'P',{w:30,h:30,rx:15,t:'ok'}),A('a3','O','P_',{st:1,c:'y'}),L('l3',118,270,'2 km',{fs:12})],'M (0.707, 3.293), P (0, −2)'),
 S(3,[A('a4','M','P_',{st:1,c:'bad',ds:1,bd:60}),t6('t',130,'Δx = 0.707, Δy = 5.293','b',14,390),t6('t2',160,'√28.51 = 5.34 km','ok',16,390)],'A) 5.34')]})}
/* 23 siblings */DGR.push({title:'GATE 2010: H, G, I, S ki umar',H:290,code:['G aur S ka fark 1 → padosi','(i) H + G > I + S','G = S ± 1 daal ke check','SGHI: ages 6, 5, 4, 2'],steps:[
 S(0,[['A','H S I G','S, G padosi nahi'],['B','S G H I',''],['C','I G S H',''],['D','I H S G','']].map((r,i)=>[cel('o'+i,40,30+i*48,r[0]+')  '+r[1],150)]),'oldest first'),S(0,[P('o0',{t:'bad',m:'x'}),L('m0',370,51,'S, G padosi nahi ✗',{t:'bad'})],'A ✗'),
 S(2,[P('o2',{t:'bad',m:'x'}),L('m2',370,147,'G = S+1 → H + 1 > I ✗ (I sabse bada)',{t:'bad',fs:12})],'C ✗'),S(2,[P('o3',{t:'bad',m:'x'}),L('m3',370,195,'S = G+1 → H > I + 1 ✗',{t:'bad',fs:12.5})],'D ✗'),S([1,3],[P('o1',{t:'ok',m:'ok'}),L('m1',370,99,'4 + 5 = 9 > 2 + 6 = 8 ✓',{t:'ok'}),t6('t',256,'gaps 1, 1, 2 (sab < 3) ✓','ok')],'B) SGHI')]});
/* 24 portfolios */{const R=[['P-Home','Q-Power','R-Defense','S-Telecom','T-Finance'],['R-Home','S-Power','P-Defense','Q-Telecom','T-Finance'],['P-Home','Q-Power','T-Defense','S-Telecom','U-Finance'],['Q-Home','U-Power','T-Defense','R-Telecom','P-Finance']];
 DGR.push({title:'GATE 2015 Set 3: portfolios, option kaato',H:270,code:['U nahi agar S ko mila','R: sirf Home ya Finance','S ko Power/Telecom → Q ko doosra','P ko mila → T ko bhi'],steps:[S(0,R.map((r,i)=>[L('l'+i,18,50+i*46,'ABCD'[i]+')',{t:'b',fs:14}),r.map((c,j)=>cel('c'+i+j,36+j*96,30+i*46,c,92,'fr',{fs:11.5}))])),S(0,[P('c23',{t:'bad'}),P('c24',{t:'bad',m:'x'})],'C ✗: S aur U dono'),S(1,[P('c02',{t:'bad',m:'x'}),P('c33',{t:'bad',m:'x'})],'A, D ✗: R galat jagah'),S([2,3],[R[1].map((_,j)=>P('c1'+j,{t:'ok'})),t6('t',244,'B: S-Power ↔ Q-Telecom ✓, P aur T dono ✓, U nahi ✓','ok',13)],'B')]})}
/* 25 2024 grid */{const g=['1','X','4','3','X','5','5','4','3','X','6','X','?','?','?','?'],x=i=>150+(i%4)*56,y=i=>20+Math.floor(i/4)*52,an=[2,4,3,2];const st=[S(0,g.map((v,i)=>B('c'+i,x(i),y(i),v,{w:50,h:46,rx:6,t:v==='X'?'fr':v==='?'?'gh':''})))];let sm=0;
 an.forEach((n,c)=>{const nb=[];for(let r=2;r<4;r++)for(let k=c-1;k<=c+1;k++)if(k>=0&&k<4&&!(r===3&&k===c))nb.push(r*4+k);sm+=n;st.push(S(1,[g.map((v,i)=>P('c'+i,{t:v==='X'?'fr':i>=12?(i<12+c?'ok':'gh'):'',m:null})),nb.map(i=>P('c'+i,g[i]==='X'?{t:'bad',m:'x'}:{t:'hi',m:null})),P('c'+(12+c),{v:n,t:'ok'})],`cell ${c+1} = ${n}, sum = ${sm}`))});
 st.push(S(2,[g.map((v,i)=>P('c'+i,{t:v==='X'?'fr':i>=12?'ok':'',m:null})),t6('t',254,'2 + 4 + 3 + 2 = 11','ok',16)],'A) 11'));DGR.push({title:'GATE 2024 Set 2: aakhri row bharo → 11',H:274,code:['number = bina-X wale neighbours (8 taraf)','last row ke har cell ke neighbours gino','sum = answer'],steps:st})}
/* 26 toll */{const p={1:[40,110],a:[150,36],b:[240,110],c:[330,36],f:[150,190],d:[330,150],e:[420,200],2:[470,90]},E=[['1','a',200],['1','b',300],['1','f',100],['a','c',100],['a','2',200],['c','2',100],['b','2',200],['b','d',0],['d','e',100],['f','b',0],['f','e',100],['e','2',200]];const id=e=>e[0]+e[1];
 const ed=E.map(([u,v,w])=>[A('e'+u+v,'n'+u,'n'+v,{st:1,c:'mu'}),B('w'+u+v,Math.round((p[u][0]+p[v][0])/2)-15,Math.round((p[u][1]+p[v][1])/2)-9,w,{w:30,h:18,rx:6,fs:11,t:'fr'})]);const tl={a:200,e:200,b:100,c:100,d:100,f:100};
 const rs=E.map(e=>[P('e'+id(e),{c:'mu'}),P('w'+id(e),{t:'fr'})]),rt=(pa,tot,s,ok,out)=>S(ok?2:1,[rs,pa.slice(1).map((v,i)=>[P('e'+pa[i]+v,{c:ok?'ok':'y'}),P('w'+pa[i]+v,{t:ok?'ok':'hi'})]),t6('t',262,s,ok?'ok':'b',13.5)],out);
 DGR.push({title:'GATE 2020: sabse sasta route → 1-f-b-2',H:280,code:['cost = edges + toll (a, e: 200; baaki 100)','har option jodo','minimum 500'],steps:[S(0,[ed,Object.keys(p).map(k=>B('n'+k,p[k][0]-17,p[k][1]-17,k,{w:34,h:34,rx:17,fs:15,a:tl[k]?'':''}))]),rt(['1','f','e','2'],700,'1-f-e-2: 400 + toll 300 = 700',0,'700'),rt(['1','a','c','2'],700,'1-a-c-2: 400 + toll 300 = 700',0,'700'),rt(['1','b','2'],600,'1-b-2: 500 + toll 100 = 600',0,'600'),rt(['1','f','b','2'],500,'1-f-b-2: 300 + toll 200 = 500 ✓',1,'D) 500')]})}
/* 27 bridges */{const p={Z2:[90,50],Z1:[90,180],Z3:[290,50],Z5:[290,190],Z4:[440,120]},E=[['Z1','Z2','P'],['Z1','Z3','Q'],['Z2','Z3','R'],['Z1','Z5','S'],['Z3','Z5','T'],['Z4','Z5','U'],['Z3','Z4','V']];const rs=E.map(e=>[P('e'+e[2],{c:'mu nm'}),P('w'+e[2],{t:'fr'})]),us=(a,c,t)=>[rs,[...a].map(k=>[P('e'+k,{c}),P('w'+k,{t})])];
 DGR.push({title:'GATE 2025 Set 2: 5 zones, minimum bridges → 4',H:270,code:['zones = nodes, river segments = edges','5 zones → kam se kam 4 bridges','sab zones judne chahiye','Q, R, T, V ✓'],steps:[S(0,[E.map(([u,v,k])=>[A('e'+k,'n'+u,'n'+v,{st:1,c:'mu nm'}),B('w'+k,Math.round((p[u][0]+p[v][0])/2)-13,Math.round((p[u][1]+p[v][1])/2)-10,k,{w:26,h:20,rx:6,fs:13,t:'fr'})]),Object.keys(p).map(k=>B('n'+k,p[k][0]-20,p[k][1]-20,k,{w:40,h:40,rx:20,fs:14}))]),
 S(1,[us('PQT','y nm','hi'),t6('t',256,'A) P, Q, T: sirf 3, Z4 akela ✗','bad')],'A ✗'),S(2,[us('PQST','y nm','hi'),P('nZ4',{t:'bad'}),P('t',{s:'B) P, Q, S, T: Z4 phir bhi akela ✗'})],'B ✗'),S(3,[us('QRTV','ok nm','ok'),P('nZ4',{t:''}),Object.keys(p).map(k=>P('n'+k,{t:'ok'})),P('t',{s:'C) Q, R, T, V: 4 bridges, sab jude ✓',t:'ok'})],'C')]})}
/* 28 round trip */{const p={},E=[];for(let r=0;r<4;r++)for(let c=0;c<4;c++){p[r+''+c]=[50+c*54,40+r*54];if(c<3)E.push([r+''+c,r+''+(c+1)]);if(r<3)E.push([r+''+c,(r+1)+''+c])}const cy_=['00','01','02','03','13','12','11','21','22','23','33','32','31','30','20','10','00'];const k=(a,b)=>E.some(e=>e[0]===a&&e[1]===b)?a+'_'+b:b+'_'+a;
 const q={P:[350,40],Q:[350,220],X:[300,130],Y:[380,130],Z:[460,130]},F=[['P','X'],['P','Y'],['P','Z'],['Q','X'],['Q','Y'],['Q','Z']];
 const st=[S(0,[E.map(([a,b])=>A('e'+a+'_'+b,'n'+a,'n'+b,{st:1,c:'mu nm'})),Object.keys(p).map(z=>B('n'+z,p[z][0]-9,p[z][1]-9,'',{w:18,h:18,rx:9,t:z==='00'?'hi':''})),F.map(([a,b])=>A('f'+a+b,'n'+a,'n'+b,{st:1,c:'mu nm'})),Object.keys(q).map(z=>B('n'+z,q[z][0]-14,q[z][1]-14,z,{w:28,h:28,rx:14,fs:13}))],'(i) 4 × 4 grid, (ii) 5 cities')];
 for(let i=4;i<=16;i+=4)st.push(S(1,cy_.slice(i-4,i).map((a,j)=>P('e'+k(a,cy_[i-4+j+1]),{c:'ok nm'})),i+' / 16 highways'));st.push(S(1,t6('t',252,'(i) possible ✓','ok',14,130),'(i) ✓'));
 st.push(S(2,[F.map(([a,b])=>P('f'+a+b,{c:'bad nm'})),nc6(['X','Y','Z'],'hi'),nc6(['P','Q'],'bad'),t6('t2',252,'(ii) P, Q pe 3 raaste ✗','bad',14,385)],'X, Y, Z ko 2-2 chahiye'));st.push(S(3,[],'A) (i) but not (ii)'));
 DGR.push({title:'GATE 2026 Set 2: har shehar ek baar, wapas start',H:272,code:['round trip: har shehar ke exactly 2 highways','(i) snake banao: 16 highways','(ii) X, Y, Z ke paas sirf P, Q → P, Q ko 3-3 chahiye','option A'],steps:st})}
function nc6(a,t){return a.map(k=>P('n'+k,{t}))}
/* 29 shading */{const O=[['#.##','.#.#','..#.','##..'],['#.##','.#..','..##','##..'],['#.##','.##.','..#.','##..'],['#.##','.#..','..#.','##.#']],need=[3,1,2,2];const gx=i=>54+i*118;DGR.push({title:'GATE 2026 Set 2: row / column counts se shading',H:210,code:['rows chahiye: 3, 1, 2, 2','har option ki row ginti','phir column check: 2, 2, 2, 2','(ii) sahi'],steps:[
 S(0,[need.map((n,r)=>L('n'+r,30,54+r*28,n,{t:'b',fs:15})),O.map((o,i)=>[L('t'+i,gx(i)+50,24,['(i)','(ii)','(iii)','(iv)'][i],{t:'b'}),o.map((r,y)=>[...r].map((c,x)=>B('c'+i+y+x,gx(i)+x*25,36+y*28,'',{w:24,h:26,rx:3,t:c==='#'?'hi':''})))])]),
 ...[0,2,3].map(i=>{const bad=O[i].map((r,y)=>[...r].filter(c=>c==='#').length!==need[y]);return S(1,[O[i].map((r,y)=>bad[y]?[...r].map((c,x)=>P('c'+i+y+x,{t:'bad'})):null),L('r'+i,gx(i)+50,170,O[i].map(r=>[...r].filter(c=>c==='#').length).join(' ')+' ✗',{t:'bad'})],['(i)','(ii)','(iii)','(iv)'][i]+' ✗')}),
 S(2,[O[1].map((r,y)=>[...r].map((c,x)=>c==='#'?P('c1'+y+x,{t:'ok'}):null)),L('r1',gx(1)+50,170,'3 1 2 2 ✓',{t:'ok'}),t6('f',198,'columns bhi 2 2 2 2 ✓','ok')],'B) (ii)')]})}
/* 30 boxes */{const bx=(i,lb)=>[B('b'+i,50+i*150,70,'?',{w:120,h:70,fs:15,n:lb})];DGR.push({title:'GATE 2017 Set 2: galat labels wale 3 boxes',H:260,code:['sab labels galat','"Apples & Oranges" box me sirf EK type','ek fruit nikaalo: maano apple','baaki do boxes khud tay'],steps:[S(0,[bx(0,'Apples'),bx(1,'Apples & Oranges'),bx(2,'Oranges')],'labels galat'),S(1,P('b1',{t:'hi'}),'isko kholo'),S(2,[P('b1',{v:'apples',t:'ok'})],'apple nikla → sab apples'),S(3,[P('b2',{v:'dono',t:'ok'}),L('r2',410,170,'oranges nahi, apples gaye',{fs:11})],'Oranges label → dono'),S(3,[P('b0',{v:'oranges',t:'ok'}),L('r0',110,170,'bacha: oranges',{fs:12}),t6('t',220,"B) 'Apples and Oranges' wala box kholo",'ok')],'B')]})}

BVD.add("ga-reason",[["If-then & inference", 0, 3], ["Syllogism (Venn)", 3, 6], ["Coding, relations, counterexamples", 6, 10], ["Puzzles", 10, 15], ["Day 6: logic & data sufficiency", 15, 19], ["Day 6: ordering, seating, directions", 19, 24], ["Day 6: grids & networks", 24, 30]],DGR);
})(BVD.h);
