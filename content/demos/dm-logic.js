/* Day 1 demos for dm-logic */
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

BVD.add("dm-logic",[["Truth tables & equivalences", 0, 9], ["Fast method", 9, 10], ["Inference", 10, 17], ["English → logic", 17, 18]],DL);
})(BVD.h);
