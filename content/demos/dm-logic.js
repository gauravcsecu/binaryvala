/* demos for dm-logic */
(function({S,B,A,L,G,K,P,X,row,TT,VALID,tf}){
/* Day 1 · Propositional logic demos */
const DL=[];
const im=(a,b)=>!a||b,eq=(a,b)=>a===b,xo=(a,b)=>a!==b;
function TTD(title,vars,cols,code,after,o){const t=TT(vars,cols,o),a=t.api;return {title,code,H:t.H,steps:[...t.steps,...(after?after(a):[])]}}
const hd=(c,t)=>P('h'+c,{t:'hd '+t});

/* 1 */DL.push(TTD('p → q',['p','q'],[['p→q',e=>im(e.p,e.q)]],['p → q'],a=>[
 S(0,[a.rowp(1,{s:1}),a.R_.filter(r=>r!==1).map(r=>a.rowp(r,{dm:1}))]),
 S(0,[P(a.k(2,1),{m:'x',sh:1})])]));

/* 2 */DL.push(TTD('¬  ∧  ∨  →  ↔  ⊕',['p','q'],[['¬p',e=>!e.p],['p∧q',e=>e.p&&e.q],['p∨q',e=>e.p||e.q],['p→q',e=>im(e.p,e.q)],['p↔q',e=>eq(e.p,e.q)],['p⊕q',e=>xo(e.p,e.q)]],['¬p   p∧q   p∨q   p→q   p↔q   p⊕q'],a=>[
 S(0,[hd(6,'hi'),hd(7,'hi'),a.col(6,{s:1}),a.col(7,{s:1})])],{min:52}));

/* 3 */DL.push(TTD('tautology · contradiction · contingency',['p'],[['p∨¬p',e=>e.p||!e.p],['p∧¬p',e=>e.p&&!e.p],['p→¬p',e=>im(e.p,!e.p)]],['p ∨ ¬p','p ∧ ¬p','p → ¬p'],a=>[
 S(0,[hd(1,'hi'),a.col(1,{s:1}),L('t1',a.xs[1]+a.cw[1]/2,a.bottom+16,'tautology',{t:'ok'})]),
 S(1,[hd(1,''),a.col(1,{s:null}),hd(2,'hi'),a.col(2,{s:1}),L('t2',a.xs[2]+a.cw[2]/2,a.bottom+36,'contradiction',{t:'bad'})]),
 S(2,[hd(2,''),a.col(2,{s:null}),hd(3,'hi'),a.col(3,{s:1}),L('t3',a.xs[3]+a.cw[3]/2,a.bottom+16,'contingency',{t:'b'})])],{min:70,pad:56,line:j=>j}));

/* 4 */DL.push(TTD('contrapositive · converse · inverse',['p','q'],[['p→q',e=>im(e.p,e.q)],['¬q→¬p',e=>im(!e.q,!e.p)],['q→p',e=>im(e.q,e.p)],['¬p→¬q',e=>im(!e.p,!e.q)]],['p → q  ≡  ¬q → ¬p','q → p  ≡  ¬p → ¬q','p → q  ≢  q → p'],a=>[
 S(0,[hd(2,'hi'),hd(3,'hi'),a.col(2,{s:1}),a.col(3,{s:1}),K('e1',a.xs[2]+20,a.xs[3]+a.cw[3]-20,a.bottom+4,'≡',{up:1,t:'y'})]),
 S(1,[hd(2,''),hd(3,''),a.col(2,{s:null}),a.col(3,{s:null}),X('e1'),hd(4,'hi'),hd(5,'hi'),a.col(4,{s:1}),a.col(5,{s:1}),K('e2',a.xs[4]+20,a.xs[5]+a.cw[5]-20,a.bottom+4,'≡',{up:1,t:'y'})]),
 S(2,[hd(4,''),hd(5,''),a.col(4,{s:null}),a.col(5,{s:null}),X('e2'),hd(2,'hi'),hd(4,'hi'),a.R_.map(r=>a.val(2,r)!==a.val(4,r)?[P(a.k(2,r),{s:1,m:'x',sh:1}),P(a.k(4,r),{s:1,m:'x',sh:1})]:[P(a.k(2,r),{dm:1}),P(a.k(4,r),{dm:1})])])],{min:64,pad:40}));

/* 5 */DL.push(TTD('¬(p→q) ≡ p∧¬q',['p','q'],[['p→q',e=>im(e.p,e.q)],['¬(p→q)',e=>!im(e.p,e.q)],['p∧¬q',e=>e.p&&!e.q]],['¬(p → q)  ≡  p ∧ ¬q'],a=>[
 S(0,[hd(3,'hi'),hd(4,'hi'),a.col(3,{s:1}),a.col(4,{s:1}),K('e',a.xs[3]+20,a.xs[4]+a.cw[4]-20,a.bottom+4,'≡',{up:1,t:'y'})])],{min:64,pad:40}));

/* 6 */DL.push(TTD('De Morgan',['p','q'],[['¬(p∧q)',e=>!(e.p&&e.q)],['¬p∨¬q',e=>!e.p||!e.q],['¬(p∨q)',e=>!(e.p||e.q)],['¬p∧¬q',e=>!e.p&&!e.q]],['¬(p ∧ q)  ≡  ¬p ∨ ¬q','¬(p ∨ q)  ≡  ¬p ∧ ¬q'],a=>[
 S(0,[hd(2,'hi'),hd(3,'hi'),a.col(2,{s:1}),a.col(3,{s:1}),K('e1',a.xs[2]+20,a.xs[3]+a.cw[3]-20,a.bottom+4,'≡',{up:1,t:'y'})]),
 S(1,[hd(2,''),hd(3,''),a.col(2,{s:null}),a.col(3,{s:null}),X('e1'),hd(4,'hi'),hd(5,'hi'),a.col(4,{s:1}),a.col(5,{s:1}),K('e2',a.xs[4]+20,a.xs[5]+a.cw[5]-20,a.bottom+4,'≡',{up:1,t:'y'})])],{min:64,pad:40,line:j=>j<2?0:1}));

/* 7 */DL.push(TTD('→ associative nahi',['p','q','r'],[['(p→q)→r',e=>im(im(e.p,e.q),e.r)],['p→(q→r)',e=>im(e.p,im(e.q,e.r))]],['(p → q) → r','p → (q → r)'],a=>[
 S(0,[hd(3,'hi'),hd(4,'hi'),a.R_.map(r=>a.val(3,r)!==a.val(4,r)?[P(a.k(3,r),{s:1,m:'x',sh:1}),P(a.k(4,r),{s:1,m:'x',sh:1})]:a.rowp(r,{dm:1}))])],{line:j=>j}));

/* 8 */DL.push(TTD('⊕ associative hai',['p','q','r'],[['(p⊕q)⊕r',e=>xo(xo(e.p,e.q),e.r)],['p⊕(q⊕r)',e=>xo(e.p,xo(e.q,e.r))]],['(p ⊕ q) ⊕ r','p ⊕ (q ⊕ r)'],a=>[
 S(0,[hd(3,'hi'),hd(4,'hi'),a.col(3,{s:1}),a.col(4,{s:1}),K('e',a.xs[3]+20,a.xs[4]+a.cw[4]-20,a.bottom+4,'≡',{up:1,t:'y'})])],{line:j=>j,pad:40}));

/* 9 */{const st=[],c1=(f,r)=>((f>>(1-r))&1)===1,c2=(f,r)=>((f>>(3-r))&1)===1;
st.push(S(0,[L('n1',20,34,'n = 1',{an:'start',t:'b'}),B('h1p',90,14,'p',{t:'hd',w:36,h:28}),[0,1].map(r=>B('p1_'+r,90,48+r*34,tf(!r),{w:36,h:30,t:!r?'T':'F'}))]));
for(let f=0;f<4;f++)st.push(S(0,[B('f1h'+f,150+f*46,14,'',{t:'hd',w:38,h:28}),[0,1].map(r=>B(`f1_${f}_${r}`,150+f*46,48+r*34,tf(c1(f,r)),{w:38,h:30,t:c1(f,r)?'T':'F'}))],String(f+1)));
st.push(S(1,[L('n2',20,156,'n = 2',{an:'start',t:'b'}),['p','q'].map((v,c)=>[B('h2'+v,82+c*28,140,v,{t:'hd',w:24,h:24}),[0,1,2,3].map(r=>{const b=c?!(r&1):!(r>>1);return B(`v2${c}_${r}`,82+c*28,170+r*30,tf(b),{w:24,h:26,fs:13,t:b?'T':'F'})})])],''));
for(let g=0;g<4;g++){const e=[];for(let f=g*4;f<g*4+4;f++)[0,1,2,3].forEach(r=>e.push(B(`f2_${f}_${r}`,152+f*22,170+r*30,tf(c2(f,r)),{w:19,h:26,fs:11,t:c2(f,r)?'T':'F'})));st.push(S(1,e,String((g+1)*4)))}
DL.push({title:'2^(2ⁿ) truth tables',H:300,code:['n = 1  →  2^(2^1)','n = 2  →  2^(2^2)'],steps:st})}

/* 10 */{const ch=(k,x,v,w)=>B(k,x,40,v,{t:'chip',w}),tl=(k,x,v,t)=>B(k,x,118,v,{w:40,h:34,t});
DL.push({title:'falsification method',H:300,code:['((p→q) ∧ (q→r)) → (p→r)'],steps:[
 S(0,[ch('A1',20,'(p→q)',80),ch('an',106,'∧',30),ch('A2',142,'(q→r)',80),ch('im',228,'→',30),ch('C',264,'(p→r)',80),L('eqs',358,66,'=',{t:'b',fs:18}),B('R',372,40,'?',{w:54})]),
 S(0,P('R',{v:'F',t:'bad',s:1})),
 S(0,[tl('tan',101,'T','T'),tl('tC',284,'F','F')]),
 S(0,[B('p',150,214,'T',{n:'p',t:'T'}),B('r',330,214,'F',{n:'r',t:'F'}),A('cp','tC','p',{c:'y'}),A('cr','tC','r',{c:'y'})]),
 S(0,[tl('tA1',40,'T','T'),B('q',240,214,'T',{n:'q',t:'T'}),A('aq','tA1','q',{c:'y'}),P('cp',{c:'mu'}),P('cr',{c:'mu'})]),
 S(0,[tl('tA2',162,'T','T'),A('ar','tA2','r',{c:'bad'}),P('aq',{c:'mu'}),P('r',{sh:1,m:'x',s:1})],'r = F  &  r = T'),
 S(0,[P('R',{v:'T',t:'ok',sh:1}),P('r',{m:null})],'tautology')]})}

/* 11-17 inference */
DL.push(VALID('modus ponens',['p','q'],[['p',e=>e.p],['p→q',e=>im(e.p,e.q)]],['q',e=>e.q],'p,  p → q   ⊢   q'));
DL.push(VALID('modus tollens',['p','q'],[['¬q',e=>!e.q],['p→q',e=>im(e.p,e.q)]],['¬p',e=>!e.p],'¬q,  p → q   ⊢   ¬p'));
DL.push(VALID('hypothetical syllogism',['p','q','r'],[['p→q',e=>im(e.p,e.q)],['q→r',e=>im(e.q,e.r)]],['p→r',e=>im(e.p,e.r)],'p → q,  q → r   ⊢   p → r'));
DL.push(VALID('disjunctive syllogism',['p','q'],[['p∨q',e=>e.p||e.q],['¬p',e=>!e.p]],['q',e=>e.q],'p ∨ q,  ¬p   ⊢   q'));
DL.push(VALID('resolution',['p','q','r'],[['p∨q',e=>e.p||e.q],['¬p∨r',e=>!e.p||e.r]],['q∨r',e=>e.q||e.r],'p ∨ q,  ¬p ∨ r   ⊢   q ∨ r'));
DL.push(VALID('affirming the consequent',['p','q'],[['p→q',e=>im(e.p,e.q)],['q',e=>e.q]],['p',e=>e.p],'p → q,  q   ⊢   p'));
DL.push(VALID('denying the antecedent',['p','q'],[['p→q',e=>im(e.p,e.q)],['¬p',e=>!e.p]],['¬q',e=>!e.q],'p → q,  ¬p   ⊢   ¬q'));

/* 18 */{const C=(k,x,y,v,w)=>B(k,x,y,v,{t:'chip',w:w||40,h:38});
DL.push({title:'English → logic',H:300,code:['p only if q','q is necessary for p','p unless q','neither p nor q'],steps:[
 S(0,[C('a1',30,20,'p'),C('a2',80,20,'only if',92),C('a3',182,20,'q')]),
 S(0,[P('a2',{v:'→',w:40}),P('a3',{x:130}),P('a1',{t:'chip ok'}),P('a2',{t:'chip ok'}),P('a3',{t:'chip ok'})]),
 S(1,[C('b1',30,90,'q'),C('b2',80,90,'is necessary for',172),C('b3',262,90,'p')]),
 S(1,[P('b3',{x:30}),P('b1',{x:130}),P('b2',{v:'→',w:40}),P('b1',{t:'chip ok'}),P('b2',{t:'chip ok'}),P('b3',{t:'chip ok'})]),
 S(2,[C('c1',30,160,'p'),C('c2',80,160,'unless',82),C('c3',172,160,'q')]),
 S(2,[P('c3',{x:30,v:'¬q',w:48}),P('c2',{x:88,v:'→',w:40}),P('c1',{x:138})]),
 S(2,[P('c1',{x:30}),P('c2',{x:80,v:'∨'}),P('c3',{x:130,v:'q',w:40}),P('c1',{t:'chip ok'}),P('c2',{t:'chip ok'}),P('c3',{t:'chip ok'})]),
 S(3,[C('d1',30,230,'neither',88),C('d2',128,230,'p'),C('d3',178,230,'nor',56),C('d4',244,230,'q')]),
 S(3,[X('d1'),P('d2',{x:30,v:'¬p',w:48,t:'chip ok'}),P('d3',{x:88,v:'∧',w:40,t:'chip ok'}),P('d4',{x:138,v:'¬q',w:48,t:'chip ok'})])]})}

/* ===== Day 7 revisit ===== */
const T7=(k,y,s,t,fs,x,an)=>L(k,x||260,y,s,{t:t||'b',fs:fs||14,an:an||'middle'});
const c7=(k,x,y,v,w,t,o)=>B(k,x,y,v,Object.assign({w:w||44,h:32,rx:7,fs:14,t:t||''},o||{}));
/* 0/1 matrix: keys pre+i+j */
const mx7=(pre,x,y,M,R,C,o)=>{o=o||{};const w=o.w||44,g=w+4;return [R.map((r,i)=>c7(pre+'r'+i,x-(o.hw||40)-4,y+i*36,r,o.hw||40,'hd')),C.map((c,j)=>c7(pre+'c'+j,x+j*g,y-34,c,w,'hd')),M.map((r,i)=>r.map((v,j)=>v==null?c7(pre+i+j,x+j*g,y+i*36,'–',w,'gh'):c7(pre+i+j,x+j*g,y+i*36,v?'T':'F',w,v?'T':'F')))]};
/* 19 */{const r=(k,y,s,t)=>B(k,90,y,s,{w:340,h:36,fs:16,t:t||''});
DL.push({title:'(p → q) → r ka DNF aur CNF',H:290,code:['→ hatao: a → b = ¬a ∨ b','¬ andar le jao (De Morgan)','AND ka OR = DNF','∨ distribute karo = CNF'],steps:[
 S(0,r('a',20,'(p → q) → r')),
 S(0,r('b',70,'¬(¬p ∨ q) ∨ r','hi')),
 S(1,[P('b',{t:''}),r('c',120,'(p ∧ ¬q) ∨ r','hi')]),
 S(2,[P('c',{t:'ok'}),L('n1',440,143,'DNF',{an:'start',t:'ok'})],'DNF'),
 S(3,[r('d',170,'(p ∨ r) ∧ (¬q ∨ r)','ok'),L('n2',440,193,'CNF',{an:'start',t:'ok'})],'CNF'),
 S(3,[T7('m',250,'check p = F, q = T, r = F: dono forms F ✓')])]})}
/* 20 */DL.push(TTD('Truth table se DNF aur CNF',['p','q','r'],[['(p→q)→r',e=>im(im(e.p,e.q),e.r)]],['T rows ke minterms ka OR = DNF','F rows ke maxterms ka AND = CNF'],a=>[
 S(0,[a.R_.filter(r=>a.val(3,r)).map(r=>a.rowp(r,{s:1})),L('d',260,a.bottom+16,'5 T rows → DNF me 5 minterms, jaise (p ∧ q ∧ r)',{t:'ok',fs:13})]),
 S(1,[a.R_.map(r=>a.rowp(r,{s:!a.val(3,r)})),L('c',260,a.bottom+38,'3 F rows → CNF me 3 maxterms, jaise (¬p ∨ ¬q ∨ r)',{t:'bad',fs:13})])],{min:100,pad:56}));
/* 21 GATE 2007 */{const cl=[['p∨q',e=>e.p||e.q],['¬p∨r',e=>!e.p||e.r],['¬q∨¬r',e=>!e.q||!e.r]];const t=TT(['p','q','r'],cl),a=t.api,n=a.R_.map(r=>[3,4,5].filter(c=>a.val(c,r)).length),X0=a.xs[5]+a.cw[5]+8;
DL.push({title:'GATE 2007: aadhi clauses hamesha true ho sakti hain',H:t.H+44,code:['CNF: (p ∨ q) ∧ (¬p ∨ r) ∧ (¬q ∨ ¬r)','har clause kam se kam aadhe assignments me true','average true clauses ≥ 3/2 → koi assignment ≥ 2 deti hai','saari clauses true zaroori nahi (p ∧ ¬p jaisa CNF)'],steps:[...t.steps,
 S(2,[a.R_.map(r=>B('n'+r,X0,a.yr(r),n[r],{w:40,h:25,fs:13,t:n[r]===3?'ok':'fr'})),B('hn',X0,16,'#',{w:40,h:30,t:'hd'}),T7('m',a.bottom+18,'kul true = '+n.reduce((x,y)=>x+y,0)+', average '+n.reduce((x,y)=>x+y,0)/8+' ≥ 1.5')]),
 S(2,[a.R_.filter(r=>n[r]===3).map(r=>a.rowp(r,{s:1})),T7('m2',a.bottom+42,'satisfying assignments: '+n.filter(v=>v===3).length+' · option (A)','ok')],'(A)')]})}
/* 22 */DL.push(TTD('NAND akela kaafi hai',['p','q'],[['p↑q',e=>!(e.p&&e.q)],['p↑p',e=>!e.p],['(p↑q)↑(p↑q)',e=>e.p&&e.q],['(p↑p)↑(q↑q)',e=>e.p||e.q]],['p ↑ q = ¬(p ∧ q)','¬p = p ↑ p','p ∧ q = (p ↑ q) ↑ (p ↑ q)','p ∨ q = (p ↑ p) ↑ (q ↑ q)'],a=>[
 S(3,[[3,4,5].map(c=>hd(c,'hi')),['¬p','p∧q','p∨q'].map((s,i)=>L('z'+i,a.xs[3+i]+a.cw[3+i]/2,a.bottom+16,s,{t:'ok',fs:15}))],'¬, ∧, ∨ mil gaye → complete')],{min:50,pad:40,line:j=>j}));
/* 23 */DL.push(TTD('{∧, ∨, →} complete kyun nahi?',['p','q'],[['p∧q',e=>e.p&&e.q],['p∨q',e=>e.p||e.q],['p→q',e=>im(e.p,e.q)],['¬p',e=>!e.p]],['sab inputs T wali row dekho','∧, ∨, → teeno T hi dete hain','¬p ko T row me F chahiye','toh ¬ kabhi nahi banega'],a=>[
 S(1,[a.R_.slice(1).map(r=>a.rowp(r,{dm:1})),[2,3,4].map(c=>P(a.k(c,0),{s:1}))]),
 S(2,[P(a.k(5,0),{s:1,m:'x',sh:1}),hd(5,'hi')]),
 S(3,[L('z',260,a.bottom+18,'¬ jodo ya constant F jodo, tab complete',{t:'ok'})],'not complete')],{min:56,pad:40,line:()=>0}));
/* 24 GATE 2009 box */DL.push(TTD('GATE 2009: P ◻ Q se P ∨ Q',['P','Q'],[['P◻Q',e=>e.P||!e.Q],['¬Q',e=>!e.Q],['P◻¬Q',e=>e.P||e.Q],['P∨Q',e=>e.P||e.Q]],['P ◻ Q sirf P = F, Q = T pe false','yaani P ◻ Q = P ∨ ¬Q','Q ki jagah ¬Q: P ∨ ¬¬Q','= P ∨ Q → option (B)'],a=>[
 S(0,[P(a.k(2,2),{s:1,m:'x'})]),
 S(3,[P(a.k(2,2),{s:0,m:null}),hd(4,'hi'),hd(5,'hi'),a.col(4,{s:1}),a.col(5,{s:1}),K('e',a.xs[4]+16,a.xs[5]+a.cw[5]-16,a.bottom+4,'≡',{up:1,t:'y'})],'(B)')],{min:60,pad:40,line:j=>Math.min(j,2)}));
/* 25 order */{const M=[[1,0,0],[0,1,0],[0,0,1]],N=[[0,1,0],[0,1,1],[0,1,0]],n=['a','b','c'];
DL.push({title:'∀x ∃y  vs  ∃y ∀x',H:250,code:['R(x, y): row x, column y','∀x ∃y R: har ROW me ek T','∃y ∀x R: ek poora COLUMN T','∃y∀x ⇒ ∀x∃y, ulta nahi'],steps:[
 S(0,[mx7('a',80,60,M,n,n),mx7('b',330,60,N,n,n)]),
 S(1,[[0,1,2].map(i=>P('a'+i+i,{s:1})),T7('m1',194,'∀x∃y ✓','ok',14,150)]),
 S(2,[T7('m2',218,'∃y∀x ✗ (koi poora column nahi)','bad',14,150)]),
 S(2,[[0,1,2].map(i=>P('b'+i+'1',{s:1})),P('bc1',{t:'hd hi'}),T7('m3',194,'∃y∀x ✓ (y = b)','ok',14,400)]),
 S(3,[T7('m4',218,'toh ∀x∃y bhi ✓','ok',14,400)],'one way only')]})}
/* 26 exactly one mother */{const n=['x₁','x₂','x₃'],m=['m₁','m₂','m₃'];
DL.push({title:'GATE 2025: exactly one mother',H:262,code:['∀x ∃y mother(y, x): kam se kam ek','∧ ¬∃z (z ≠ y ∧ mother(z, x)): doosri koi nahi','same: ∀z (z ≠ y → ¬mother(z, x))','har row me EXACTLY ek T → options B, D'],steps:[
 S(0,[mx7('a',190,60,[[1,0,0],[1,1,0],[0,0,1]],n,m,{w:60}),T7('m',196,'har row me T hai → "kam se kam ek" ✓','ok')]),
 S(1,[P('a10',{s:1,m:'x'}),P('a11',{s:1,m:'x',sh:1}),P('m',{s:'x₂ ki do maayein → exactly one ✗',t:'bad'})]),
 S(2,[P('a10',{v:'F',t:'F',m:null}),P('a11',{m:null}),P('m',{s:'ab har row me ek hi T',t:'ok'}),P('a00',{s:1}),P('a22',{s:1}),P('a10',{s:0})]),
 S(3,[T7('m2',226,'m₁ ke do bachche ho sakte the, usse farak nahi')],'B, D')]})}
/* 27 knows */{const n=['a','b','c','d'];
DL.push({title:'GATE 2026 Set 2: sab use jaante hain, wo kisi ko nahi',H:262,code:['M(x, y): x knows y','∃y ∀x (x ≠ y → M(x, y) ∧ ¬M(y, x))','column y: baaki sab T','row y: sab F'],steps:[
 S(0,[mx7('a',180,56,[[null,1,1,0],[0,null,1,1],[0,0,null,0],[1,0,1,null]],n,n)]),
 S(2,[['02','12','32'].map(k=>P('a'+k,{s:1})),P('ac2',{t:'hd hi'}),T7('m',216,'column c: sab c ko jaante hain ✓','ok')]),
 S(3,[['20','21','23'].map(k=>P('a'+k,{s:1})),P('ar2',{t:'hd hi'}),P('m',{s:'row c: c kisi ko nahi jaanta ✓'})]),
 S(1,[T7('m2',242,'ek fixed y, sab x ke liye → ∃y ∀x: option (A)','ok')],'(A)')]})}
/* 28 negation */{const r=(k,y,s,t)=>B(k,70,y,s,{w:380,h:36,fs:16,t:t||''});
DL.push({title:'¬ ko nested quantifiers ke andar le jao',H:270,code:['¬∀x → ∃x ¬','¬∃y → ∀y ¬','¬(P → Q) = P ∧ ¬Q','har quantifier flip hota hai'],steps:[
 S(0,r('a',20,'¬ ∀x ∃y (P(x) → Q(x, y))')),
 S(0,[r('b',70,'∃x ¬∃y (P(x) → Q(x, y))','hi')]),
 S(1,[P('b',{t:''}),r('c',120,'∃x ∀y ¬(P(x) → Q(x, y))','hi')]),
 S(2,[P('c',{t:''}),r('d',170,'∃x ∀y (P(x) ∧ ¬Q(x, y))','ok')]),
 S(3,[T7('m',240,'GATE 2010: ∀x∃y∃t ¬F ≡ ¬∃x∀y∀t F')],'∃x ∀y (P ∧ ¬Q)')]})}
/* 29 GATE 2018 */{const x=i=>20+i*70;
DL.push({title:'GATE 2018: 7 se 3 elements ka model',H:230,code:['φ = ∃s ∃t ∃u ∀v ∀w ∀x ∀y ψ, 7 elements ka model','s, t, u ke liye chune hue elements pakdo','baaki 4 hata do','∀ chhote universe pe bhi true → ≤ 3 elements wala model'],steps:[
 S(0,[[...Array(7)].map((_,i)=>B('e'+i,x(i),60,'e'+(i+1),{w:54,h:54,rx:27,fs:15})),T7('m',30,'universe: 7 elements')]),
 S(1,[[['1','s'],['3','t'],['6','u']].map(([i,s])=>[P('e'+i,{t:'ok'}),L('l'+i,x(+i)+27,140,s,{t:'ok',fs:16})])]),
 S(2,[['0','2','4','5'].map(i=>P('e'+i,{t:'gh',dm:1})),T7('m1',172,'function symbols nahi → hatane me koi dikkat nahi')]),
 S(3,[T7('m2',204,'∀v∀w∀x∀y ψ bache hue 3 pe bhi sach → (A)','ok')],'(A)')]})}
/* 30 resolution */{const b=(k,x,y,s,w,t)=>B(k,x,y,s,{w:w||90,h:34,fs:14,t:t||''});
DL.push({title:'GATE 2004: resolution se argument valid',H:310,code:['premises: ¬p ∨ q,  ¬r ∨ s,  p ∨ r','¬conclusion: ¬(¬s → q) = ¬s ∧ ¬q','literal aur uska ¬ cancel karo','empty clause mila → argument valid'],steps:[
 S(0,[b('a',20,20,'¬p ∨ q'),b('c',230,20,'p ∨ r'),b('d',410,20,'¬r ∨ s')]),
 S(1,[b('nq',125,20,'¬q',70,'hi'),b('ns',430,205,'¬s',60,'hi')]),
 S(2,[b('e',75,90,'¬p',70,'ok'),A('a1','a','e',{v:1}),A('a2','nq','e',{v:1})],'q cancel'),
 S(2,[b('f',170,150,'r',70,'ok'),A('a3','e','f',{v:1}),A('a4','c','f',{v:1})],'p cancel'),
 S(2,[b('g',300,205,'s',70,'ok'),A('a5','f','g',{v:1}),A('a6','d','g',{v:1,tx:20})],'r cancel'),
 S(3,[b('h',235,264,'empty clause ⊥',150,'bad'),A('a7','g','h',{v:1,tx:30}),A('a8','ns','h',{v:1,c:'bad',tx:60})],'contradiction → valid')]})}
/* 31 GATE 2016 countermodel */{const t=(k,y,a)=>a.map((v,j)=>c7(k+j,170+j*70,y,v===1?'T':v===0?'F':v,62,v===1?'T':v===0?'F':'hd'));
DL.push({title:'GATE 2016: ∀x(p ∨ q) ⇏ ∀x p ∨ ∀x q',H:264,code:['domain {1, 2}','p(1) = T, p(2) = F;  q ulta','∀x (p(x) ∨ q(x)) true','∀x p ∨ ∀x q false → formula valid nahi (D)'],steps:[
 S(0,[t('h',14,['x = 1','x = 2'])]),
 S(1,[L('lp',150,72,'p(x)',{an:'end',t:'b'}),t('p',52,[1,0]),L('lq',150,112,'q(x)',{an:'end',t:'b'}),t('q',92,[0,1])]),
 S(2,[L('lo',150,152,'p ∨ q',{an:'end',t:'b'}),t('o',132,[1,1]),L('r1',330,152,'∀x ✓',{an:'start',t:'ok',fs:15})]),
 S(3,[L('r2',330,72,'∀x p ✗',{an:'start',t:'bad',fs:15}),L('r3',330,112,'∀x q ✗',{an:'start',t:'bad',fs:15}),P('p1',{s:1}),P('q0',{s:1})]),
 S(3,[T7('m',220,'antecedent T, consequent F → valid nahi','bad')],'(D)')]})}
/* 32 induction */{const x=i=>16+i*62,nm=['0','1','2','…','1000','1001','1002','…'];
DL.push({title:'GATE 2025 Set 2: induction ka base',H:270,code:['P(0) aur ∀x [P(x) → P(x + 1)] → sab P(x) ✓ (A)','P(1000) aur P(x) → P(x + 1): sirf 1000 se aage','P(1000) aur P(x) → P(x − 1): sirf 1000 se neeche','base 0 + upar ki step hi poora N cover karti hai'],steps:[
 S(0,[nm.map((v,i)=>B('a'+i,x(i),20,v,{w:54,h:36,fs:14,t:i?'':'ok'}))]),
 S(0,[nm.map((v,i)=>P('a'+i,{t:'ok'})),L('la',16,78,'A: sab ✓',{an:'start',t:'ok'})],'(A)'),
 S(1,[nm.map((v,i)=>B('b'+i,x(i),96,v,{w:54,h:36,fs:14,t:i===4?'ok':''}))]),
 S(1,[[4,5,6,7].map(i=>P('b'+i,{t:'ok'})),[0,1,2,3].map(i=>P('b'+i,{t:'bad'})),L('lb',16,154,'D: 0..999 ka pata nahi ✗',{an:'start',t:'bad'})]),
 S(2,[nm.map((v,i)=>B('c'+i,x(i),172,v,{w:54,h:36,fs:14,t:i<5?'ok':'bad'})),L('lc',16,230,'C: 1001 se aage ka pata nahi ✗',{an:'start',t:'bad'})]),
 S(3,[T7('m',258,'sirf (A) hamesha true','ok')],'(A)')]})}

BVD.add("dm-logic",[["Truth tables & equivalences", 0, 9], ["Fast method", 9, 10], ["Inference", 10, 17], ["English → logic", 17, 18], ["Day 7 revisit", 18, 32]],DL);
})(BVD.h);
