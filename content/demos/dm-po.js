/* demos for dm-po */
(function({S,B,A,L,G,K,P,X,row,TT,VALID,tf}){
/* groups: [["Posets & Hasse diagram",0,9],["Lattices",9,17],["Boolean lattice",17,21]] */
/* Day 5 · Posets and lattices demos */
const DPO=[];
/* node map {key:[cx,y,label]}, edges [[low,high]] */
const hn=(m,o)=>{o=o||{};const w=o.w||46;return Object.keys(m).map(k=>B('n'+k,Math.round(m[k][0]-w/2),m[k][1],m[k][2]!=null?m[k][2]:k,{w,h:o.h||32,fs:o.fs||15,t:(o.hl||{})[k]||''}))};
const he=(es,c)=>es.map(([a,b])=>A('e'+a+'_'+b,'n'+a,'n'+b,{v:1,c:c||'mu'}));
const hl=(ks,t,o)=>ks.map(k=>P('n'+k,Object.assign({t},o||{})));
const txt=(k,y,s,t,fs)=>L(k,260,y,s,{t:t||'b',fs:fs||15});
const D12={1:[200,250],2:[130,180],3:[270,180],4:[130,110],6:[270,110],12:[200,40]},E12=[[1,2],[1,3],[2,4],[2,6],[3,6],[4,12],[6,12]];

/* 1 properties matrix */{const ok=(i,j)=>j%i===0,el=[1,2,3,4],x=j=>170+j*52,y=i=>40+i*46;
 DPO.push({title:'Partial order check: divides on {1, 2, 3, 4}',H:290,code:['matrix: 1 agar i | j','reflexive: diagonal saare 1','antisymmetric: (i, j) aur (j, i) dono 1 nahi','transitive: 1|2, 2|4 → 1|4 bhi','teeno ✓ → partial order'],steps:[
  S(0,[el.map((v,i)=>[L('r'+i,150,y(i)+24,v,{t:'b'}),L('c'+i,x(i)+23,30,v,{t:'b'})]),el.map((a,i)=>el.map((b,j)=>B('m'+i+j,x(j),y(i),ok(a,b)?1:0,{w:46,h:38,t:ok(a,b)?'fr':'gh'})))]),
  S(1,[el.map((_,i)=>P('m'+i+i,{t:'ok'})),txt('t',260,'reflexive ✓ (1 1 1 1)','ok')],'R ✓'),
  S(2,[el.map((_,i)=>P('m'+i+i,{t:'fr'})),P('m01',{t:'hi'}),P('m10',{t:'bad'}),P('t',{s:'(1, 2) = 1 toh (2, 1) = 0 … antisymmetric ✓'})],'R, A ✓'),
  S(3,[P('m10',{t:'gh'}),P('m01',{t:'ok'}),P('m13',{t:'ok'}),P('m03',{t:'hi'}),P('t',{s:'1 | 2 aur 2 | 4 → 1 | 4 ✓ transitive'})],'R, A, T ✓'),
  S(4,[P('m23',{t:'bad'}),P('m32',{t:'bad'}),P('t',{s:'3 aur 4 incomparable (dono 0) → total order nahi'})],'partial order')]})}

/* 2 Hasse build */{const all=[[1,4],[1,6],[1,12],[2,12],[3,12]];
 DPO.push({title:'Hasse diagram banao: D₁₂',H:310,code:['{1, 2, 3, 4, 6, 12}, a ≤ b iff a | b','saari relations (self loops chhod ke)','transitive edges hatao: beech me koi ho toh','bache hue = cover relations','7 edges'],steps:[
  S(0,hn(D12)),
  S(1,[he(E12),he(all,'bad')],'12 edges'),
  S(2,[X('e1_4'),L('c',400,60,'1 – 4: beech me 2',{t:'bad'})],'11'),
  S(2,[X('e1_6'),P('c',{s:'1 – 6: beech me 2, 3'})],'10'),
  S(2,[X('e1_12','e2_12','e3_12'),P('c',{s:'1-12, 2-12, 3-12 bhi'})],'7'),
  S([3,4],P('c',{s:'sirf covers bache',t:'ok'}),'7 edges')]})}

/* 3 GATE 1996 */{const m={2:[180,240],3:[340,240],6:[260,170],12:[260,100],24:[260,30]};
 DPO.push({title:'GATE 1996: {2, 3, 6, 12, 24} Hasse edges → 4',H:290,code:['divisibility, 9 strict pairs','2 | 12 ke beech 6 → edge nahi','covers: 2-6, 3-6, 6-12, 12-24'],steps:[
  S(0,hn(m)),S(0,[he([[2,6],[3,6],[6,12],[12,24]]),he([[2,12],[3,12],[2,24],[3,24],[6,24]],'bad')],'9 pairs'),
  S(1,X('e2_12','e3_12','e2_24','e3_24','e6_24'),'4'),
  S(2,[['2_6','3_6','6_12','12_24'].map(e=>P('e'+e,{c:'ok'})),L('c',410,130,'4 edges',{t:'ok',fs:17})],'4')]})}

/* 4 power set */{const m={o:[260,250,'∅'],a:[120,180,'{a}'],b:[260,180,'{b}'],c:[400,180,'{c}'],ab:[120,110,'{a,b}'],ac:[260,110,'{a,c}'],bc:[400,110,'{b,c}'],abc:[260,40,'{a,b,c}']};const e=[['o','a'],['o','b'],['o','c'],['a','ab'],['a','ac'],['b','ab'],['b','bc'],['c','ac'],['c','bc'],['ab','abc'],['ac','abc'],['bc','abc']];
 DPO.push({title:'(P({a, b, c}), ⊆): cube wala Hasse diagram',H:310,code:['level = subset ka size','upar jaane pe ek element judta hai','edges = n · 2^(n−1) = 3 · 4 = 12','sabse bada antichain = C(3, 1) = 3','longest chain = n + 1 = 4'],steps:[
  S(0,hn(m,{w:78})),S(1,he(e),'12 edges'),S(2,L('c',70,40,'3 · 2² = 12',{t:'b',fs:15}),'12'),
  S(3,[hl(['a','b','c'],'hi'),P('c',{s:'antichain: 3'})],'3'),
  S(4,[hl(['a','b','c'],''),hl(['o','a','ab','abc'],'ok'),[['o','a'],['a','ab'],['ab','abc']].map(([x,y])=>P('e'+x+'_'+y,{c:'ok'})),P('c',{s:'chain: 4'})],'4')]})}

/* 5 maximal vs greatest */{const m={2:[120,230],3:[260,230],5:[400,230],4:[60,130],6:[200,130],10:[330,130]},e=[[2,4],[2,6],[3,6],[2,10],[5,10]];
 DPO.push({title:'Maximal vs greatest: {2, 3, 4, 5, 6, 10}',H:300,code:['divisibility','maximal: upar koi nahi','greatest: SABSE upar, sab usse neeche','minimal: neeche koi nahi; least: sabse neeche'],steps:[
  S(0,[hn(m),he(e)]),S(1,[hl([4,6,10],'hi'),txt('c',50,'maximal = 4, 6, 10')],'3 maximal'),
  S(2,[P('c',{s:'4 aur 6 incomparable → greatest NAHI hai',t:'bad'})],'greatest: none'),
  S(3,[hl([4,6,10],''),hl([2,3,5],'ok'),P('c',{s:'minimal = 2, 3, 5 → least bhi nahi',t:'b'})],'3 minimal'),
  S(3,[B('n1',237,268,1,{w:46,h:28,t:'hi',fs:15}),P('c',{s:'1 jodo → wo least ban jaayega',t:'ok'})],'least = 1')]})}

/* 6 LUB */{DPO.push({title:'LUB / GLB kaise nikaale: D₁₂ me {4, 6}',H:310,code:['upper bounds: dono se upar','unme sabse chhota (least) = LUB','lower bounds: dono se neeche','unme sabse bada = GLB','Dₙ me: LUB = LCM, GLB = GCD'],steps:[
  S(0,[hn(D12),he(E12),hl([4,6],'hi')]),
  S([0,1],[hl([12],'ok',{m:'ok'}),L('c',410,60,'UB = {12} → LUB 12',{t:'ok'})],'4 ∨ 6 = 12'),
  S(2,[hl([2,1],'fr'),L('d',410,250,'LB = {1, 2}',{t:'b'})]),
  S(3,[hl([2],'ok',{m:'ok'}),P('d',{s:'bada wala 2 → GLB 2',t:'ok'})],'4 ∧ 6 = 2'),
  S(4,L('r',410,150,'LCM 12, GCD 2 ✓',{t:'ok'}),'12, 2')]})}

/* 7 chain antichain */{const lv={1:1,2:2,3:2,4:3,6:3,12:4},c=['ok','hi','fr','bad'];
 DPO.push({title:'Mirsky: longest chain 4 → 4 antichains (GATE 1991)',H:310,code:['longest chain: 1 – 2 – 4 – 12 (4 elements)','level(x) = x pe khatam hone wali sabse lambi chain','same level = antichain','n antichains ka disjoint union'],steps:[
  S(0,[hn(D12),he(E12)]),
  S(0,[hl([1,2,4,12],'hi'),['1_2','2_4','4_12'].map(e=>P('e'+e,{c:'y'})),L('c',410,40,'chain length 4',{t:'b'})],'4'),
  S(1,[Object.keys(lv).map(k=>P('n'+k,{t:c[lv[k]-1]})),['1_2','2_4','4_12'].map(e=>P('e'+e,{c:'mu'})),[[1,256],[2,186],[3,116],[4,46]].map(([l,y])=>L('l'+l,60,y+14,'level '+l,{t:'b'})),X('c')]),
  S([2,3],L('r',410,290,'{1} ∪ {2,3} ∪ {4,6} ∪ {12}',{t:'ok'}),'disjoint union')]})}

/* 8 GATE 2024 */{const m={1:[90,150],3:[230,150],2:[90,60],4:[230,60]},e=[[1,2],[3,2],[3,4]];const rows=['3 1 2 4','3 1 4 2','3 4 1 2','1 3 2 4','1 3 4 2'];const y=i=>26+i*44;
 const st=[S(0,[hn(m),he(e),L('h',420,18,'total orders',{t:'b'})])];
 const mk=(i,hi,l,c)=>S(l,[hl([1,2,3,4],''),hl(hi,'hi'),B('o'+i,350,y(i),rows[i],{w:140,h:36,t:'ok'}),L('c',160,230,c,{t:'b'})],(i+1)+' orders');
 st.push(S(1,[hl([1,3],'hi'),L('c',160,230,'minimal: 1 aur 3',{t:'b'})]));
 st.push(mk(0,[3],2,'3 pehle → phir 1 → phir 2'),mk(1,[3],2,'3, 1, 4, 2'),mk(2,[3],2,'3, 4, 1, 2'),mk(3,[1],3,'1 pehle → 3 zaroori → 2'),mk(4,[1],3,'1, 3, 4, 2'));
 st.push(S(4,P('c',{s:'3 + 2 = 5',t:'ok',fs:18}),'5'));
 DPO.push({title:'GATE 2024: total orders containing P → 5',H:260,code:['1 < 2, 3 < 2, 3 < 4','har step pe koi ek minimal element uthao','3 pehle: 3 tareeke','1 pehle: 2 tareeke','total 5'],steps:st})}

/* 9 refinement 2007 */{const m={4:[170,240,'a|b|c|d'],2:[80,140,'ab|cd'],3:[260,140,'abc|d'],1:[170,40,'abcd']};
 DPO.push({title:'GATE 2007: partitions ka refinement → diamond',H:300,code:['πi refines πj: πi ka har block πj ke kisi block ke andar','π4 sabko refine karta hai → bottom','sab π1 ko refine karte hain → top','π2 vs π3: {c, d} na {a,b,c} me, na {d} me → incomparable'],steps:[
  S(0,hn(m,{w:96})),S(1,[he([[4,2],[4,3]]),hl([4],'hi'),L('c',420,250,'π4 bottom',{t:'b'})]),
  S(2,[he([[2,1],[3,1]]),hl([4],''),hl([1],'hi'),L('d',420,60,'π1 top',{t:'b'})]),
  S(3,[hl([1],''),hl([2,3],'bad'),L('e',420,150,'π2 ∥ π3 (incomparable)',{t:'bad'})]),
  S(3,[hl([1,2,3,4],'ok'),P('e',{s:'diamond → option (C)',t:'ok'})],'diamond')]})}

/* 10 not lattice */{const m={a:[180,220],b:[340,220],e:[180,90],f:[340,90],t:[260,20]},e0=[['a','e'],['a','f'],['b','e'],['b','f'],['e','t'],['f','t']];
 DPO.push({title:'Lattice nahi: do minimal upper bounds',H:290,code:['a ∨ b = ?','upper bounds of {a, b} = {e, f, t}','least chahiye: e ≤ f? f ≤ e? dono nahi','LUB exist nahi → lattice nahi'],steps:[
  S(0,[hn(m),he(e0),hl(['a','b'],'hi')]),S(1,hl(['e','f','t'],'fr'),'{e, f, t}'),
  S(2,[hl(['e','f'],'bad',{sh:1}),txt('c',272,'e aur f incomparable → koi least nahi','bad')],'LUB: none'),
  S(3,P('c',{s:'top aur bottom hone se bhi lattice pakka nahi hota'}),'not a lattice')]})}

/* 11 N5 2017 */{const m={a:[200,250],b:[110,180],c:[110,100],d:[300,140],e:[200,30]},e0=[['a','b'],['b','c'],['c','e'],['a','d'],['d','e']];
 DPO.push({title:'GATE 2017: kitne pairs jodne padenge? → 0',H:310,code:['sirf incomparable pairs check karo','{b, d}: LUB e, GLB a','{c, d}: LUB e, GLB a','har pair ka LUB/GLB hai → pehle se lattice → 0'],steps:[
  S(0,[hn(m),he(e0)]),S(1,[hl(['b','d'],'hi'),hl(['e','a'],'ok'),L('c',430,60,'b ∨ d = e, b ∧ d = a',{t:'b'})]),
  S(2,[hl(['b'],''),hl(['c','d'],'hi'),P('c',{s:'c ∨ d = e, c ∧ d = a'})]),
  S(3,[hl(['a','b','c','d','e'],'ok'),P('c',{s:'lattice ✓ (pentagon N₅)',t:'ok'})],'0')]})}

/* 12 M3 */{const m={p:[180,250],q:[80,140],r:[180,140],s:[280,140],t:[180,30]},e0=[['p','q'],['p','r'],['p','s'],['q','t'],['r','t'],['s','t']];
 DPO.push({title:'GATE 2015: M₃ distributive nahi (119/125)',H:330,code:['x = q, y = r, z = s','LHS: q ∨ (r ∧ s) = q ∨ p = q','RHS: (q ∨ r) ∧ (q ∨ s) = t ∧ t = t','q ≠ t → fail','fail sirf {x,y,z} = {q,r,s}: 3! = 6 → 119/125'],steps:[
  S(0,[hn(m),he(e0),hl(['q','r','s'],'hi')]),
  S(1,[hl(['q'],''),hl(['r','s'],'hi'),hl(['p'],'ok'),L('c',415,110,'r ∧ s = p',{t:'b'})]),
  S(1,[hl(['r','s'],''),hl(['q'],'ok'),P('c',{s:'q ∨ p = q'}),L('l',415,140,'LHS = q',{t:'ok',fs:16})],'LHS = q'),
  S(2,[hl(['p'],''),hl(['q','r','s'],'fr'),hl(['t'],'bad'),P('c',{s:'q ∨ r = t, q ∨ s = t'}),L('m',415,170,'RHS = t',{t:'bad',fs:16})],'RHS = t'),
  S([3,4],txt('z',310,'(125 − 6)/125 = 119/125 = 0.952','ok',16),'1/5 < p < 1')]})}

/* 13 N5 fail */{const m={a:[180,250],b:[90,180],c:[90,100],d:[280,140],e:[180,30]},e0=[['a','b'],['b','c'],['c','e'],['a','d'],['d','e']];
 DPO.push({title:'N₅ bhi distributive nahi',H:310,code:['c ∧ (b ∨ d) = c ∧ e = c','(c ∧ b) ∨ (c ∧ d) = b ∨ a = b','c ≠ b → fail','Test: M₃ ya N₅ andar mila → distributive nahi'],steps:[
  S(0,[hn(m),he(e0),hl(['b','d'],'hi')]),S(0,[hl(['b','d'],''),hl(['e','c'],'hi'),L('l',415,110,'LHS = c',{t:'ok',fs:16})],'LHS = c'),
  S(1,[hl(['e'],''),hl(['a','b'],'fr'),L('m',415,145,'RHS = b',{t:'bad',fs:16})],'RHS = b'),
  S([2,3],hl(['b','c'],'bad',{sh:1}),'not distributive')]})}

/* 14 complements D12 */DPO.push({title:'Complements in D₁₂: kiska hai, kiska nahi?',H:310,code:['x ka complement y: LCM = 12 aur GCD = 1','4 ↔ 3: LCM 12, GCD 1 ✓','2: LCM 12 sirf 12 ke saath, par GCD 2 ✗','6: LCM 12 sirf 4, 12 ke saath, GCD 2, 6 ✗','2, 6 ka complement nahi → complemented nahi'],steps:[
 S(0,[hn(D12),he(E12),hl([1,12],'ok'),L('c',410,60,'1 ↔ 12',{t:'ok'})]),
 S(1,[hl([1,12],''),hl([4,3],'ok'),P('c',{s:'4 ↔ 3'})],'4 ↔ 3'),
 S(2,[hl([4,3],''),hl([2],'bad',{sh:1}),P('c',{s:'2: koi nahi',t:'bad'}),L('d',410,90,'y = 12 pe GCD 2',{})],'2 ✗'),
 S(3,[hl([6],'bad',{sh:1}),P('c',{s:'6: koi nahi'}),P('d',{s:'y = 4 pe GCD 2'})],'6 ✗'),
 S(4,[P('d',{s:'isliye Boolean nahi'})],'not complemented')]});

/* 15 GATE 1988 */{const m={0:[260,250],a:[80,140],d:[180,140],e:[440,140],c:[310,190],b:[310,90],1:[260,20]},e0=[[0,'a'],['a',1],[0,'d'],['d',1],[0,'e'],['e',1],[0,'c'],['c','b'],['b',1]];
 DPO.push({title:'GATE 1988: a ke complements → b, c, d, e',H:310,code:['a ∨ x = 1 aur a ∧ x = 0','a sirf 0 aur 1 se comparable','toh har doosra element complement','do ya zyada complements → distributive nahi'],steps:[
  S(0,[hn(m),he(e0),hl(['a'],'hi')]),S(1,hl(['d'],'ok',{m:'ok'}),'d'),S(1,hl(['e'],'ok',{m:'ok'}),'d, e'),S(1,hl(['c'],'ok',{m:'ok'}),'c, d, e'),S(2,hl(['b'],'ok',{m:'ok'}),'b, c, d, e'),
  S(3,txt('c9',302,'4 complements → distributive nahi','bad'),'b, c, d, e')]})}

/* 16 GATE 2004 */{const m={12:[150,170,'{1,2}'],123:[80,100,'{1,2,3}'],124:[220,100,'{1,2,4}'],135:[380,140,'{1,3,5}'],t:[230,24,'{1,2,3,4,5}']},e0=[[12,123],[12,124],[123,'t'],[124,'t'],[135,'t']];
 DPO.push({title:'GATE 2004: {1} jodo → complete lattice',H:310,code:['order: ⊆','top hai: {1,2,3,4,5}','{1,2} ∧ {1,3,5} = ? koi common subset nahi','{1} jodo → bottom mil gaya','har pair ka LUB, GLB ✓'],steps:[
  S(0,[hn(m,{w:104,fs:14}),he(e0)]),S(1,hl(['t'],'ok')),
  S(2,[hl(['t'],''),hl([12,135],'bad',{sh:1}),txt('c',230,'GLB nahi mila','bad')],'lattice nahi'),
  S(3,[B('n1',208,240,'{1}',{w:104,h:32,t:'hi',fs:14}),he([[1,12],[1,135]],'y'),X('c')]),
  S(4,[hl([12,135],'ok'),hl([1],'ok'),txt('d',300,'{1,2} ∧ {1,3,5} = {1} ✓','ok')],'sirf {1}')]})}

/* 17 small lattices */{const pt=(p,pts,es)=>[pts.map((q,i)=>B('n'+p+i,q[0]-13,q[1],'',{w:26,h:26,t:'fr'})),es.map(([a,b])=>A('e'+p+a+b,'n'+p+a,'n'+p+b,{v:1,c:'mu'}))];
 DPO.push({title:'GATE 1994: 4 elements tak saare lattices → 5',H:280,code:['1 element: 1','2 elements: chain','3 elements: chain (top, bottom zaroori)','4 elements: chain ya diamond','total 1 + 1 + 1 + 2 = 5'],steps:[
  S(0,pt('A',[[40,200]],[]),'1'),S(1,pt('B',[[125,200],[125,145]],[[0,1]]),'2'),S(2,pt('C',[[215,200],[215,145],[215,90]],[[0,1],[1,2]]),'3'),
  S(3,pt('D',[[315,200],[315,145],[315,90],[315,35]],[[0,1],[1,2],[2,3]]),'4'),S(3,pt('E',[[440,200],[400,130],[480,130],[440,60]],[[0,1],[0,2],[1,3],[2,3]]),'5'),
  S(4,txt('c',262,'5 lattices','ok',17),'5')]})}

/* 18 D30 iso */{const m={1:[130,250],2:[50,180],3:[130,180],5:[210,180],6:[50,110],10:[130,110],15:[210,110],30:[130,40]},e0=[[1,2],[1,3],[1,5],[2,6],[2,10],[3,6],[3,15],[5,10],[5,15],[6,30],[10,30],[15,30]];const S2={1:'∅',2:'{2}',3:'{3}',5:'{5}',6:'{2,3}',10:'{2,5}',15:'{3,5}',30:'{2,3,5}'};
 DPO.push({title:'D₃₀ ≅ P({2, 3, 5}): Boolean lattice',H:310,code:['30 = 2 · 3 · 5 (squarefree)','atoms: 0 ke theek upar → 2, 3, 5','har element = atoms ka join','LCM ↔ ∪, GCD ↔ ∩','8 = 2³ elements, 12 = 3·2² edges'],steps:[
  S(0,[hn(m),he(e0)]),S(1,hl([2,3,5],'hi'),'atoms 2, 3, 5'),
  S(2,Object.keys(m).map(k=>B('s'+k,m[k][0]+215,m[k][1],S2[k],{w:68,h:32,fs:14,t:[2,3,5].includes(+k)?'hi':''}))),
  S(3,[hl([6,10],'ok'),P('s6',{t:'ok'}),P('s10',{t:'ok'}),hl([2],'fr'),P('s2',{t:'fr'}),txt('c',300,'GCD(6, 10) = 2   ↔   {2,3} ∩ {2,5} = {2}','ok')],'same structure'),
  S(4,P('c',{s:'2³ = 8 elements, 3 · 2² = 12 edges'}),'Boolean ✓')]})}

/* 19 complement D30 */{const prs=[[1,30],[2,15],[3,10],[5,6]];DPO.push({title:'D₃₀: har element ka exactly ek complement',H:270,code:['d ka complement = 30/d','LCM = 30, GCD = 1','squarefree → gcd(d, n/d) = 1 hamesha','unique complement → Boolean'],steps:[
  S(0,prs.map(([a,b],i)=>[B('a'+i,90,20+i*52,a,{w:60,h:38}),B('b'+i,270,20+i*52,'?',{w:60,h:38,t:'gh'})])),
  ...prs.map(([a,b],i)=>S([0,1],[P('b'+i,{v:b,t:'ok'}),P('a'+i,{t:'ok'}),A('r'+i,'a'+i,'b'+i,{hz:1,c:'ok'}),L('t'+i,430,44+i*52,`${a} · ${b} = 30`,{t:'b'})],`${a}' = ${b}`)),
  S([2,3],txt('c',252,'(a\')\' = a,  De Morgan bhi: (2 ∨ 3)\' = 6\' = 5 = 15 ∧ 10','ok',14),'unique')]})}

/* 20 squarefree */{const R=[['12','2² · 3','6','✗ 2² hai'],['30','2 · 3 · 5','8','✓'],['36','2² · 3²','9','✗'],['42','2 · 3 · 7','8','✓'],['64','2⁶','7','✗ chain'],['210','2·3·5·7','16','✓']],xs=[20,100,240,340],w=[72,132,92,160];
 DPO.push({title:'Dₙ Boolean ⟺ n squarefree',H:330,code:['prime factorisation likho','koi prime do baar? → Boolean nahi','elements = 2^(primes ki ginti) hone chahiye'],steps:[
  S(0,['n','factors','elements','Boolean?'].map((h,i)=>B('h'+i,xs[i],12,h,{w:w[i],h:28,t:'hd'}))),
  ...R.map((r,j)=>S(j%2?2:1,r.map((v,i)=>B('r'+j+i,xs[i],50+j*44,v,{w:w[i],h:36,fs:15,t:i===3?(v[0]==='✓'?'ok':'bad'):''})),'D'+r[0]+': '+r[3]))]})}

/* 21 functions */{const m={'00':[200,240],'01':[110,140],'10':[290,140],'11':[200,40]},e0=[['00','01'],['00','10'],['01','11'],['10','11']];
 DPO.push({title:'GATE 2025: functions {1..n} → {0, 1}, f ≤ g pointwise',H:300,code:['n = 2: f = (f(1), f(2)) → 00, 01, 10, 11','f ≤ g: har x pe f(x) ≤ g(x)','01 aur 10 incomparable → total order nahi','join = max, meet = min pointwise → lattice','P({1..n}) jaisa → Boolean, 2ⁿ elements'],steps:[
  S(0,hn(m,{w:60})),S(1,he(e0)),S(2,[hl(['01','10'],'bad'),L('c',430,160,'01 ∥ 10',{t:'bad',fs:16})],'partial, total nahi'),
  S(3,[hl(['01','10'],'hi'),hl(['11','00'],'ok'),P('c',{s:'∨ = 11, ∧ = 00',t:'ok'})],'lattice ✓'),
  S(4,[hl(['00','01','10','11'],'ok'),P('c',{s:'≅ P({1, 2})'})],'partial order ✓, lattice ✓')]})}

BVD.add("dm-po",[["Posets & Hasse diagram", 0, 9], ["Lattices", 9, 17], ["Boolean lattice", 17, 21]],DPO);
})(BVD.h);
