/* demos for alg-mst */
(function({S,B,A,L,G,K,P,X,row,TT,VALID,tf}){
/* groups: [["MST: Kruskal",0,5],["MST: GATE PYQs",5,12],["Prim",12,14],["Dijkstra",14,18],["Bellman-Ford",18,24],["Floyd-Warshall",24,26]] */
/* Day 6 · MST and shortest paths demos */
const DMS=[];
/* --- graph helpers (straight edges: A(..,{st:1}) needs engine v2) --- */
const R0=17;
/* nodes: pos {k:[cx,cy]}; keys 'n'+k */
const gN=(pos,o)=>Object.keys(pos).map(k=>B('n'+k,pos[k][0]-R0,pos[k][1]-R0,(o&&o.lab&&o.lab[k])||k,{w:34,h:34,rx:17,fs:15,t:(o&&o.t)||''}));
/* edges: [u,v,w?,bend?]; keys 'e'+u+v, weights 'w'+u+v */
const gE=(pos,E,o)=>{o=o||{};const c=o.c||(o.dir?'mu':'mu nm');return E.map(([u,v,w,bd,tt])=>{const a=pos[u],b=pos[v],D=Math.hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/D,uy=(b[1]-a[1])/D,t=tt||.5,m=(bd||0)*2*t*(1-t);
 return [A('e'+u+v,'n'+u,'n'+v,{st:1,bd:bd||0,c}),w==null||w===''?null:B('w'+u+v,Math.round(a[0]+(b[0]-a[0])*t-uy*m-12),Math.round(a[1]+(b[1]-a[1])*t+ux*m-9),String(w),{w:24,h:18,rx:6,fs:12,t:'fr'})]})};
const ec=(E,c,t)=>[E].flat().map(e=>[P('e'+e,{c}),t===undefined?null:P('w'+e,{t})]);
const nc=(ks,t,o)=>[...ks].map(k=>P('n'+k,Object.assign({t},o||{})));
const T_=(k,y,s,t,fs,x,an)=>L(k,x||260,y,s,{t:t||'b',fs:fs||14,an:an||'middle'});
/* table: cells pre+r+'_'+c */
const tbl=(pre,x,y,rows,o)=>{o=o||{};const w=o.w||44,h=o.h||28,gx=o.gx||4,gy=o.gy||4;return rows.map((r,i)=>r.map((v,j)=>v==null?null:B(pre+i+'_'+j,x+j*(w+gx),y+i*(h+gy),v,{w,h,rx:6,fs:o.fs||13,t:(i===0&&!o.nohd)||(j===0&&o.hc)?'hd':o.t||''})))};
const INF='∞';
/* generic Kruskal on a graph */
const kr=(E)=>{const par={},f=x=>par[x]==null||par[x]===x?x:f(par[x]);return [...E].sort((a,b)=>a[2]-b[2]).map(e=>{const a=f(e[0]),b=f(e[1]),ok=a!==b;if(ok)par[a]=b;return{e,ok}})};
const id=e=>e[0]+e[1];
const G9P={a:[50,120],b:[170,40],e:[340,40],d:[255,120],c:[170,200],f:[340,200],g:[460,120]},G9=[['a','b',5],['b','e',2],['a','c',3],['b','c',4,0,.34],['b','d',6],['c','d',5],['d','e',6],['c','f',6],['e','f',3,0,.34],['d','f',6],['e','g',5],['f','g',4]];
/* 1 Kruskal run */{const r=kr(G9),st=[S(0,[gE(G9P,G9),gN(G9P)],'edges sorted: 2, 3, 3, 4, 4, 5, 5, 5, 6, ...')];let w=0,n=0;
 for(const {e,ok} of r){if(n===6)break;if(ok){w+=e[2];n++}st.push(S(ok?1:2,[P('e'+id(e),{c:ok?'ok nm':'bad nm'}),P('w'+id(e),{t:ok?'ok':'bad'}),ok?[P('n'+e[0],{t:'ok'}),P('n'+e[1],{t:'ok'})]:null,T_('m',252,`(${e[0]}, ${e[1]}) ${e[2]}: `+(ok?'liya':'cycle → chhoda'),ok?'ok':'bad')],`edges ${n}, weight ${w}`))}
 st.push(S(3,T_('m',252,'n − 1 = 6 edges, MST weight 21','ok',16),'21'));
 DMS.push({title:"Kruskal's algorithm (GATE 2009 graph)",H:270,code:['edges ko weight ke order me lo','cycle nahi bani → MST me','cycle bani → chhodo','n − 1 edges → ruk jao'],steps:st})}
/* 2 union find */{const x=i=>60+i*80,V=['a','b','c','d','e','f'],ops=[['a','b'],['c','d'],['b','d'],['a','c'],['e','f'],['f','d']];const pr={};V.forEach(v=>pr[v]=v);const rk={};V.forEach(v=>rk[v]=0);const f=v=>pr[v]===v?v:f(pr[v]);
 const draw=()=>{const ch={};V.forEach(v=>{if(pr[v]!==v)(ch[pr[v]]=ch[pr[v]]||[]).push(v)});const pos={};let c=0;const put=(v,d)=>{const k=ch[v]||[];if(!k.length){pos[v]=[50+c*80,60+d*72];c++}else{k.forEach(z=>put(z,d+1));pos[v]=[k.reduce((a,z)=>a+pos[z][0],0)/k.length,60+d*72]}};V.filter(v=>pr[v]===v).forEach(v=>put(v,0));
  return [V.map(v=>B('n'+v,pos[v][0]-17,pos[v][1]-17,v,{w:34,h:34,rx:17,t:pr[v]===v?'hi':''})),V.map(v=>pr[v]!==v?A('p'+v,'n'+v,'n'+pr[v],{st:1,c:'ink'}):null)]};
 const st=[S(0,draw(),'har vertex apna root')];ops.forEach(([a,b])=>{let x1=f(a),y1=f(b),msg;if(x1===y1)msg=`find(${a}) = find(${b}) = ${x1} → cycle, edge reject`;else{if(rk[x1]<rk[y1])[x1,y1]=[y1,x1];pr[y1]=x1;if(rk[x1]===rk[y1])rk[x1]++;msg=`${a}-${b}: roots alag → ${y1} ko ${x1} ke neeche jodo`}
  st.push(S(msg.includes('cycle')?2:3,[draw(),T_('m',266,msg,msg.includes('cycle')?'bad':'ok')],`union(${a}, ${b})`))});
 DMS.push({title:'Union-find: cycle kaise pakadte hain',H:284,code:['find(x): root tak jao','edge (u, v): find(u), find(v)','same root → cycle → chhodo','alag → union by rank (chhota bade ke neeche)'],steps:st})}
/* 3 cut property */{const p={a:[80,60],b:[60,170],c:[180,120],d:[340,60],e:[330,180],f:[450,120]},E=[['a','b',3],['a','c',2],['b','c',6],['d','e',1],['d','f',4],['e','f',7],['a','d',8],['c','d',5],['c','e',9],['b','e',10]];
 DMS.push({title:'Cut property',H:270,code:['vertices ko do hisson me baanto: X aur Y','crossing edges dekho','sabse sasti (unique) crossing edge HAR MST me hogi','kyun: warna use jodo, cycle ki doosri crossing edge hatao → sasta'],steps:[
  S(0,[G('gx',24,24,190,190,'X',{}),G('gy',300,24,190,190,'Y',{}),gE(p,E),gN(p)]),
  S(1,['ad','cd','ce','be'].map(e=>[P('e'+e,{c:'y nm'}),P('w'+e,{t:'hi'})]),'crossing: 8, 5, 9, 10'),
  S(2,[P('ecd',{c:'ok nm'}),P('wcd',{t:'ok'}),nc('cd','ok'),T_('m',244,'(c, d) = 5 sabse sasti → har MST me','ok')],'5'),
  S(3,P('m',{s:'GATE 2022 option C, GATE 2005 partition wala sawaal',t:'b'}),'MST me pakki')]})}
/* 4 cycle property */{const p={A:[130,50],B:[130,190],C:[300,190],D:[30,120]};const E=[['A','B',5],['B','C',6],['A','C',7],['A','D',1],['B','D',2]];
 DMS.push({title:'Cycle property, aur "lightest" wala trap',H:262,code:['cycle ki sabse BHAARI (unique) edge → kisi MST me nahi ✓','cycle ki sabse HALKI edge → MST me hona zaroori nahi ✗','AB: cycle A-B-C me sabse halki, A-D-B me sabse bhaari','GATE 2016 Set 1, GATE 2026'],steps:[
  S(0,[gE(p,E),gN(p)]),S(0,[...['AB','BC','AC'].map(e=>P('e'+e,{c:'y nm'})),P('eAC',{c:'bad nm'}),P('wAC',{t:'bad'}),L('m',410,60,'AC 7: bahar',{t:'bad'})],'heaviest 7 → out'),
  S(1,[P('eAB',{c:'ok nm'}),P('wAB',{t:'hi'}),P('m',{s:'AB 5: lightest',t:'b'})],'AB lightest in A-B-C'),
  S(2,[...['AD','BD'].map(e=>P('e'+e,{c:'y nm'})),P('eAB',{c:'bad nm'}),P('wAB',{t:'bad'}),P('m',{s:'A-D-B me bhaari',t:'bad'})],'AB heaviest in A-D-B → out'),
  S(3,['AD','BD','BC'].map(e=>[P('e'+e,{c:'ok nm'}),P('w'+e,{t:'ok'})]).concat([P('eAC',{c:'mu nm'}),L('m2',260,246,'MST = 1 + 2 + 6, AB nahi hai',{t:'ok'})]),'statement I false, II true')]})}
/* 5 +c */{const p={A:[60,170],B:[150,50],C:[240,170]},q={D:[300,170],E:[390,50],F:[480,170]};const E1=[['A','B',1],['B','C',1],['A','C',3]],E2=[['D','E',3],['E','F',3],['D','F',5]];
 DMS.push({title:'Sab weights + 2: MST same, shortest path nahi',H:270,code:['G: weights 1, 1, 3','har edge + 2 → 3, 3, 5','MST: har spanning tree me n − 1 edges → sab me +2(n − 1)','path A → C: 2 edges me +4, 1 edge me +2'],steps:[
  S(0,[gE(p,E1),gN(p),gE(q,E2),gN(q,{lab:{D:'A',E:'B',F:'C'}}),L('h1',150,22,'pehle',{t:'b'}),L('h2',390,22,'baad me (+2)',{t:'b'})]),
  S(2,['AB','BC','DE','EF'].map(e=>[P('e'+e,{c:'ok nm'}),P('w'+e,{t:'ok'})]).concat([T_('m',226,'MST dono me A-B, B-C (2 → 6)','ok')]),'MST same'),
  S(3,['AB','BC','DE','EF'].map(e=>P('e'+e,{c:'mu nm'})).concat(['AB','BC'].map(e=>P('e'+e,{c:'y nm'})),[P('eDF',{c:'y nm'}),P('wDF',{t:'hi'}),P('wDE',{t:'fr'}),P('wEF',{t:'fr'}),T_('m',226,'A → C: pehle A-B-C = 2 < 3; ab A-C = 5 < 6','bad')]),'SP badal gaya (GATE 2025, 2016)')]})}
/* ===== PYQs ===== */
/* 6 2024 9 MSTs */{const p={a:[50,110],b:[150,40],f:[150,180],g:[260,110],c:[370,40],e:[370,180],d:[470,110]},E=[['a','b',1],['a','f',1],['c','d',1],['d','e',1],['a','g',2],['b','g',2],['f','g',2],['c','g',2],['d','g',2],['e','g',2],['b','c',3],['f','e',3]];
 DMS.push({title:'GATE 2024 Set 2: kitne MST? → 9',H:258,code:['weight 1 ki saari edges (cycle nahi)','components: {a, b, f}, {c, d, e}, {g}','weight 2: g ko left se 3 tareeke','g ko right se 3 tareeke','3 × 3 = 9'],steps:[
  S(0,[gE(p,E),gN(p)]),S(0,['ab','af','cd','de'].map(e=>[P('e'+e,{c:'ok nm'}),P('w'+e,{t:'ok'})]),'4 edges'),S(1,[nc('abf','ok'),nc('cde','hi'),nc('g','bad')],'3 components'),
  S(2,['ag','bg','fg'].map(e=>[P('e'+e,{c:'y nm'}),P('w'+e,{t:'hi'})]),'3 choices'),S(3,['cg','dg','eg'].map(e=>[P('e'+e,{c:'y nm'}),P('w'+e,{t:'hi'})]),'3 × 3'),S(4,T_('m',240,'weight 3 ki edges ki zaroorat nahi','ok'),'9')]})}
/* 7 2018 */{const p={A:[60,110],B:[180,40],C:[180,180],D:[320,180],E:[420,60]},mk=x=>[['A','B',4],['A','C',4],['B','C',1],['B','D',3],['C','D',4],['B','E',x],['D','E',5]];
 DMS.push({title:'GATE 2018: x se max MSTs → 4',H:262,code:['B-C 1, B-D 3 pakki','A: A-B 4 ya A-C 4 → 2 choices','E: B-E x ya D-E 5','x = 5 pe tie → 2 × 2 = 4'],steps:[
  S(0,[gE(p,mk('x')),gN(p)]),S(0,['BC','BD'].map(e=>[P('e'+e,{c:'ok nm'}),P('w'+e,{t:'ok'})]),'C-D 4 cycle banayegi'),S(1,['AB','AC'].map(e=>[P('e'+e,{c:'y nm'}),P('w'+e,{t:'hi'})]),'2'),
  S(2,['BE','DE'].map(e=>P('e'+e,{c:'y nm'})).concat(T_('m',244,'x < 5: sirf B-E · x > 5: sirf D-E')),'x ≠ 5 → 2 MSTs'),S(3,[P('wBE',{v:5,t:'hi'}),P('wDE',{t:'hi'}),P('m',{s:'x = 5 → dono chalti hain → 2 × 2',t:'ok'})],'4')]})}
/* 8 2025 x */{const p={A:[120,40],B:[380,40],D:[120,190],C:[380,190]},E=[['A','B',7],['A','D',6],['D','C',8],['B','C','x'],['A','C',3,0,.3],['B','D',1,0,.3]];
 DMS.push({title:'GATE 2025 Set 1: BC har MST me, max x → 5',H:264,code:['BC ke bina B se C ka best raasta (minimax)','B-D 1, D-A 6, A-C 3 → sabse badi edge 6','x < 6 → BC har MST me','x = 6 pe tie (AD ya BC) → max integer 5'],steps:[
  S(0,[gE(p,E),gN(p)]),S(1,['BD','AD','AC'].map(e=>[P('e'+e,{c:'y nm'}),P('w'+e,{t:'hi'})]),'max edge = 6'),S(2,[P('eBC',{c:'ok nm'}),P('wBC',{t:'ok'}),P('eAD',{c:'bad nm'}),P('wAD',{t:'bad'}),T_('m',244,'cycle B-D-A-C-B me AD sabse bhaari → bahar','ok')],'x < 6'),S(3,[P('wBC',{v:5}),P('m',{s:'x = 5',t:'ok',fs:17})],'5')]})}
/* 9 2015 69 */{const p={A:[50,110],B:[170,40],C:[170,180],E:[340,40],D:[340,180],F:[460,110]},E=[['A','C',9],['B','C',2],['B','E',15],['E','F',4],['D','F',6],['A','B','?'],['D','E','?'],['C','D','?']];
 const bl=es=>es.map(e=>P('e'+e,{c:'y nm'})),rs=es=>es.map(e=>P('e'+e,{c:'ok nm'}));
 DMS.push({title:'GATE 2015 Set 1: 8 edges ka minimum sum → 69',H:262,code:['MST edges: 9 + 2 + 15 + 4 + 6 = 36','non-MST edge > apni cycle ki har MST edge','weights distinct','total = 36 + 10 + 7 + 16'],steps:[
  S(0,[gE(p,E),gN(p),rs(['AC','BC','BE','EF','DF'])],'36'),S(1,[bl(['AC','BC']),P('wAB',{v:10,t:'hi'}),T_('m',244,'A-B: cycle me max 9 → kam se kam 10')],'36 + 10'),
  S(1,[rs(['AC','BC']),bl(['EF','DF']),P('wDE',{v:7,t:'hi'}),P('m',{s:'D-E: cycle me max 6 → kam se kam 7'})],'+ 7'),S(1,[bl(['BC','BE']),P('wCD',{v:16,t:'hi'}),P('m',{s:'C-D: cycle me max 15 → kam se kam 16'})],'+ 16'),S(3,[rs(['BC','BE','EF','DF']),P('m',{s:'36 + 10 + 7 + 16 = 69',t:'ok',fs:16})],'69')]})}
/* 10 2011 */{const p={1:[50,60],2:[50,180],3:[160,60],4:[160,180],5:[280,60],6:[280,180],7:[400,60]},E=[['1','2',3],['1','3',4],['2','3',5],['2','4',6],['3','4',7],['3','5',8],['4','5',9],['4','6',10],['5','6',11],['5','7',12],['6','7',13]];const st=[S(0,[gE(p,E),gN(p)],'n = 7')];let w=0;
 [['1','2',3],['1','3',4],['2','4',6],['3','5',8],['4','6',10],['5','7',12]].forEach((e,i)=>{w+=e[2];st.push(S(i?2:1,[P('e'+id(e),{c:'ok nm'}),P('w'+id(e),{t:'ok'})],'weight '+w))});st.push(S(3,T_('m',244,'n² − n + 1 = 49 − 7 + 1 = 43 ✓','ok',15),'43'));
 DMS.push({title:'GATE 2011: edge weight i + j, |i − j| ≤ 2',H:262,code:['vᵢ-vⱼ edge jab |i − j| ≤ 2, weight i + j','v₁-v₂ = 3','vᵢ ko vᵢ₋₂ se jodna vᵢ₋₁ se sasta','MST = n² − n + 1; v₅ → v₆: 8 + 4 + 3 + 6 + 10 = 31'],steps:st})}
/* 11 2016 max 7 */{const p={a:[170,40],b:[80,190],c:[260,190],d:[430,110]},E=[['a','b',1],['b','c',2],['a','c',3],['a','d',4],['c','d',5],['b','d',6,-60]];
 DMS.push({title:'GATE 2016: K₄, weights 1..6, MST max → 7',H:278,code:['1 aur 2 hamesha MST me','3 ko bekaar karo: 1, 2, 3 ka triangle','phir 4 se chautha vertex','1 + 2 + 4 = 7'],steps:[S(0,[gE(p,E),gN(p)]),S(0,['ab','bc'].map(e=>[P('e'+e,{c:'ok nm'}),P('w'+e,{t:'ok'})]),'3'),S(1,[P('eac',{c:'bad nm'}),P('wac',{t:'bad'})],'3 cycle banata hai ✗'),S(2,[P('ead',{c:'ok nm'}),P('wad',{t:'ok'})],'3 + 4'),S(3,T_('m',268,'maximum possible MST weight = 7','ok'),'7')]})}
/* 12 new edge 2020 */{const p={a:[60,60],b:[160,120],c:[290,60],d:[190,36],u:[60,190],v:[430,120]},E=[['a','b',3],['b','c',5],['b','d',2],['u','b',4],['c','v',7]];
 DMS.push({title:'GATE 2020: nayi edge jodi, T abhi bhi MST? Θ(V)',H:264,code:['T me sirf V − 1 edges','nayi edge (u, v), weight 6','T me u → v path (BFS on T): Θ(V)','path ki max edge 7 > 6 → T ab MST nahi'],steps:[
  S(0,[gE(p,E),gN(p)],'MST T'),S(1,[gE(p,[['u','v',6,60,.6]],{c:'y nm'})],'+ (u, v) = 6'),S(2,['ub','bc','cv'].map(e=>[P('e'+e,{c:'ok nm'}),P('w'+e,{t:'hi'})]),'u – b – c – v'),S(3,[P('ecv',{c:'bad nm'}),P('wcv',{t:'bad'}),T_('m',252,'7 > 6 → (c, v) hatao, (u, v) lo','bad')],'T MST nahi raha')]})}
/* ===== Prim ===== */
const PP={A:[50,110],B:[160,36],C:[230,110],D:[160,190],E:[370,50],F:[340,190],G:[470,120]},PE=[['A','B',10],['A','C',22],['A','D',7],['B','C',30],['B','E',49],['C','D',26],['C','E',10],['C','F',4],['D','F',22],['E','G',2],['F','G',5]];
/* 13 Prim */{const In=['A'],st=[S(0,[gE(PP,PE),gN(PP),P('nA',{t:'ok'})],'S = {A}')];let w=0;const pick=[['A','D'],['A','B'],['D','F'],['C','F'],['F','G'],['E','G']];
 pick.forEach(([u,v])=>{const cr=PE.filter(e=>In.includes(e[0])!==In.includes(e[1]));const e=PE.find(e=>id(e)===u+v);w+=e[2];const nw=In.includes(u)?v:u;
  st.push(S(1,[cr.map(c=>[P('e'+id(c),{c:'y nm'}),P('w'+id(c),{t:'hi'})]),T_('m',244,'crossing: '+cr.map(c=>c[2]).sort((a,b)=>a-b).join(', '))],'min = '+e[2]));In.push(nw);
  st.push(S(2,[cr.filter(c=>c!==e).map(c=>[P('e'+id(c),{c:'mu nm'}),P('w'+id(c),{t:'fr'})]),P('e'+id(e),{c:'ok nm'}),P('w'+id(e),{t:'ok'}),P('n'+nw,{t:'ok'}),P('m',{s:`${u}-${v} (${e[2]}) liya → ${nw} andar`})],`S = {${In.join(', ')}}, weight ${w}`))});
 DMS.push({title:'Prim from A (GATE IT 2004) → option D',H:262,code:['S = {start}','S se bahar jaane wali edges dekho','sabse sasti lo, naya vertex S me','n − 1 baar'],steps:st})}
/* 14 Prim order validity */{const p={a:[110,40],b:[30,110],c:[110,180],d:[230,40],f:[300,110],e:[230,180],g:[400,40],h:[400,180],i:[480,110]},E=[['a','b',1],['a','d',5],['a','c',6],['b','c',6],['c','f',3],['c','e',7],['e','h',12],['d','g',10],['d','f',2],['f','h',8],['g','h',7],['g','i',3],['h','i',8]];
 const g=(u,v)=>E.some(e=>e[0]===u&&e[1]===v)?u+v:v+u,rst=E.map(e=>[P('e'+id(e),{c:'mu nm'}),P('w'+id(e),{t:'fr'})]);
 const run=(seq,bad,msg,n,ln)=>[S(ln,[rst,nc('abcdefghi',''),seq.map(([u,v],i)=>[P('e'+g(u,v),{c:i===bad?'bad nm':'ok nm'}),P('w'+g(u,v),{t:i===bad?'bad':'ok'}),i===bad?null:[P('n'+u,{t:'ok'}),P('n'+v,{t:'ok'})]]),T_('m',236,msg,bad<0?'ok':'bad')],n)];
 DMS.push({title:'GATE IT 2008: kaunsa Prim order valid?',H:254,code:['naya edge tree ko chhoota ho','aur sabse sasti crossing edge ho','dono har step pe ✓ → valid'],steps:[S(0,[gE(p,E),gN(p)]),
  ...run([['a','b'],['d','f']],1,'A) (a, b) ke baad (d, f): dono ends bahar ✗','A ✗',0),...run([['c','e']],0,'B) c se start: c-f 3 sasti thi, c-e 7 liya ✗','B ✗',1),
  ...run([['h','g'],['g','i'],['h','f'],['f','c']],3,'D) f aane ke baad f-d 2 sasti thi, f-c 3 liya ✗','D ✗',1),...run([['d','f'],['f','c'],['d','a'],['a','b'],['c','e'],['f','h'],['g','h'],['g','i']],-1,'C) 2, 3, 5, 1, 7, 8, 7, 3 ✓','C ✓',2)]})}
/* ===== Dijkstra ===== */
const DJ=(title,p,E,src,o)=>{const V=Object.keys(p),d={},par={},done=[];V.forEach(v=>d[v]=1e9);d[src]=0;const ty=o.ty,s=v=>v>=1e9?INF:v,w=Math.min(48,Math.floor(440/V.length)-4),tx=Math.round((520-(V.length*(w+4)+40))/2)+40;
 const st=[S(0,[gE(p,E,{dir:1}),gN(p),P('n'+src,{t:'hi'}),L('dl',tx-8,ty+46,'d',{t:'b',an:'end'}),V.map((v,i)=>[B('h'+v,tx+i*(w+4),ty,v,{w,h:24,fs:13,t:'hd'}),B('d'+v,tx+i*(w+4),ty+28,s(d[v]),{w,h:28,fs:13,t:v===src?'hi':''})])],`d[${src}] = 0`)];
 while(done.length<V.length){const u=V.filter(v=>!done.includes(v)).sort((a,b)=>d[a]-d[b]||(o.tie||V).indexOf(a)-(o.tie||V).indexOf(b))[0];if(d[u]>=1e9)break;done.push(u);const up=[];
  E.filter(e=>e[0]===u).forEach(e=>{const v=e[1],nd=d[u]+e[2];if(done.includes(v)){if(nd<d[v])up.push([e,'late',nd]);return}if(nd<d[v]){if(par[v])up.push([par[v],'old']);d[v]=nd;par[v]=e;up.push([e,'ok',nd])}else up.push([e,'no',nd])});
  st.push(S(up.length?[1,2]:1,[P('n'+u,{t:'ok'}),P('d'+u,{t:'ok'}),up.map(([e,k,nd])=>k==='old'?P('e'+id(e),{c:'mu'}):k==='ok'?[P('e'+id(e),{c:'ok'}),P('d'+e[1],{v:nd,t:'hi'})]:k==='late'?[P('e'+id(e),{c:'bad'}),P('d'+e[1],{t:'bad',sh:1})]:P('e'+id(e),{c:'mu'})),T_('m',ty+82,`finalize ${u} (${d[u]})`+(up.filter(z=>z[1]!=='old').length?': '+up.filter(z=>z[1]!=='old').map(([e,k,nd])=>`${e[1]} `+(k==='ok'?`→ ${nd}`:k==='late'?`${nd} < ${d[e[1]]}, par done!`:`${nd} ✗`)).join(', '):''),'b',13)],'order: '+done.join(' ')))}
 if(o.fin)st.push(S(o.fin[2]==null?3:o.fin[2],[T_('m',ty+82,o.fin[0],o.fin[3]||'ok',14),o.fx?o.fx(P):null],o.fin[1]));
 DMS.push({title,H:ty+98,code:o.code||['sabse chhote d wala unfinalized u lo','u final','har edge u → v: d[u] + w < d[v] → update','order = finalize order'],steps:st})};
/* 15 */DJ('GATE 2004: Dijkstra finalize order → P Q R U S T',{P:[50,110],Q:[160,36],R:[350,36],S:[255,110],T:[160,186],U:[350,186]},[['P','Q',1],['P','S',6],['P','T',7],['Q','R',1],['Q','S',4],['R','S',2],['R','U',1],['S','T',3],['S','U',2],['T','U',2]],'P',{ty:222,fin:['P 0, Q 1, R 2, U 3, S 4, T 7','P Q R U S T']});
/* 16 */DJ('GATE 2012: strict update → SACET',{S:[40,110],A:[90,30],C:[190,30],E:[320,30],B:[130,190],D:[250,120],G:[450,50],T:[470,160],F:[320,200]},[['S','A',4],['S','B',3],['S','D',7],['A','C',1],['C','E',1],['C','D',3],['D','E',1],['B','D',4],['D','T',3],['D','F',5],['E','T',4,0,.4],['E','G',2],['G','T',3]],'S',{ty:232,tie:['S','B','A','C','E','D','G','T','F'],code:['sabse chhote d wala u lo','u final','SIRF d[u] + w < d[v] (strict) pe update','T: pehle E se 10; baad me D se bhi 10 → badla nahi'],fin:['T ← E ← C ← A ← S, length 10','SACET'],fx:P=>['SA','AC','CE','ET'].map(e=>P('e'+e,{c:'y'}))});
/* 17 negative fail */DJ('Negative edge pe Dijkstra fail',{s:[60,110],a:[220,40],b:[220,180],c:[400,110]},[['s','a',2],['s','b',5],['b','a',-4],['a','c',1]],'s',{ty:222,code:['a pehle final ho gaya (2)','baad me b → a se 5 − 4 = 1 mila','par a done hai → update nahi hota','galat: d[a] = 2 (asli 1), d[c] = 3 (asli 2)'],fin:['asli: a = 1, c = 2 → Bellman-Ford lagao','d[a], d[c] galat',3,'bad']});
/* 18 2008 */DJ('GATE 2008: negative edges, phir bhi sab sahi',{a:[40,110],b:[130,36],c:[210,110],d:[130,190],h:[330,110],e:[410,36],g:[410,190],f:[490,110]},[['a','b',1],['b','c',2],['c','d',3],['d','a',2],['b','e',-3],['c','h',-5],['d','g',2],['h','e',1],['g','e',1],['g','h',2],['e','f',2],['f','g',3]],'a',{ty:226,fin:['Bellman-Ford se bhi yahi distances → option D, all','all the vertices'],code:['sabse chhote d wala u lo','u final','relax; final vertex ko koi sasta raasta mila? NAHI','har d sahi → "negative = galat" trap hai']});
/* ===== Bellman-Ford ===== */
const BF=(title,p,E,src,o)=>{const V=Object.keys(p),d={};V.forEach(v=>d[v]=1e9);d[src]=0;const s=v=>v>=1e9?INF:v,w=52,x0=Math.round((520-(V.length*56+70))/2)+70,ty=o.ty,np=o.np||V.length-1;
 const rowv=r=>V.map((v,i)=>B('p'+r+'_'+v,x0+i*56,ty+26+r*28,s(d[v]),{w,h:24,fs:12}));
 const st=[S(0,[gE(p,E,{dir:1}),gN(p),P('n'+src,{t:'hi'}),V.map((v,i)=>B('h'+v,x0+i*56,ty,v,{w,h:22,fs:13,t:'hd'})),L('r0',x0-8,ty+43,'start',{an:'end',fs:12}),rowv(0)],'edge order: '+E.map(e=>id(e)).join(' '))];
 for(let k=1;k<=np;k++){const ch=[];E.forEach(e=>{if(d[e[0]]<1e9&&d[e[0]]+e[2]<d[e[1]]){d[e[1]]=d[e[0]]+e[2];ch.push(e)}});
  st.push(S(1,[k>1?V.map(v=>P('p'+(k-1)+'_'+v,{t:'fr'})):null,E.map(e=>P('e'+id(e),{c:ch.includes(e)?'ok':'mu'})),L('r'+k,x0-8,ty+43+k*28,'pass '+k,{an:'end',fs:12}),rowv(k),V.filter(v=>ch.some(e=>e[1]===v)).map(v=>P('p'+k+'_'+v,{t:'hi'}))],ch.length?'update: '+[...new Set(ch.map(e=>e[1]))].join(', '):'kuch nahi badla'))}
 const bad=E.filter(e=>d[e[0]]<1e9&&d[e[0]]+e[2]<d[e[1]]);st.push(S(2,[bad.map(e=>P('e'+id(e),{c:'bad'})),T_('m',ty+50+np*28+24,o.fin(bad),bad.length?'bad':'ok')],o.out));
 DMS.push({title,H:ty+92+np*28,code:o.code||['d[src] = 0, baaki ∞','V − 1 passes: har edge relax','ek aur pass: kuch badla → negative cycle'],steps:st})};
/* 19 */BF('Bellman-Ford: passes table',{s:[50,90],t:[160,30],x:[330,30],y:[160,150],z:[330,150]},[['t','x',5,-34],['t','y',8],['t','z',-4,0,.3],['x','t',-2,-34],['y','x',-3,0,.3],['y','z',9],['z','x',7],['s','t',6],['s','y',7]],'s',{ty:186,fin:()=>'kuch relax nahi hua → negative cycle nahi ✓',out:'s 0, t 2, x 4, y 7, z −2'});
/* 20 */BF('Negative cycle kaise pakde',{s:[60,70],a:[200,70],b:[360,30],c:[360,120]},[['s','a',4],['a','b',1],['b','c',-3],['c','a',1]],'s',{ty:160,fin:b=>`pass 4 me bhi ${b[0][0]} → ${b[0][1]} relax → negative cycle`,out:'cycle a → b → c → a = −1'});
/* 21 unreachable */{const p={s:[60,100],a:[180,100],x:[320,40],y:[440,100],z:[320,170]},E=[['s','a',3],['x','y',1],['y','z',-4],['z','x',1]];
 DMS.push({title:'GATE 2009: unreachable negative cycle',H:250,code:['s se x, y, z tak koi raasta nahi','unke d = ∞ hi rahenge','∞ + w < ∞ nahi → relax hi nahi','P false, Q true → option B'],steps:[S(0,[gE(p,E,{dir:1}),gN(p),Object.keys(p).map(k=>L('d'+k,p[k][0],p[k][1]+(k==='x'?-24:34),k==='s'?'0':INF,{t:'b',fs:14}))]),S(0,[P('esa',{c:'ok'}),L('da',180,134,'3',{t:'ok',fs:14})],'a = 3'),S([1,2],['xy','yz','zx'].map(e=>P('e'+e,{c:'bad'})).concat(T_('m',230,'cycle weight 1 − 4 + 1 = −2, par pakdi nahi gayi','bad')),'koi update nahi'),S(3,P('m',{s:'Bellman-Ford sirf REACHABLE negative cycle batata hai',t:'ok'}),'B) Q only')]})}
/* 22 ≤ k edges 2010 */{const V=['0','1','2','3','4'],W=[[0,1,8,1,4],[1,0,12,4,9],[8,12,0,7,3],[1,4,7,0,2],[4,9,3,2,0]];let d=[1e9,0,1e9,1e9,1e9];const s=v=>v>=1e9?INF:v,x=i=>150+i*62,y=r=>50+r*38;const rw=(r)=>V.map((v,i)=>B('c'+r+'_'+i,x(i),y(r),s(d[i]),{w:54,h:32,fs:14}));
 const st=[S(0,[V.map((v,i)=>B('h'+i,x(i),18,v,{w:54,h:26,t:'hd'})),L('r0',136,71,'0 edges',{an:'end'}),rw(0)],'source = 1')];for(let k=1;k<=4;k++){const o=[...d];d=o.map((_,v)=>Math.min(...o.map((du,u)=>du+(u===v?0:W[u][v]))));st.push(S(1,[L('r'+k,136,71+k*38,`≤ ${k} edge${k>1?'s':''}`,{an:'end'}),rw(k),V.map((v,i)=>d[i]<o[i]?P('c'+k+'_'+i,{t:'hi'}):null)],`d_${k}(2) = ${d[2]}`))}
 st.push(S(2,[P('c3_2',{t:'ok',m:'ok'}),T_('m',262,'≤ 3 edges: 1-0-4-2 = 1 + 4 + 3 = 8; 4 edges se 7','ok')],'8'));
 DMS.push({title:'GATE 2010: 1 → 2, at most 3 edges → 8',H:280,code:['d_k(v) = at most k edges wala shortest','d_k(v) = min(d_(k−1)(v), d_(k−1)(u) + w(u, v))','k = 3 wali row ka answer lo'],steps:st})}
/* 23 DAG */{const p={r:[40,100],s:[125,100],t:[210,100],x:[295,100],y:[380,100],z:[465,100]},E=[['r','s',5],['r','t',3,-90],['s','t',2],['s','x',6,90],['t','x',7],['t','y',4,-90],['t','z',2,130],['x','y',-1],['x','z',1,-90],['y','z',-2]],V=Object.keys(p),d={};V.forEach(v=>d[v]=1e9);d.s=0;const s=v=>v>=1e9?INF:v;const st=[S(0,[gE(p,E,{dir:1}),gN(p),V.map(v=>B('d'+v,p[v][0]-24,196,s(d[v]),{w:48,h:30,fs:14,t:v==='s'?'hi':''}))],'topological order: r s t x y z')];
 V.forEach(u=>{const up=[];if(d[u]<1e9)E.filter(e=>e[0]===u).forEach(e=>{if(d[u]+e[2]<d[e[1]]){d[e[1]]=d[u]+e[2];up.push(e)}});st.push(S([1,2],[P('n'+u,{t:'ok'}),P('d'+u,{t:'ok'}),E.map(e=>P('e'+id(e),{c:e[0]===u?(up.includes(e)?'ok':'y'):'mu'})),up.map(e=>P('d'+e[1],{v:d[e[1]],t:'hi'}))],d[u]>=1e9?`${u}: ∞, skip`:`${u} = ${d[u]} final`))});
 DMS.push({title:'DAG shortest path: ek pass, Θ(m + n)',H:250,code:['topological order nikaalo','isi order me har u lo','uski edges ek baar relax','negative weights bhi theek (GATE 2026 Set 2)'],steps:st})}
/* 24 reweight */{const p={a:[70,110],b:[250,40],c:[250,180],d:[430,110]},E=[['a','b',-2],['b','d',3],['a','c',4],['c','d',1]],h={a:0,b:-2,c:0,d:0};
 DMS.push({title:"GATE 2020: w' = w + f(u) − f(v), SP same",H:270,code:["w'(u, v) = w(u, v) + f(u) − f(v)",'path me beech ke f cancel (telescoping)',"w'(p) = w(p) + f(a) − f(d): har a → d path me same",'har f ke liye sahi → option A'],steps:[
  S(0,[gE(p,E,{dir:1}),gN(p),L('la',70,82,'f = 0',{fs:12}),L('lb',250,16,'f = −2',{fs:12}),L('lc',250,216,'f = 5',{fs:12}),L('ld',430,82,'f = 1',{fs:12}),T_('m',250,'a-b-d = 1, a-c-d = 5')],'w'),
  S(0,[P('wab',{v:0,t:'hi'}),P('wbd',{v:0,t:'hi'}),P('wac',{v:-1,t:'hi'}),P('wcd',{v:5,t:'hi'})],"w'"),S(1,P('m',{s:"a-b-d = 0, a-c-d = 4: dono me −1"}),'f(a) − f(d) = −1'),S(3,[P('eab',{c:'ok'}),P('ebd',{c:'ok'}),P('m',{s:'shortest wahi: a-b-d',t:'ok'})],'for every f')]})}
/* ===== Floyd-Warshall ===== */
/* 25 */{const p={1:[70,60],2:[190,60],3:[190,180],4:[70,180]},E=[['1','2',3,36],['2','1',8,36],['1','4',7,36],['4','1',2,36],['2','3',2],['3','1',5,0,.5],['3','4',1]];const I=1e9;let D=[[0,3,I,7],[8,0,2,I],[5,I,0,1],[2,I,I,0]];const s=v=>v>=I?INF:v,x=j=>310+j*48,y=i=>56+i*42;
 const st=[S(0,[gE(p,E,{dir:1}),gN(p),[1,2,3,4].map((v,i)=>[L('rh'+i,296,y(i)+22,v,{t:'b'}),L('ch'+i,x(i)+21,44,v,{t:'b'})]),D.map((r,i)=>r.map((v,j)=>B('m'+i+j,x(j),y(i),s(v),{w:42,h:34,fs:14,t:i===j?'fr':''})))],'D⁰')];
 for(let k=0;k<4;k++){st.push(S(1,[D.map((r,i)=>r.map((v,j)=>P('m'+i+j,{t:i===k||j===k?'hi':i===j?'fr':''}))),nc('1234',''),P('n'+(k+1),{t:'hi'}),T_('m',256,`k = ${k+1}: row ${k+1} + column ${k+1} use hongi`)],'k = '+(k+1)));const ch=[];const N=D.map(r=>[...r]);for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(D[i][k]+D[k][j]<N[i][j]){N[i][j]=D[i][k]+D[k][j];ch.push([i,j,D[i][k],D[k][j]])}D=N;
  st.push(S(2,[ch.map(([i,j])=>P('m'+i+j,{v:D[i][j],t:'ok'})),P('m',{s:ch.length?ch.slice(0,3).map(([i,j,a,b])=>`D[${i+1}][${j+1}] = ${a}+${b} = ${a+b}`).join(', '):'koi badlaav nahi'})],`D${'¹²³⁴'[k]}`))}
 st.push(S(3,[D.map((r,i)=>r.map((v,j)=>P('m'+i+j,{t:i===j?'fr':''}))),P('m',{s:'diagonal 0 raha → negative cycle nahi',t:'ok'})],'all pairs done'));
 DMS.push({title:'Floyd-Warshall: k = 1, 2, 3, 4',H:276,code:['D⁰ = edge weights, diagonal 0','for k: beech me sirf 1..k allowed','D[i][j] = min(D[i][j], D[i][k] + D[k][j])','Θ(n³) time, Θ(n²) space, DP'],steps:st})}
/* 26 closure */{const p={1:[60,110],2:[150,50],3:[240,110],4:[150,190]},E=[['1','2'],['2','3'],['3','4'],['4','2']];let D=[[0,1,0,0],[0,0,1,0],[0,0,0,1],[0,1,0,0]];const x=j=>310+j*46,y=i=>50+i*42;const st=[S(0,[gE(p,E,{dir:1}),gN(p),[1,2,3,4].map((v,i)=>[L('rh'+i,296,y(i)+22,v,{t:'b'}),L('ch'+i,x(i)+20,38,v,{t:'b'})]),D.map((r,i)=>r.map((v,j)=>B('m'+i+j,x(j),y(i),v,{w:40,h:34,fs:14,t:v?'ok':'fr'})))],'adjacency')];
 for(let k=0;k<4;k++){const ch=[];for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(!D[i][j]&&D[i][k]&&D[k][j]){D[i][j]=1;ch.push([i,j])}st.push(S(1,[nc('1234',''),P('n'+(k+1),{t:'hi'}),D.map((r,i)=>r.map((v,j)=>P('m'+i+j,{v,t:v?'ok':'fr'}))),ch.map(([i,j])=>P('m'+i+j,{t:'hi'})),T_('m',244,ch.length?'naye: '+ch.map(([i,j])=>`${i+1}→${j+1}`).join(', '):'koi naya path nahi')],'k = '+(k+1)))}
 st.push(S(2,P('m',{s:'diagonal pe 1 → wo vertex cycle par (2, 3, 4)',t:'ok'}),'reachability'));
 DMS.push({title:"Warshall: transitive closure",H:262,code:['R[i][j] = 1 agar edge','R[i][j] = R[i][j] OR (R[i][k] AND R[k][j])','Θ(n³); min/+ ki jagah OR/AND'],steps:st})}

BVD.add("alg-mst",[["MST: Kruskal", 0, 5], ["MST: GATE PYQs", 5, 12], ["Prim", 12, 14], ["Dijkstra", 14, 18], ["Bellman-Ford", 18, 24], ["Floyd-Warshall", 24, 26]],DMS);
})(BVD.h);
