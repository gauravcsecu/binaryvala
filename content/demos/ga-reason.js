/* demos for ga-reason */
(function({S,B,A,L,G,K,P,X,row,TT,VALID,tf}){
/* groups: [["If-then & inference",0,3],["Syllogism (Venn)",3,6],["Coding, relations, counterexamples",6,10],["Puzzles",10,15]] */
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

BVD.add("ga-reason",[["If-then & inference", 0, 3], ["Syllogism (Venn)", 3, 6], ["Coding, relations, counterexamples", 6, 10], ["Puzzles", 10, 15]],DGR);
})(BVD.h);
