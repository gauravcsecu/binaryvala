/* demos for dm-sets */
(function({S,B,A,L,G,K,P,X,row,TT,VALID,tf}){
/* groups: [["Sets",0,7],["Relations",7,14],["Equivalence relations",14,18],["Functions",18,25],["Day 4 revisit",25,38],["Day 7 revisit",38,50]] */
/* Day 3 · Sets, relations, functions demos */
const DST=[];
const sb=(k,x,y,v,o)=>B(k,x,y,v,Object.assign({w:44,h:36},o||{}));
const cell=(k,x,y,v,o)=>B(k,x,y,v,Object.assign({w:44,h:34},o||{}));
const mp=(k,f,t,o)=>A(k,f,t,Object.assign({hz:1},o||{}));

/* ===== Sets ===== */
/* 1 */{const pos={1:[45,74],2:[105,74],3:[205,74],4:[265,74],5:[365,74],6:[425,74],7:[205,156],8:[265,156]};
const el=(n,t)=>P('e'+n,{t:t||''});
const only=(ns,t)=>[1,2,3,4,5,6,7,8].map(n=>el(n,ns.includes(n)?t:''));
DST.push({title:'Set operations: ∪ ∩ − ⊕ complement',H:240,code:['U = {1..8}, A = {1,2,3,4}, B = {3,4,5,6}','A ∪ B','A ∩ B','A − B = A ∩ B′','A ⊕ B = (A − B) ∪ (B − A)','(A ∪ B)′ = A′ ∩ B′  (De Morgan)'],steps:[
 S(0,[G('u',10,8,500,220,'U'),G('ga',30,34,140,92,'A only',{lt:1}),G('gab',190,34,140,92,'A ∩ B',{lt:1}),G('gb',350,34,140,92,'B only',{lt:1}),L('nn',130,180,'neither',{an:'end'}),...Object.entries(pos).map(([n,[x,y]])=>sb('e'+n,x,y,n))]),
 S(1,only([1,2,3,4,5,6],'hi'),'{1,2,3,4,5,6}'),
 S(2,only([3,4],'hi'),'{3,4}'),
 S(3,only([1,2],'hi'),'{1,2}'),
 S(4,only([1,2,5,6],'hi'),'{1,2,5,6}'),
 S(5,only([7,8],'ok'),'{7,8}')]})}

/* 2 */{const subs=['∅','{a}','{b}','{a,b}','{c}','{a,c}','{b,c}','{a,b,c}'];
const bx=(i,t)=>B('s'+i,20+(i%4)*124,70+(i/4|0)*64,subs[i],{w:104,h:38,t:t||''});
DST.push({title:'Power set: har naya element count double karta hai',H:230,code:['P(∅) = {∅}','add a: har purane set ki copy me a daalo','add b: phir copy → 4','add c → 8 = 2³'],steps:[
 S(0,[bx(0),L('c',260,30,'1 subset',{fs:15,t:'b'})],'1'),
 S(1,[bx(1,'hi'),P('c',{s:'2 subsets'})],'2'),
 S(2,[P('s1',{t:''}),bx(2,'hi'),bx(3,'hi'),P('c',{s:'4 subsets'})],'4'),
 S(3,[P('s2',{t:''}),P('s3',{t:''}),bx(4,'hi'),bx(5,'hi'),bx(6,'hi'),bx(7,'hi'),P('c',{s:'8 subsets = 2³'})],'|P(A)| = 2ⁿ')]})}

/* 3 */{const st=(i,s)=>B('q'+i,20,96+i*46,s,{w:190,h:36,t:'fr'});
const why=(i,s,t)=>L('w'+i,226,119+i*46,s,{an:'start',t});
DST.push({title:'GATE 2015: ∈ vs ⊆ in 2ᴬ, A = {5, {6}, {7}}',H:300,code:['A = {5, {6}, {7}}  → elements: 5, {6}, {7}','I.  ∅ ∈ 2ᴬ','II. ∅ ⊆ 2ᴬ','III. {5,{6}} ∈ 2ᴬ','IV. {5,{6}} ⊆ 2ᴬ'],steps:[
 S(0,[L('a',90,44,'A =',{an:'end',fs:16,t:'b'}),sb('x5',110,24,'5',{w:60}),sb('x6',190,24,'{6}',{w:60}),sb('x7',270,24,'{7}',{w:60}),st(0,'I.  ∅ ∈ 2ᴬ'),st(1,'II. ∅ ⊆ 2ᴬ'),st(2,'III. {5,{6}} ∈ 2ᴬ'),st(3,'IV. {5,{6}} ⊆ 2ᴬ')]),
 S(1,[P('q0',{t:'fr ok',m:'ok'}),why(0,'∅ ⊆ A, so ∅ is a subset → member','ok')]),
 S(2,[P('q1',{t:'fr ok',m:'ok'}),why(1,'∅ is a subset of every set','ok')]),
 S(3,[P('x5',{t:'hi'}),P('x6',{t:'hi'}),P('q2',{t:'fr ok',m:'ok'}),why(2,'5 and {6} are in A → subset of A','ok')]),
 S(4,[P('x6',{t:''}),P('x5',{t:'bad',sh:1}),P('q3',{t:'fr bad',m:'x'}),why(3,'needs 5 ∈ 2ᴬ — 5 is not a set','bad')],'I, II, III → option C')]})}

/* 4 */{const z=i=>G('z'+i,20+i*166,40,150,120,['not in B','in B, not A','in A (and B)'][i],{lt:1});
const ex=(i,y)=>P('x',{x:60+i*166,y});
DST.push({title:'Pairs (A, B) with A ⊆ B ⊆ S = 3ⁿ',H:250,code:['har element ke 3 options','x ∉ B','x ∈ B but x ∉ A','x ∈ A (so x ∈ B)','choices independent: 3 × 3 × … = 3ⁿ','|S| = 10 → 3¹⁰ = 59049'],steps:[
 S(0,[z(0),z(1),z(2),sb('x',60,90,'x',{t:'hi'})]),
 S(1,ex(0,90)),
 S(2,ex(1,90)),
 S(3,ex(2,90)),
 S(4,[P('x',{t:''}),L('m',260,200,'3 options per element  →  3ⁿ',{fs:16,t:'b'})],'3ⁿ'),
 S(5,P('m',{s:'n = 10  →  3¹⁰ = 59049'}),'59049')]})}

/* 5 */{const t=(k,x,y,v,tt)=>B(k,x,y,v,{w:124,h:36,t:tt||''});
DST.push({title:'Inclusion-exclusion: |A ∪ B ∪ C|',H:250,code:['|A| = 4, |B| = 5, |C| = 6','|A∩B| = 2, |B∩C| = 3, |A∩C| = 1','|A∩B∩C| = 1','|A ∪ B ∪ C| = 15 − 6 + 1'],steps:[
 S(0,[t('a',20,30,'|A| = 4'),t('b',160,30,'|B| = 5'),t('c',300,30,'|C| = 6'),L('s1',470,54,'+ 15',{fs:18,t:'ok'})]),
 S(1,[t('ab',20,100,'|A∩B| = 2','bad'),t('bc',160,100,'|B∩C| = 3','bad'),t('ac',300,100,'|A∩C| = 1','bad'),L('s2',470,124,'− 6',{fs:18,t:'bad'})]),
 S(2,[t('abc',160,170,'|A∩B∩C| = 1','ok'),L('s3',470,194,'+ 1',{fs:18,t:'ok'})]),
 S(3,L('r',470,236,'= 10',{fs:20,t:'b'}),'10')]})}

/* 6 */{const gx=q=>90+(q-1)*96,gy=p=>30+(p-1)*60;const id=(p,q)=>'r'+p+q;
const order=[[1,1],[1,2],[2,1],[1,3],[2,2],[3,1],[1,4],[2,3],[3,2],[4,1]];
const gcd=(a,b)=>b?gcd(b,a%b):a;let n=0;const lab={};order.forEach(([p,q])=>{if(gcd(p,q)===1)lab[id(p,q)]='#'+(++n)});
const diag=s=>order.filter(([p,q])=>p+q===s).map(([p,q])=>P(id(p,q),gcd(p,q)===1?{t:'ok',a:lab[id(p,q)]}:{t:'gh',a:'skip'}));
DST.push({title:'Positive rationals are countable (diagonal listing)',H:270,code:['grid: row p, column q → p/q','walk diagonals p + q = 2, 3, 4, 5 …','already seen value (2/2 = 1/1) → skip','every p/q gets a number → countable'],steps:[
 S(0,[1,2,3,4].flatMap(p=>[1,2,3,4].map(q=>B(id(p,q),gx(q),gy(p),p+'/'+q,{w:64,h:32})))),
 S(1,diag(2)),S(1,diag(3)),S(2,diag(4)),S(1,diag(5)),
 S(3,[],'Q ↔ N bijection exists')]})}

/* 7 */{const bits=[[0,1,1,0,1],[1,1,0,0,1],[0,0,0,1,1],[1,0,1,1,0],[0,1,0,0,0]];
const cx=j=>120+j*56,cy=i=>24+i*42;
DST.push({title:'Cantor diagonal: functions N → {0,1} uncountable',H:330,code:['maan lo saari sequences ek list me hain: f1, f2, f3 …','diagonal: fi ka i-th bit lo','har bit ulta karo → naya d','d ≠ fi (i-th bit alag) → list adhoori → uncountable'],steps:[
 S(0,[...bits.flatMap((r,i)=>[L('f'+i,100,cy(i)+21,'f'+(i+1),{an:'end',t:'b'}),...r.map((b,j)=>B('c'+i+j,cx(j),cy(i),b,{w:44,h:32}))])]),
 S(1,bits.map((r,i)=>P('c'+i+i,{t:'hi'}))),
 S(2,[L('fd',100,262+21,'d',{an:'end',t:'b'}),...bits.map((r,i)=>B('d'+i,cx(i),262,1-r[i],{w:44,h:32,t:'ok'}))]),
 S(3,bits.map((r,i)=>P('c'+i+i,{t:'bad',m:'x'})),'d is missing → uncountable')]})}

/* ===== Relations ===== */
const MX=(pre,x0,y0,n,on,o={})=>{const w=o.w||44,h=o.h||34,g=o.g||50,out=[];for(let i=1;i<=n;i++){out.push(L(pre+'r'+i,x0-10,y0+(i-1)*(h+6)+h/2+5,String(i),{an:'end',t:'b'}));out.push(L(pre+'c'+i,x0+(i-1)*g+w/2,y0-8,String(i),{t:'b'}));for(let j=1;j<=n;j++){const v=on.some(([a,b])=>a===i&&b===j);out.push(B(pre+i+j,x0+(j-1)*g,y0+(i-1)*(h+6),v?1:0,{w,h,t:v?'':'gh'}))}}return out};

/* 8 */{const R=[[1,1],[2,2],[3,3],[1,2],[2,1],[2,3]];
DST.push({title:'Relation matrix: property check',H:250,code:['R = {(1,1),(2,2),(3,3),(1,2),(2,1),(2,3)} on {1,2,3}','reflexive: diagonal saara 1?','symmetric: M = Mᵀ ? (2,3) hai, (3,2)?','antisymmetric: (1,2) aur (2,1) dono?','transitive: (1,2),(2,3) ⇒ (1,3)?'],steps:[
 S(0,MX('m',60,40,3,R)),
 S(1,[P('m11',{t:'ok'}),P('m22',{t:'ok'}),P('m33',{t:'ok'}),L('v',300,60,'reflexive ✓',{an:'start',t:'ok'})]),
 S(2,[P('m23',{t:'hi'}),P('m32',{t:'bad',sh:1}),L('v2',300,100,'symmetric ✗',{an:'start',t:'bad'})]),
 S(3,[P('m23',{t:''}),P('m32',{t:'gh'}),P('m12',{t:'bad'}),P('m21',{t:'bad',sh:1}),L('v3',300,140,'antisymmetric ✗',{an:'start',t:'bad'})]),
 S(4,[P('m12',{t:'hi'}),P('m21',{t:''}),P('m23',{t:'hi'}),P('m13',{t:'bad',sh:1}),L('v4',300,180,'transitive ✗',{an:'start',t:'bad'})],'only reflexive')]})}

/* 9 */{const all=[];for(let i=1;i<=3;i++)for(let j=1;j<=3;j++)all.push([i,j]);
const g=(f)=>all.map(([i,j])=>P('m'+i+j,f(i,j)));
DST.push({title:'Counting relations on n = 3 (+ GATE 2020)',H:190,code:['total: 9 cells, har cell 0/1 → 2⁹ = 512','reflexive: diagonal fixed 1, 6 free → 2⁶ = 64','symmetric: diagonal 3 + upper pairs 3 free → 2⁶ = 64','antisymmetric: diagonal 2³ × each pair 3 options → 2³·3³ = 216','GATE 2020: P(reflexive) = 2⁶ / 2⁹ = 0.125'],steps:[
 S(0,[...MX('m',60,40,3,[]),...all.map(([i,j])=>P('m'+i+j,{v:'?',t:''})),L('o',290,80,'2⁹ = 512',{an:'start',fs:18,t:'b'})],'512'),
 S(1,[g((i,j)=>i===j?{v:1,t:'ok'}:{v:'?',t:''}),P('o',{s:'2⁶ = 64'})],'64'),
 S(2,[g((i,j)=>i===j?{v:'?',t:'hi'}:i<j?{v:'?',t:'hi'}:{v:'=',t:'gh'}),P('o',{s:'2⁶ = 64'})],'64'),
 S(3,[g((i,j)=>i===j?{v:'2',t:'hi'}:i<j?{v:'3',t:'ok'}:{v:'',t:'gh'}),P('o',{s:'2³·3³ = 216'}),L('o2',280,110,'pair {i,j}: none/(i,j)/(j,i)',{an:'start'})],'216'),
 S(4,[g((i,j)=>i===j?{v:1,t:'ok'}:{v:'?',t:''}),X('o2'),P('o',{s:'64 / 512 = 0.125'})],'0.125')]})}

/* 10 */DST.push({title:'GATE 2015: distinct + common divisor > 1',H:260,code:['aRb ⇔ a ≠ b and gcd(a,b) > 1','reflexive? (2,2): a ≠ b fails','symmetric? gcd(a,b) = gcd(b,a)','transitive? 2R6, 6R3 … 2R3?'],steps:[
 S(0,[sb('a',60,110,2,{w:56}),sb('b',230,110,6,{w:56}),sb('c',400,110,3,{w:56})]),
 S(1,[P('a',{t:'bad',sh:1}),L('l1',88,90,'(2,2) ∉ R',{t:'bad'})],'not reflexive'),
 S(2,[P('a',{t:''}),A('ab',  'a','b',{hz:1,oy:-6,c:'ok'}),A('ba','b','a',{hz:1,oy:6,c:'ok'}),L('l2',172,168,'gcd 2',{t:'ok'})],'symmetric'),
 S(3,[X('ba'),A('bc','b','c',{hz:1,c:'ok'}),L('l3',344,168,'gcd 3',{t:'ok'})]),
 S(3,[A('ac','a','c',{arcd:70,c:'bad',ds:1}),L('l4',258,244,'gcd(2,3) = 1 → (2,3) ∉ R',{t:'bad'}),P('c',{t:'bad',sh:1})],'symmetric only → D')]});

/* 11 */DST.push({title:'GATE 2006: (x,y) R (u,v) if x < u and y > v',H:240,code:['(x,y) R (u,v)  ⇔  x < u  and  y > v','reflexive? (1,1) R (1,1) needs 1 < 1','not reflexive → not a partial order, not an equivalence'],steps:[
 S(0,[B('p',60,60,'(1,1)',{w:90,h:40}),B('q',330,60,'(1,1)',{w:90,h:40})]),
 S(1,[A('pq','p','q',{hz:1,c:'bad',ds:1}),L('c1',240,50,'1 < 1 ?',{t:'bad'}),P('q',{t:'bad',sh:1})],'false'),
 S(2,[B('r',60,150,'(1,5)',{w:90,h:40,t:'ok'}),B('s',330,150,'(2,3)',{w:90,h:40,t:'ok'}),A('rs','r','s',{hz:1,c:'ok'}),L('c2',240,140,'1 < 2, 5 > 3 ✓',{t:'ok'})],'neither PO nor equivalence (A)')]});

/* 12 */{const R=[[1,2],[2,3]];const ttl=(k,x,s)=>L(k,x+70,22,s,{t:'b'});
DST.push({title:'Closures of R = {(1,2), (2,3)}',H:200,code:['reflexive closure = R ∪ {(a,a)}','symmetric closure = R ∪ R⁻¹','transitive closure = R ∪ R² ∪ …'],steps:[
 S(0,[ttl('t1',30,'reflexive'),ttl('t2',200,'symmetric'),ttl('t3',370,'transitive'),...MX('a',30,52,3,R,{w:36,h:30,g:44}),...MX('b',200,52,3,R,{w:36,h:30,g:44}),...MX('c',370,52,3,R,{w:36,h:30,g:44})]),
 S(0,[P('a11',{v:1,t:'ok'}),P('a22',{v:1,t:'ok'}),P('a33',{v:1,t:'ok'})],'+3 diagonal'),
 S(1,[P('b21',{v:1,t:'ok'}),P('b32',{v:1,t:'ok'})],'+ (2,1), (3,2)'),
 S(2,[P('c13',{v:1,t:'ok'})],'+ (1,3)')]})}

/* 13 */{const R=[[1,2],[2,3],[3,4]];
DST.push({title:'Warshall: transitive closure of 1→2→3→4',H:250,code:['for k = 1..4: if M[i][k] and M[k][j] then M[i][j] = 1','k = 1: koi i → 1 nahi, kuch nahi','k = 2: 1→2, 2→3 ⇒ (1,3)','k = 3: 1,2 → 3, 3→4 ⇒ (1,4), (2,4)','k = 4: 4 se koi edge nahi → total 6 pairs'],steps:[
 S(0,MX('w',90,40,4,R)),
 S(1,[P('wc1',{t:'ok'}),L('k',360,70,'k = 1',{an:'start',fs:16,t:'b'})]),
 S(2,[P('wc1',{t:'b'}),P('wc2',{t:'ok'}),P('k',{s:'k = 2'}),P('w12',{t:'hi'}),P('w23',{t:'hi'}),P('w13',{v:1,t:'ok'})]),
 S(3,[P('wc2',{t:'b'}),P('wc3',{t:'ok'}),P('k',{s:'k = 3'}),P('w12',{t:''}),P('w23',{t:''}),P('w13',{t:'hi'}),P('w34',{t:'hi'}),P('w14',{v:1,t:'ok'}),P('w24',{v:1,t:'ok'})]),
 S(4,[P('wc3',{t:'b'}),P('wc4',{t:'ok'}),P('k',{s:'k = 4'}),P('w13',{t:''}),P('w34',{t:''}),P('w14',{t:''}),P('w24',{t:''})],'6 pairs')]})}

/* 14 */{const col=(pre,x,vals)=>vals.map((v,i)=>sb(pre+v,x,40+i*60,v));
DST.push({title:'Composition S∘R: R then S',H:250,code:['R ⊆ A×B: 1→a, 2→a, 3→b','S ⊆ B×C: a→x, b→x, b→y','S∘R: (p, r) if p R q and q S r for some q','S∘R = {(1,x), (2,x), (3,x), (3,y)}'],steps:[
 S(0,[...col('A',40,['1','2','3']),...col('B',238,['a','b']),...col('C',436,['x','y']),L('la',62,226,'A'),L('lb',260,226,'B'),L('lc',458,226,'C')]),
 S(0,[mp('r1','A1','Ba'),mp('r2','A2','Ba'),mp('r3','A3','Bb')]),
 S(1,[mp('s1','Ba','Cx'),mp('s2','Bb','Cx'),mp('s3','Bb','Cy')]),
 S(2,[P('r3',{c:'y'}),P('s3',{c:'y'}),P('A3',{t:'hi'}),P('Cy',{t:'hi'})],'(3, y) via b'),
 S(3,[P('r3',{c:''}),P('s3',{c:''}),P('A3',{t:''}),P('Cy',{t:''}),...['1','2','3'].map(v=>P('A'+v,{t:'ok'})),P('Cx',{t:'ok'}),P('Cy',{t:'ok'})],'{(1,x),(2,x),(3,x),(3,y)}')]})}

/* ===== Equivalence ===== */
/* 15 */{const gx=c=>20+c*168;
DST.push({title:'a ≡ b (mod 3): classes = partition',H:260,code:['a R b ⇔ 3 | (a − b) on {1..9}','label(a) = a mod 3 → same label ⇒ related','classes [1], [2], [3] disjoint, union = A','pairs = 3² + 3² + 3² = 27'],steps:[
 S(0,[1,2,3,4,5,6,7,8,9].map(v=>sb('n'+v,16+(v-1)*55,40,v))),
 S(1,[G('c1',gx(0),110,150,130,'[1]',{lt:1}),G('c2',gx(1),110,150,130,'[2]',{lt:1}),G('c0',gx(2),110,150,130,'[3]',{lt:1})]),
 S(2,[1,2,3,4,5,6,7,8,9].map(v=>{const c=(v+2)%3,r=((v-1)/3|0);return P('n'+v,{x:gx(c)+10+(r%3)*46,y:160,w:40,t:['ok','hi','fr'][c]})})),
 S(3,[],'3 classes · 27 ordered pairs')]})}

/* 16 */{const cls=[[1,4,9],[2,8],[3],[5],[6],[7],[10]];const gx=[18,174,280,346,412,18,96];
DST.push({title:'GATE 2026: xy is a perfect square on {1..10}',H:300,code:['x R y ⇔ x·y is a square','label = square-free part (12 → 3, 8 → 2)','same label ⇔ related → equivalence','reflexive ✓ symmetric ✓ transitive ✓, antisymmetric ✗ (1R4, 4R1)','pairs = 9 + 4 + 1·5 = 18'],steps:[
 S(0,[1,2,3,4,5,6,7,8,9,10].map(v=>sb('n'+v,10+(v-1)*50,30,v))),
 S(1,[P('n4',{t:'hi'}),P('n1',{t:'hi'}),P('n9',{t:'hi'}),P('n2',{t:'ok'}),P('n8',{t:'ok'})]),
 S(2,cls.flatMap((c,i)=>{const row=i<5?0:1,x=i<5?[18,184,300,366,432][i]:[18,96][i-5];return [G('g'+i,x-8,row?200:100,c.length*50+6,82,'',{}),...c.map((v,j)=>P('n'+v,{x:x+j*50,y:(row?200:100)+24}))]})),
 S(3,[P('n1',{m:'ok'}),P('n4',{m:'ok'}),L('as',160,250,'(1,4) and (4,1), 1 ≠ 4 → not antisymmetric',{t:'bad',an:'start',fs:12})],'A, B, C'),
 S(4,[],'18 pairs')]})}

/* 17 */{const S_=[[1],[1,1],[1,3,1],[1,7,6,1]];const cx=k=>100+(k-1)*70,cy=n=>40+(n-1)*46;
DST.push({title:'Bell number B₄ = 15 via Stirling S(n,k)',H:280,code:['S(n,k) = k·S(n−1,k) + S(n−1,k−1)','row n = 4: S(4,2) = 2·S(3,2) + S(3,1) = 2·3 + 1 = 7','S(4,3) = 3·S(3,3) + S(3,2) = 3 + 3 = 6','B₄ = 1 + 7 + 6 + 1 = 15 equivalence relations'],steps:[
 S(0,[...[1,2,3].flatMap(n=>[L('rn'+n,80,cy(n)+22,'n = '+n,{an:'end',t:'b'}),...S_[n-1].map((v,k)=>B('s'+n+(k+1),cx(k+1),cy(n),v,{w:56,h:36}))]),L('rn4',80,cy(4)+22,'n = 4',{an:'end',t:'b'}),...[1,2,3,4].map(k=>L('kh'+k,cx(k)+28,26,'k = '+k,{fs:12}))]),
 S(1,[P('s32',{t:'hi'}),P('s31',{t:'hi'}),B('s42',cx(2),cy(4),7,{w:56,h:36,t:'ok'}),B('s41',cx(1),cy(4),1,{w:56,h:36,t:'ok'})]),
 S(2,[P('s32',{t:'hi'}),P('s31',{t:''}),P('s33',{t:'hi'}),B('s43',cx(3),cy(4),6,{w:56,h:36,t:'ok'}),B('s44',cx(4),cy(4),1,{w:56,h:36,t:'ok'})]),
 S(3,[P('s32',{t:''}),P('s33',{t:''}),L('sum',400,cy(4)+22,'Σ = 15',{an:'start',fs:18,t:'b'}),L('b1',400,cy(1)+22,'B₁ = 1',{an:'start'}),L('b2',400,cy(2)+22,'B₂ = 2',{an:'start'}),L('b3',400,cy(3)+22,'B₃ = 5',{an:'start'})],'15')]})}

/* 18 */{const all=[];for(let i=1;i<=3;i++)for(let j=1;j<=3;j++)all.push([i,j]);
DST.push({title:'GATE 2007: largest and smallest equivalence',H:220,code:['largest = S × S: sab 1 → n² pairs','smallest = identity: sirf diagonal → n pairs','∅ nahi chalega: reflexive hona zaroori → answer n² and n'],steps:[
 S(0,[...MX('m',60,40,3,all),L('o',260,80,'n² = 9 pairs',{an:'start',fs:16,t:'b'})],'n²'),
 S(1,[...all.map(([i,j])=>P('m'+i+j,i===j?{v:1,t:'ok'}:{v:0,t:'gh'})),P('o',{s:'n = 3 pairs'})],'n'),
 S(2,[L('o2',260,120,'empty relation: (a,a) missing ✗',{an:'start',t:'bad'})],'n² and n (B)')]})}

/* ===== Functions ===== */
/* 19 */{const a=i=>sb('a'+i,70,i*52-12,i),b=(c,i)=>sb('b'+c,400,i*52-12,c);
DST.push({title:'One-one, onto, bijection',H:250,code:['f: {1,2,3} → {a,b,c}: 1→a, 2→b, 3→c  (bijection)','3→a: a ko do log, c ko koi nahi → neither','B me d jodo: one-one, par d bacha → not onto','A me 4 jodo, 4→c: onto, par c ko do → not one-one'],steps:[
 S(0,[a(1),a(2),a(3),b('a',1),b('b',2),b('c',3),mp('f1','a1','ba'),mp('f2','a2','bb'),mp('f3','a3','bc')],'one-one + onto'),
 S(1,[P('f3',{t:'ba',c:'bad'}),P('ba',{t:'bad',sh:1}),P('bc',{t:'hi'})],'neither'),
 S(2,[P('f3',{t:'bc',c:''}),P('ba',{t:''}),P('bc',{t:''}),b('d',4),P('bd',{t:'hi'})],'one-one, not onto'),
 S(3,[X('bd'),P('bc',{t:''}),a(4),mp('f4','a4','bc',{c:'y'}),P('bc',{t:'hi'})],'onto, not one-one')]})}

/* 20 */{const slot=i=>B('f'+i,60+i*150,70,'',{w:96,h:44,n:'f('+(i+1)+')'});
DST.push({title:'Counting functions: |A| = 3, |B| = 5',H:240,code:['total: har input ke 5 choices → 5³ = 125','one-one: 5, phir 4, phir 3 → 60','not one-one = 125 − 60 = 65'],steps:[
 S(0,[slot(0),slot(1),slot(2),L('x1',182,98,'×'),L('x2',332,98,'×')]),
 S(0,[P('f0',{v:5}),P('f1',{v:5}),P('f2',{v:5}),L('r',260,170,'5³ = 125',{fs:18,t:'b'})],'125'),
 S(1,[P('f0',{v:5,t:'ok'}),P('f1',{v:4,t:'ok'}),P('f2',{v:3,t:'ok'}),P('r',{s:'5 · 4 · 3 = 60'})],'60'),
 S(2,[P('r',{s:'125 − 60 = 65 (not one-one)'})],'65')]})}

/* 21 */{const t=(k,x,y,v,tt)=>B(k,x,y,v,{w:130,h:36,t:tt||''});
DST.push({title:'GATE 2015: onto {1,2,3,4} → {a,b,c} = 36',H:260,code:['all functions: 3⁴ = 81','subtract: some value missed — C(3,1)·2⁴ = 48','add back: two values missed — C(3,2)·1⁴ = 3','onto = 81 − 48 + 3 = 36'],steps:[
 S(0,[t('all',30,30,'3⁴ = 81'),L('p1',200,54,'+81',{t:'ok',fs:16})]),
 S(1,[t('ma',30,90,'miss a: 2⁴'),t('mb',180,90,'miss b: 2⁴'),t('mc',330,90,'miss c: 2⁴'),L('p2',260,150,'− 3 × 16 = − 48',{t:'bad',fs:16})]),
 S(2,[t('mab',30,170,'only c: 1'),t('mbc',180,170,'only a: 1'),t('mac',330,170,'only b: 1'),L('p3',260,230,'+ 3',{t:'ok',fs:16})]),
 S(3,[P('all',{t:'ok'}),L('ans',420,54,'= 36',{fs:20,t:'b'})],'36')]})}

/* 22 */{const col=(pre,x,vals)=>vals.map((v,i)=>sb(pre+v,x,40+i*60,v));
DST.push({title:'GATE 2025 / 2005: f∘g onto ⇒ f onto, g free',H:260,code:['g: A → B, f: B → C, (f∘g)(x) = f(g(x))','g: 1→x, 2→y   (z chhoot gaya → g not onto)','f: x→p, y→q, z→q   (f onto)','f∘g: 1→p, 2→q → onto!  so g need not be onto'],steps:[
 S(0,[...col('A',40,['1','2']),...col('B',238,['x','y','z']),...col('C',436,['p','q']),L('la',62,236,'A'),L('lb',260,236,'B'),L('lc',458,236,'C')]),
 S(1,[mp('g1','A1','Bx'),mp('g2','A2','By'),P('Bz',{t:'hi'})]),
 S(2,[mp('f1','Bx','Cp'),mp('f2','By','Cq'),mp('f3','Bz','Cq')]),
 S(3,[P('Cp',{t:'ok'}),P('Cq',{t:'ok'}),P('g1',{c:'ok'}),P('f1',{c:'ok'}),P('g2',{c:'ok'}),P('f2',{c:'ok'})],'f onto; g need not be onto or one-one')]})}

/* 23 */DST.push({title:'GATE 2014: image vs pre-image',H:270,code:['f(1) = f(2) = y,  A = {1}, B = {2}','f(A ∩ B) = f(∅) = ∅','f(A) ∩ f(B) = {y} ∩ {y} = {y}  → not equal','pre-image: f⁻¹(S ∩ T) = f⁻¹(S) ∩ f⁻¹(T) always'],steps:[
 S(0,[sb('x1',80,50,'1'),sb('x2',80,130,'2'),sb('yy',380,90,'y'),sb('yz',380,170,'z'),mp('a1','x1','yy'),mp('a2','x2','yy'),L('X',102,36,'X'),L('Y',402,78,'Y')]),
 S(1,[P('x1',{t:'hi'}),P('x2',{t:'ok'}),L('e1',240,40,'A ∩ B = ∅ → f(∅) = ∅',{t:'b'})],'∅'),
 S(2,[P('yy',{t:'hi'}),L('e2',240,226,'f(A) ∩ f(B) = {y}',{t:'bad'})],'∅ ≠ {y}'),
 S(3,[X('e1','e2'),P('x1',{t:''}),P('x2',{t:''}),P('yy',{t:''}),L('e3',240,226,'x ∈ f⁻¹(S∩T) ⇔ f(x) ∈ S and f(x) ∈ T',{t:'ok'})],'option D')]});

/* 24 */{const ch=[1,6,3,8,4,2];
DST.push({title:'GATE 2016: f(n) = f(n/2) even, f(n+5) odd',H:310,code:['n even → n/2,  n odd → n + 5  (same f value)','1 → 6 → 3 → 8 → 4 → 2 → 1  (one group)','5 → 10 → 5: multiples of 5 stay together','5 ke non-multiples ek group, multiples doosra → max |R| = 2'],steps:[
 S(0,[1,2,3,4,5,6,7,8,9,10].map(v=>sb('n'+v,12+(v-1)*50,20,v))),
 S(1,[...ch.map((v,i)=>sb('c'+i,20+i*84,100,v,{t:'hi'})),...ch.slice(1).map((v,i)=>mp('ce'+i,'c'+i,'c'+(i+1),{c:'y'})),A('cb','c5','c0',{arcd:28,c:'y'}),...ch.map(v=>P('n'+v,{t:'hi'}))]),
 S(2,[sb('m0',20,206,5,{t:'ok'}),sb('m1',150,206,10,{t:'ok'}),A('me','m0','m1',{arc:20,c:'ok'}),A('mf','m1','m0',{arcd:20,c:'ok'}),P('n5',{t:'ok'}),P('n10',{t:'ok'}),L('g2',350,222,'7 → 12 → 6,  9 → 14 → 7',{fs:13}),L('g2b',350,240,'→ dono pehle group me',{fs:13})]),
 S(3,[P('n7',{t:'hi'}),P('n9',{t:'hi'}),L('g3',260,296,'2 groups → at most 2 distinct values',{t:'b',fs:15})],'2')]})}

/* 25 */{const r=(i,n,ok)=>[B('n'+i,60,40+i*54,'n = '+n,{w:80,h:38}),B('q'+i,170,40+i*54,'n² = '+n*n,{w:96,h:38,t:ok?'ok':'bad'}),B('w'+i,300,40+i*54,'2n = '+2*n,{w:96,h:38})];
DST.push({title:'GATE 2024: bijections A→B and A×A → A∪B',H:210,code:['A→B bijection ⇒ |A| = |B| = n','|A ∪ B| between n and 2n','A×A → A∪B bijection ⇒ n ≤ n² ≤ 2n','n = 1 ✓ (A = B), n = 2 ✓ (disjoint), n = 3: 9 > 6 ✗'],steps:[
 S(0,[L('t',260,24,'|A| = |B| = n',{t:'b'})]),
 S(1,[P('t',{s:'n ≤ |A ∪ B| ≤ 2n'})]),
 S(2,[P('t',{s:'need n² ≤ 2n'})]),
 S(3,[...r(0,1,1),...r(1,2,1),...r(2,3,0),P('q2',{m:'x'}),P('q0',{m:'ok'}),P('q1',{m:'ok'})],'2 values')]})}

/* ===== Day 4 revisit ===== */
/* 26 */{const all=[];for(let i=1;i<=3;i++)for(let j=1;j<=3;j++)all.push([i,j]);
const g=f=>all.map(([i,j])=>P('m'+i+j,f(i,j)));
DST.push({title:'Day 4: mixed property counting (n = 3)',H:220,code:['diagonal ke 3 cells + 3 off-diagonal pairs {i,j} alag gino','reflexive + antisymmetric: diagonal 1, pair 3 options → 3³ = 27','symmetric + antisymmetric: diagonal 2, pair sirf (0,0) → 2³ = 8','asymmetric: diagonal 0, pair 3 options → 3³ = 27'],steps:[
 S(0,[...MX('m',60,50,3,[]),...all.map(([i,j])=>P('m'+i+j,{v:'',t:i===j?'hi':''})),L('o',250,80,'diagonal = 3 cells',{an:'start',fs:15,t:'b'}),L('o2',250,110,'pairs {i,j} = 3',{an:'start',fs:15})]),
 S(1,[g((i,j)=>i===j?{v:1,t:'ok'}:i<j?{v:'3',t:'hi'}:{v:'',t:'gh'}),P('o',{s:'refl + antisym'}),P('o2',{s:'1 × 3³ = 27'})],'27'),
 S(2,[g((i,j)=>i===j?{v:'2',t:'hi'}:{v:0,t:'gh'}),P('o',{s:'sym + antisym'}),P('o2',{s:'2³ × 1 = 8'})],'8'),
 S(3,[g((i,j)=>i===j?{v:0,t:'gh'}:i<j?{v:'3',t:'hi'}:{v:'',t:'gh'}),P('o',{s:'asymmetric'}),P('o2',{s:'1 × 3³ = 27'})],'27')]})}

/* 27 */{const t=(k,x,y,v,tt)=>B(k,x,y,v,{w:150,h:38,t:tt||''});
DST.push({title:'Day 4: reflexive OR symmetric (n = 3) = 120',H:230,code:['|Refl| = 2^(n²−n) = 2⁶ = 64','|Sym| = 2^(n(n+1)/2) = 2⁶ = 64','|Refl ∩ Sym| = 2^(n(n−1)/2) = 2³ = 8','|Refl ∪ Sym| = 64 + 64 − 8 = 120'],steps:[
 S(0,[G('gr',20,40,250,120,'reflexive',{lt:1}),G('gs',250,40,250,120,'symmetric',{lt:1})]),
 S(0,[t('r',40,90,'64','hi'),L('p1',115,186,'+ 64',{t:'ok',fs:16})]),
 S(1,[t('s',330,90,'64','hi'),L('p2',405,186,'+ 64',{t:'ok',fs:16})]),
 S(2,[B('b',220,90,'8',{w:80,h:38,t:'bad'}),L('p3',260,186,'− 8',{t:'bad',fs:16})]),
 S(3,[L('ans',260,216,'= 120',{fs:20,t:'b'})],'120')]})}

/* 28 */{const R=[[1,2],[2,3],[3,1]];
DST.push({title:'Day 4: R∘R by Boolean matrix product',H:230,code:['R = {(1,2),(2,3),(3,1)}','(R²)[i][k] = OR over j of (M[i][j] AND M[j][k])','row 1 of M: only j = 2;  row 2 of M: only (2,3) → (1,3)','R² = {(1,3), (2,1), (3,2)}'],steps:[
 S(0,[...MX('a',40,50,3,R,{w:36,h:32,g:42}),...MX('b',210,50,3,R,{w:36,h:32,g:42}),...MX('c',380,50,3,[],{w:36,h:32,g:42}),L('x1',180,110,'⊙',{fs:20,t:'b'}),L('x2',350,110,'=',{fs:20,t:'b'})]),
 S(1,[P('a11',{t:'hi'}),P('a12',{t:'hi'}),P('a13',{t:'hi'}),P('b13',{t:'hi'}),P('b23',{t:'hi'}),P('b33',{t:'hi'})]),
 S(2,[P('a12',{t:'ok'}),P('b23',{t:'ok'}),P('c13',{v:1,t:'ok'})],'(1,3)'),
 S(3,[P('a11',{t:''}),P('a12',{t:''}),P('a13',{t:''}),P('b13',{t:''}),P('b23',{t:''}),P('b33',{t:''}),P('c13',{t:''}),P('c21',{v:1,t:'ok'}),P('c32',{v:1,t:'ok'})],'R² = {(1,3),(2,1),(3,2)}')]})}

/* 29 */{const R=[[1,2],[2,3],[3,1]];
DST.push({title:'Day 4: cycle 1→2→3→1, closure = all 9 pairs',H:230,code:['R⁺ = R ∪ R² ∪ R³','R:  1→2, 2→3, 3→1','R²: (1,3), (2,1), (3,2)','R³: (1,1), (2,2), (3,3)  (ghoom ke wapas)','total 3 + 3 + 3 = 9'],steps:[
 S(0,[...MX('m',70,50,3,R),L('o',290,90,'|R⁺| = 3',{an:'start',fs:16,t:'b'})]),
 S(1,[P('m12',{t:'ok'}),P('m23',{t:'ok'}),P('m31',{t:'ok'})]),
 S(2,[P('m13',{v:1,t:'hi'}),P('m21',{v:1,t:'hi'}),P('m32',{v:1,t:'hi'}),P('o',{s:'|R⁺| = 6'})]),
 S(3,[P('m11',{v:1,t:'fr'}),P('m22',{v:1,t:'fr'}),P('m33',{v:1,t:'fr'}),P('o',{s:'|R⁺| = 6 + 3'})]),
 S(4,[P('o',{s:'|R⁺| = 9'})],'9')]})}

/* 30 */{const col=(pre,x,vals,dy)=>vals.map((v,i)=>sb(pre+v,x,30+i*(dy||52),v));
DST.push({title:'GATE 2004: R₁R₂ from A to C',H:280,code:['R₁: x ∈ A → y ∈ B if 3 | (x + y)','R₂: y ∈ B → z ∈ C if y + z even and 3 ∤ (y + z)','R₁R₂: x → y → z','= {(1,2), (3,2), (3,4), (5,4), (7,2)}'],steps:[
 S(0,[...col('A',40,[1,3,5,7]),...col('B',238,[2,4,6,8]),...col('C',436,[1,2,3,4]),L('la',62,250,'A'),L('lb',260,250,'B'),L('lc',458,250,'C')]),
 S(0,[mp('r12','A1','B2'),mp('r18','A1','B8'),mp('r36','A3','B6'),mp('r54','A5','B4'),mp('r72','A7','B2'),mp('r78','A7','B8')]),
 S(1,[mp('s22','B2','C2',{c:'y'}),mp('s44','B4','C4',{c:'y'}),mp('s62','B6','C2',{c:'y'}),mp('s64','B6','C4',{c:'y'}),mp('s82','B8','C2',{c:'y'}),P('C1',{t:'gh'}),P('C3',{t:'gh'})]),
 S(2,[P('A3',{t:'hi'}),P('r36',{c:'ok'}),P('s62',{c:'ok'}),P('s64',{c:'ok'}),P('C2',{t:'ok'}),P('C4',{t:'ok'})],'(3,2), (3,4)'),
 S(3,[P('A3',{t:'ok'}),P('A1',{t:'ok'}),P('A5',{t:'ok'}),P('A7',{t:'ok'}),P('r36',{c:''}),P('s62',{c:'y'}),P('s64',{c:'y'})],'{(1,2),(3,2),(3,4),(5,4),(7,2)} → C')]})}

/* 31 */{const pos={1:[20,80],2:[130,80],3:[240,80],4:[350,80],5:[460,80]};const nd=v=>sb('v'+v,pos[v][0],pos[v][1],v,{w:48,h:40});
DST.push({title:'GATE 1989: transitive closure = reachability',H:215,code:['R = {(1,2),(2,3),(3,4),(5,4)} on {1..5}','1 se: 2, 3, 4 pahunch → (1,3), (1,4) naye','2 se: 3, 4 → (2,4) naya','3 → 4, 5 → 4, 4 se kahin nahi','R⁺ me 4 + 3 = 7 pairs'],steps:[
 S(0,[1,2,3,4,5].map(nd).concat([mp('e12','v1','v2'),mp('e23','v2','v3'),mp('e34','v3','v4'),A('e54','v5','v4',{hz:1})])),
 S(1,[P('v1',{t:'hi'}),A('n13','v1','v3',{arc:40,c:'ok',ds:1}),A('n14','v1','v4',{arc:70,c:'ok',ds:1})],'+ (1,3), (1,4)'),
 S(2,[P('v1',{t:''}),P('v2',{t:'hi'}),A('n24','v2','v4',{arcd:50,c:'ok',ds:1})],'+ (2,4)'),
 S(3,[P('v2',{t:''}),P('v5',{t:'gh'}),P('v4',{t:'gh'})]),
 S(4,[L('r',260,200,'4 + 3 = 7 pairs',{fs:17,t:'b'})],'7 pairs')]})}

/* 32 */{const pos={1:[60,80],2:[230,80],3:[400,80]};const nd=v=>sb('v'+v,pos[v][0],pos[v][1],v,{w:48,h:40});
DST.push({title:'Day 4: closure ka order matter karta hai',H:250,code:['R = {(1,2), (3,2)}','transitive closure: koi naya pair nahi (2 se aage kuch nahi)','phir symmetric: (2,1), (2,3) add → 1→2→3 par (1,3) nahi ✗','sahi order: pehle symmetric, phir transitive → (1,3), (3,1) bhi'],steps:[
 S(0,[nd(1),nd(2),nd(3),A('a12','v1','v2',{hz:1,oy:-7}),A('a32','v3','v2',{hz:1,oy:-7})]),
 S(1,[L('t1',260,40,'R⁺ = R (no change)',{t:'b'})]),
 S(2,[A('a21','v2','v1',{hz:1,oy:7,c:'y'}),A('a23','v2','v3',{hz:1,oy:7,c:'y'}),P('t1',{s:'+ symmetric → (1,2),(2,3) but no (1,3)',t:'bad'}),P('v1',{t:'bad'}),P('v3',{t:'bad',sh:1})],'not transitive'),
 S(3,[P('t1',{s:'symmetric first, then transitive',t:'ok'}),P('v1',{t:'ok'}),P('v3',{t:'ok'}),A('a13','v1','v3',{arcd:50,c:'ok'}),A('a31','v3','v1',{arcd:80,c:'ok'})],'+ (1,3), (3,1) (+ (1,1),(2,2),(3,3))')]})}

/* 33 */{const col=(pre,x,vals)=>vals.map((v,i)=>sb(pre+v,x,40+i*60,v));
DST.push({title:'Day 4: f∘g one-one ⇒ g one-one, f free',H:260,code:['g: A → B, f: B → C, (f∘g)(x) = f(g(x))','g: 1→x, 2→y (one-one)','f: x→p, y→q, z→q  (f one-one NAHI: y, z → q)','f∘g: 1→p, 2→q → one-one! sirf andar wala (g) pakka one-one'],steps:[
 S(0,[...col('A',40,['1','2']),...col('B',238,['x','y','z']),...col('C',436,['p','q','r']),L('la',62,236,'A'),L('lb',260,236,'B'),L('lc',458,236,'C')]),
 S(1,[mp('g1','A1','Bx'),mp('g2','A2','By')]),
 S(2,[mp('f1','Bx','Cp'),mp('f2','By','Cq'),mp('f3','Bz','Cq',{c:'bad'}),P('Cq',{t:'bad'}),P('Cr',{t:'gh'})],'f not one-one, not onto'),
 S(3,[P('Cq',{t:'ok'}),P('Cp',{t:'ok'}),P('g1',{c:'ok'}),P('g2',{c:'ok'}),P('f1',{c:'ok'}),P('f2',{c:'ok'}),P('f3',{c:'mu'})],'f∘g one-one; g one-one; f need not be')]})}

/* 34 */{const xs=[30,124,218,312,406];
DST.push({title:'GATE 2014: f(f(i)) = i → swaps + fixed points',H:250,code:['f(f(i)) = i: har i ya khud pe (fixed) ya kisi j se swap','swap pairs me aate hain → elements 2-2 karke','domain {0..2014}: 2015 elements (odd) → ek fixed point pakka (Q)','f(f(i)) = i ⇒ har i kisi ka image → onto (R); swap(0,1) se P galat'],steps:[
 S(0,[0,1,2,3,4].map((v,i)=>sb('n'+v,xs[i],110,v,{w:56,h:40})).concat([L('t',260,40,'small version: {0, 1, 2, 3, 4}',{t:'b'})])),
 S(1,[A('s01','n0','n1',{arc:36,c:'y'}),A('s10','n1','n0',{arcd:36,c:'y'}),P('n0',{t:'hi'}),P('n1',{t:'hi'})]),
 S(2,[A('s23','n2','n3',{arc:36,c:'y'}),A('s32','n3','n2',{arcd:36,c:'y'}),P('n2',{t:'hi'}),P('n3',{t:'hi'})]),
 S(2,[P('n4',{t:'ok',m:'ok'}),L('fx',340,212,'4 akela → f(4) = 4',{t:'ok'})],'odd size → fixed point'),
 S(3,[L('ans',260,238,'Q and R true, P false (B)',{fs:15,t:'b'})],'Only Q and R')]})}

/* 35 */{const t=(k,y,s,v)=>[B(k,30,y,s,{w:300,h:38}),B(k+'v',360,y,v,{w:90,h:38,t:'ok'})];
DST.push({title:'Day 4: involutions on {1,2,3,4} = 10',H:240,code:['involution = sirf fixed points + swaps','0 swaps: identity → 1','1 swap: C(4,2) = 6','2 swaps: {12|34}, {13|24}, {14|23} → 3','total = 10'],steps:[
 S(0,[L('h',260,24,'f(f(x)) = x on 4 elements',{t:'b'})]),
 S(1,t('a',50,'0 swaps (identity)','1')),
 S(2,t('b',100,'1 swap: choose 2 of 4','6')),
 S(3,t('c',150,'2 swaps: 12|34, 13|24, 14|23','3')),
 S(4,[L('r',405,220,'= 10',{fs:20,t:'b'})],'10')]})}

/* 36 */{const A_=['1','2','3','4'],fv={1:'p',2:'p',3:'q',4:'r'};
DST.push({title:'GATE 2023: classes of "same f-value" ↔ B',H:270,code:['f: A → B onto, a ∼ a′ ⇔ f(a) = f(a′)','class = ek pre-image: [1] = {1, 2}, [3] = {3}, [4] = {4}','F([x]) = f(x): well-defined (class ke andar sabka f same)','one-one + onto → F bijection (B, C, D)'],steps:[
 S(0,[...A_.map((v,i)=>sb('a'+v,40,30+i*54,v)),...['p','q','r'].map((v,i)=>sb('b'+v,436,50+i*64,v)),...A_.map(v=>mp('f'+v,'a'+v,'b'+fv[v]))]),
 S(1,[G('g12',24,20,76,108,'',{}),G('g3',24,128,76,54,'',{}),G('g4',24,182,76,54,'',{}),P('a1',{t:'hi'}),P('a2',{t:'hi'})]),
 S(2,[X('f1','f2','f3','f4'),B('c1',220,52,'[1]',{w:64,h:36,t:'hi'}),B('c3',220,128,'[3]',{w:64,h:36,t:'hi'}),B('c4',220,192,'[4]',{w:64,h:36,t:'hi'}),mp('F1','c1','bp',{c:'ok'}),mp('F3','c3','bq',{c:'ok'}),mp('F4','c4','br',{c:'ok'})]),
 S(3,[P('bp',{t:'ok'}),P('bq',{t:'ok'}),P('br',{t:'ok'})],'F is a bijection → B, C, D')]})}

/* 37 */{const r=(k,y,s,v,tt)=>[B(k,20,y,s,{w:300,h:36}),B(k+'v',340,y,v,{w:150,h:36,t:tt||''})];
DST.push({title:'GATE 2006: symmetric difference identities',H:270,code:['Δ = exactly one of the two sets','I. P Δ (Q ∩ R) = (P Δ Q) ∩ (P Δ R) ?','try P = Q = {1}, R = ∅','II. P ∩ (Q Δ R) = (P ∩ Q) Δ (P ∩ R): AND over XOR → true'],steps:[
 S(0,[L('h',260,24,'P = {1},  Q = {1},  R = ∅',{t:'b'})]),
 S(1,r('l',50,'LHS: P Δ (Q ∩ R) = {1} Δ ∅','{1}','hi')),
 S(2,[...r('m',100,'P Δ Q = ∅,  P Δ R = {1}','∅ and {1}',''),...r('n',150,'RHS: ∅ ∩ {1}','∅','hi')]),
 S(2,[P('lv',{t:'bad'}),P('nv',{t:'bad',sh:1})],'I false'),
 S(3,[...r('o',210,'II: element-wise AND/XOR','always equal','ok')],'II only (B)')]})}

/* 38 */{const S5=[[1],[1,1],[1,3,1],[1,7,6,1],[1,15,25,10,1]];const cx=k=>90+(k-1)*66,cy=n=>34+(n-1)*44;
DST.push({title:'Day 4: S(5,3) = 25 equivalence relations with 3 classes',H:270,code:['S(n,k) = k·S(n−1,k) + S(n−1,k−1)','S(5,3) = 3·S(4,3) + S(4,2) = 3·6 + 7 = 25','check by class sizes: 3+1+1 → C(5,3) = 10','2+2+1 → 5 · C(4,2) / 2 = 15  → total 25'],steps:[
 S(0,[...[1,2,3,4].flatMap(n=>[L('rn'+n,70,cy(n)+22,'n = '+n,{an:'end',t:'b'}),...S5[n-1].map((v,k)=>B('s'+n+(k+1),cx(k+1),cy(n),v,{w:52,h:34}))]),L('rn5',70,cy(5)+22,'n = 5',{an:'end',t:'b'})]),
 S(1,[P('s43',{t:'hi'}),P('s42',{t:'hi'}),B('s53',cx(3),cy(5),25,{w:52,h:34,t:'ok'})],'3·6 + 7 = 25'),
 S(2,[P('s43',{t:''}),P('s42',{t:''}),L('c1',420,cy(2)+22,'3+1+1: 10',{an:'start'})]),
 S(3,[L('c2',420,cy(3)+22,'2+2+1: 15',{an:'start'}),L('c3',420,cy(4)+22,'total 25',{an:'start',t:'ok'})],'25')]})}

/* ===== Day 7 revisit ===== */
const T8=(k,y,s,t,fs,x,an)=>L(k,x||260,y,s,{t:t||'b',fs:fs||14,an:an||'middle'});
/* 8 region strip: membership rows for A, B, C */
const RG=['–','C','B','BC','A','AC','AB','ABC'];
const reg=(y)=>RG.map((s,i)=>B('rg'+i,14+i*62,y,s,{w:56,h:34,fs:14}));
const mark=(f,t)=>RG.map((s,i)=>P('rg'+i,{t:f(s==='–'?'':s)?t:'',dm:f(s==='–'?'':s)?0:1}));
/* 39 */DST.push({title:'Day 7: A Δ B Δ C = odd sets wale elements',H:210,code:['har element 8 me se ek region me hota hai','A Δ B: exactly ek (A ya B)','(A Δ B) Δ C: us pe C ka XOR','result: 1 ya 3 sets wale regions'],steps:[
 S(0,[reg(60),T8('h',36,'region = element kaun-kaun se sets me hai')]),
 S(1,[mark(s=>s.includes('A')!==s.includes('B'),'hi'),T8('m',130,'A Δ B: A, AC, B, BC')]),
 S(2,[mark(s=>(s.includes('A')!==s.includes('B'))!==s.includes('C'),'ok'),P('m',{s:'+ C ka XOR: A, B, C, ABC',t:'ok'})]),
 S(3,[T8('m2',166,'isliye Δ associative hai, aur A Δ A = ∅'),T8('m3',192,'(P(S), Δ) abelian group')],'odd count')]});
/* 40 */DST.push({title:'Day 7: |A Δ B Δ C| region wise = 20',H:230,code:['|A| = 10, |B| = 12, |C| = 14','AB 4, BC 5, AC 3, ABC 2','sirf A = 10 − 4 − 3 + 2 = 5','odd regions jodo'],steps:[
 S(1,[reg(60),B('v7',14+7*62,104,2,{w:56,h:34,t:'fr'})],'beech se shuru'),
 S(1,[B('v6',14+6*62,104,2,{w:56,h:34,t:'fr'}),B('v5',14+5*62,104,1,{w:56,h:34,t:'fr'}),B('v3',14+3*62,104,3,{w:56,h:34,t:'fr'}),T8('m',36,'sirf do sets: 4 − 2, 3 − 2, 5 − 2')]),
 S(2,[B('v4',14+4*62,104,5,{w:56,h:34,t:'fr'}),B('v2',14+2*62,104,5,{w:56,h:34,t:'fr'}),B('v1',14+62,104,8,{w:56,h:34,t:'fr'}),P('m',{s:'sirf ek set: 5, 5, 8'})]),
 S(3,[[1,2,4,7].map(i=>[P('rg'+i,{t:'ok'}),P('v'+i,{t:'fr ok'})]),T8('r',176,'8 + 5 + 5 + 2 = 20','ok',17),T8('r2',206,'formula: 36 − 2·12 + 4·2 = 20 ✓')],'20')]});
/* 41 */DST.push({title:'Day 7: (A, B, C) ki ginti = (allowed regions)ⁿ',H:230,code:['har element apna region khud chunta hai','A ∩ B ∩ C = ∅ → ABC mana → 7ⁿ','A ⊆ B ⊆ C → sirf –, C, BC, ABC → 4ⁿ','pairwise disjoint → –, A, B, C → 4ⁿ'],steps:[
 S(0,[reg(50),T8('m',120,'koi condition nahi: 8ⁿ')],'8ⁿ'),
 S(1,[mark(s=>s!=='ABC','ok'),P('rg7',{t:'bad',dm:0}),P('m',{s:'7 allowed → n = 3: 7³ = 343'})],'343'),
 S(2,[mark(s=>['','C','BC','ABC'].includes(s),'ok'),P('m',{s:'4 allowed → n = 3: 4³ = 64'})],'64'),
 S(3,[mark(s=>s.length<2,'ok'),P('m',{s:'4 allowed → 4ⁿ'})],'4ⁿ')]});
/* 42 */{const r=[[0,0,0],[0,0,1],[0,1,0],[0,1,1],[1,0,0],[1,0,1],[1,1,0],[1,1,1]],X=[70,118,166,250,370],hd_=['A','B','C','(A−B)−C','(A−C)−(B−C)'],w=[42,42,42,104,130];
 DST.push({title:'GATE 2005: (A − B) − C = (A − C) − (B − C)',H:330,code:['0/1 = element set me hai ya nahi','X = A AND NOT B AND NOT C','Y = (A AND NOT C) AND NOT (B AND NOT C)','aathon rows same → X = Y (A)'],steps:[
 S(0,[hd_.map((s,j)=>B('h'+j,X[j],14,s,{w:w[j],h:28,t:'hd',fs:13})),r.map((v,i)=>v.map((z,j)=>B('c'+i+j,X[j],46+i*33,z,{w:42,h:28,fs:14})))]),
 S(1,r.map(([a,b,c],i)=>{const z=+(a&&!b&&!c);return B('x'+i,X[3],46+i*33,z,{w:104,h:28,fs:14,t:z?'ok':'fr'})})),
 S(2,r.map(([a,b,c],i)=>{const z=+((a&&!c)&&!(b&&!c));return B('y'+i,X[4],46+i*33,z,{w:130,h:28,fs:14,t:z?'ok':'fr'})})),
 S(3,[T8('m',322,'har row me X = Y','ok')],'(A) X = Y')]})}
/* 43 */DST.push({title:"GATE 2008: (P∩Q∩R) ∪ (P'∩Q∩R) ∪ Q' ∪ R' = U",H:220,code:['regions: kaun P, Q, R me hai',"P∩Q∩R aur P'∩Q∩R milke = Q∩R","Q' ∪ R' = (Q∩R)'",'union = U → option (D)'],steps:[
 S(0,[['–','R','Q','QR','P','PR','PQ','PQR'].map((s,i)=>B('rg'+i,14+i*62,60,s,{w:56,h:34,fs:14}))]),
 S(1,[P('rg7',{t:'hi'}),P('rg3',{t:'hi'}),T8('m',130,'Q ∩ R: PQR aur QR')]),
 S(2,[[0,1,2,4,5,6].map(i=>P('rg'+i,{t:'ok'})),P('m',{s:"Q' ∪ R': baaki saare regions",t:'ok'})]),
 S(3,[T8('m2',170,'8 ke 8 regions aa gaye → U','ok',16)],'U (D)')]});
/* 44 */DST.push({title:'GATE 2006: functions Z → E, E = P(X × Y)',H:262,code:['|W| = |X × Y| = xy','|E| = 2^(xy)','functions Z → E = |E|^|Z|','= 2^(xyz) → option (D)'],steps:[
 S(0,[[0,1].flatMap(i=>[0,1,2].map(j=>B('w'+i+j,40+j*50,50+i*44,['x₁','x₂'][i]+'y'+'₁₂₃'[j],{w:46,h:36,fs:12}))),L('lw',112,34,'x = 2, y = 3: 6 pairs',{t:'b',fs:13})]),
 S(1,[B('e',230,62,'2⁶ = 64 subsets',{w:150,h:44,fs:15,t:'hi'}),A('a1','w12','e',{hz:1})]),
 S(2,[[0,1].map(i=>[B('z'+i,60+i*200,170,'z'+'₁₂'[i],{w:50,h:36}),B('f'+i,130+i*200,170,'64',{w:60,h:36,t:'fr'}),A('g'+i,'z'+i,'f'+i,{hz:1})]),T8('m',232,'z = 2: 64 × 64 = 2¹²')]),
 S(3,[P('m',{s:'2^(xyz) = 2^(2·3·2) = 2¹² ✓',t:'ok'})],'(D)')]});
/* 45 */DST.push({title:'Day 7: f(f(x)) = f(x) wale functions (n = 3) = 10',H:270,code:['range ke elements fixed points hote hain','baaki elements range me kahin bhi','k fixed: C(3, k) · k^(3−k)','3 + 6 + 1 = 10'],steps:[
 S(0,[[1,2,3].map(i=>B('n'+i,90+i*90,90,i,{w:46,h:46,rx:23})),P('n2',{t:'ok'}),A('l2','n2','n2',{arc:34,c:'ok',ox:-12,tx:12}),T8('m',180,'example: range = {2}')]),
 S(1,[A('a1','n1','n2',{c:'y',hz:1}),A('a3','n3','n2',{c:'y',hz:1}),P('m',{s:'k = 1: range choose 3 tareeke, baaki forced → 3'})],'3'),
 S(2,[X('a1'),P('n1',{t:'ok'}),A('l1','n1','n1',{arc:34,c:'ok',ox:-12,tx:12}),P('m',{s:'k = 2: C(3,2) = 3, bacha element 2 jagah → 6'})],'3 + 6'),
 S(2,[X('a3'),P('n3',{t:'ok'}),A('l3','n3','n3',{arc:34,c:'ok',ox:-12,tx:12}),P('m',{s:'k = 3: identity → 1'})],'3 + 6 + 1'),
 S(3,[T8('r',226,'total 10','ok',17)],'10')]});
/* 46 */{const v=[1,1,2,3,3,3,4,5];DST.push({title:'Day 7: non-decreasing functions = stars and bars',H:240,code:['f(1) ≤ f(2) ≤ f(3) ≤ f(4), values 1..5','sirf kitni baar kaunsi value aayi ye matter karta hai','4 stars, 4 bars (5 dabbe)','C(8, 4) = 70'],steps:[
 S(0,[[2,2,3,5].map((z,i)=>B('f'+i,120+i*74,30,z,{w:60,h:38,a:'f('+(i+1)+')'}))]),
 S(1,[[1,2,3,4,5].map((z,i)=>B('b'+i,40+i*90,120,['','★★','★','','★'][i],{w:80,h:38,a:'value '+z,t:'fr'}))]),
 S(2,[T8('m',206,'| ★★ | ★ | | ★  → 8 jagah me 4 stars')]),
 S(3,[T8('r',232,'C(8, 4) = 70 (strict: C(5, 4) = 5)','ok',15)],'70')]})}
/* 47 */{const m=(M,t)=>M.map((r,i)=>r.map((z,j)=>cell('m'+i+j,70+j*50,50+i*42,z,{t:z?(t||'ok'):'fr'})));
DST.push({title:'GATE 1995: symmetric + transitive ⇏ reflexive',H:232,code:['R = {(1,1), (1,2), (2,1), (2,2)} on {1, 2, 3}','symmetric ✓, transitive ✓','(3, 3) nahi hai → reflexive ✗','ginti: B(n + 1) = 2, 5, 15'],steps:[
 S(0,[m([[1,1,0],[1,1,0],[0,0,0]]),[1,2,3].map(i=>[L('r'+i,56,50+(i-1)*42+22,i,{t:'b'}),L('c'+i,92+(i-1)*50,40,i,{t:'b'})])]),
 S(1,[T8('m1',80,'symmetric ✓','ok',14,380),T8('m2',106,'transitive ✓','ok',14,380)]),
 S(2,[P('m22',{t:'bad',sh:1}),T8('m3',132,'3 akela hai → (3,3) nahi','bad',13,370)]),
 S(3,[T8('m4',206,'3 "bahar" + {1, 2} pe equivalence. n = 3 → 5 + 6 + 3 + 1 = 15','ok',13)],'(D) None')]})}
/* 48 */{const pm=[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]];
DST.push({title:'GATE 2006: min(π(A)) = min(π(B)) ki ginti',H:300,code:['n = 3, A = {1, 2}, B = {2, 3}, A ∩ B = {2}','A ∪ B me sabse chhoti image kis element ki?','wo A ∩ B me ho tabhi dono min barabar','n! · |A ∩ B| / |A ∪ B| = 6 · 1/3 = 2'],steps:[
 S(0,[['π(1)','π(2)','π(3)','min A','min B'].map((s,j)=>B('h'+j,90+j*70,12,s,{w:62,h:28,t:'hd',fs:13})),pm.map((p,i)=>p.map((z,j)=>B('p'+i+j,90+j*70,44+i*36,z,{w:62,h:30,fs:14})))]),
 S(1,pm.map((p,i)=>[B('a'+i,300,44+i*36,Math.min(p[0],p[1]),{w:62,h:30,fs:14,t:'fr'}),B('b'+i,370,44+i*36,Math.min(p[1],p[2]),{w:62,h:30,fs:14,t:'fr'})])),
 S(2,pm.map((p,i)=>{const ok=Math.min(p[0],p[1])===Math.min(p[1],p[2]);return [P('a'+i,{t:ok?'ok':'bad'}),P('b'+i,{t:ok?'ok':'bad'}),ok?P('p'+i+'1',{t:'hi'}):null]}),'π(2) = 1 hona chahiye'),
 S(3,[T8('m',284,'2 permutations = 3!·1/3 → option (C)','ok',15)],'(C)')]})}
/* 49 */{const nd=(k,x,y,s)=>B(k,x,y,s,{w:60,h:36,fs:15});
DST.push({title:'GATE 2025 Set 2: f ≼ g (pointwise ≤) = lattice',H:290,code:['n = 2: functions 00, 01, 10, 11','f ≼ g ⇔ har x pe f(x) ≤ g(x)','partial order: reflexive, antisymmetric, transitive ✓','meet = min, join = max → lattice ✓; symmetric ✗'],steps:[
 S(0,[nd('b',230,220,'00'),nd('l',110,130,'01'),nd('r',350,130,'10'),nd('t',230,40,'11')]),
 S(1,[['b','l'],['b','r'],['l','t'],['r','t']].map(([u,v])=>A('e'+u+v,u,v,{v:1,c:'mu nm'}))),
 S(2,[P('l',{t:'hi'}),P('r',{t:'hi'}),T8('m',280,'01 aur 10 comparable nahi: partial order, total nahi')]),
 S(3,[P('t',{t:'ok'}),P('b',{t:'ok'}),P('m',{s:'join(01, 10) = 11, meet = 00 → lattice'})],'B, C')]})}
/* 50 */{const x=i=>20+i*41;DST.push({title:'Day 7: R₁ ∩ R₂ ke classes (mod 2 aur mod 3)',H:240,code:['R₁: a ≡ b (mod 2) → 2 classes','R₂: a ≡ b (mod 3) → 3 classes','R₁ ∩ R₂: dono same → a ≡ b (mod 6)','classes = non-empty intersections = 6'],steps:[
 S(0,[[...Array(12)].map((_,i)=>B('n'+i,x(i),40,i,{w:37,h:34,fs:14,t:i%2?'hi':''})),L('l1',20,30,'mod 2',{an:'start',fs:12})]),
 S(1,[[...Array(12)].map((_,i)=>B('m'+i,x(i),96,i,{w:37,h:34,fs:14,t:['','hi','ok'][i%3]})),L('l2',20,90,'mod 3',{an:'start',fs:12})]),
 S(2,[[...Array(12)].map((_,i)=>P('n'+i,{t:i%6===1?'ok':''})),[...Array(12)].map((_,i)=>P('m'+i,{t:i%6===1?'ok':''})),T8('m',160,'1 aur 7: dono me saath → ek class {1, 7}')]),
 S(3,[T8('r',200,'{0,6} {1,7} {2,8} {3,9} {4,10} {5,11} → 6 classes','ok')],'6')]})}

BVD.add("dm-sets",[["Sets", 0, 7], ["Relations", 7, 14], ["Equivalence relations", 14, 18], ["Functions", 18, 25], ["Day 4 revisit", 25, 38], ["Day 7 revisit", 38, 50]],DST);
})(BVD.h);
