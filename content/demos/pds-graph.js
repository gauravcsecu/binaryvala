/* demos for pds-graph */
(function({S,B,A,L,G,K,P,X,row,TT,VALID,tf}){
/* groups: [["Graph representation",0,7],["Hashing with chaining",7,10],["Open addressing",10,16],["Load factor, expected probes",16,18],["GATE PYQs traced",18,21]] */
/* Day 4 · Graphs and hashing demos */
const DGH=[];
/* undirected edge: class without a marker (no arrowhead) */
const ue=(k,a,b,c,o)=>A(k,a,b,Object.assign({c:(c||'ln')+' nm'},o||{}));
const gn=(pre,i,x,y,o)=>B(pre+i,x,y,String(i),Object.assign({w:38,h:38},o||{}));
/* E1: vertices 0..4, edges 0-1, 0-2, 1-2, 1-3, 2-4, 3-4 */
const E1=[[0,1],[0,2],[1,2],[1,3],[2,4],[3,4]];
const E1P=[[86,20],[24,104],[148,104],[24,200],[148,200]];
const ADJ=[[1,2],[0,2,3],[0,1,4],[1,4],[2,3]];
const g1=(o)=>{o=o||{};const dx=o.dx||0,dy=o.dy||0,c=o.c||'ln';
 return [...E1P.map(([x,y],i)=>gn('g',i,x+dx,y+dy)),...E1.map(([u,v])=>ue('e'+u+v,'g'+u,'g'+v,c,u===0?{ox:v===1?-12:12}:{}))]};
const AM=(()=>{const m=[...Array(5)].map(()=>Array(5).fill(0));E1.forEach(([u,v])=>{m[u][v]=1;m[v][u]=1});return m})();
/* matrix cells m<i><j>, headers */
const mat=(pre,x0,y0,M,o)=>{o=o||{};const w=o.w||34,h=o.h||30,gx=o.gx||38,gy=o.gy||34,n=M.length,out=[];
 for(let i=0;i<n;i++){out.push(L(pre+'r'+i,x0-10,y0+i*gy+h/2+5,String(i),{an:'end',t:'b'}));
  for(let j=0;j<n;j++)out.push(B(pre+i+j,x0+j*gx,y0+i*gy,o.blank?0:M[i][j],{w,h,t:o.blank||!M[i][j]?'fr':''}))}
 for(let j=0;j<n;j++)out.push(L(pre+'c'+j,x0+j*gx+w/2,y0-8,String(j),{t:'b'}));
 return out};

/* ===== Graph representation ===== */
/* 1 */{const st=[S(0,[...g1({c:'mu'}),...mat('m',270,40,AM,{blank:1}),L('t',366,232,'adjacency matrix A (5 × 5)',{})])];
 E1.forEach(([u,v],j)=>st.push(S([1,2],[P('e'+u+v,{c:'y nm'}),P('m'+u+v,{v:1,t:'hi'}),P('m'+v+u,{v:1,t:'hi'}),
  j?[P('e'+E1[j-1][0]+E1[j-1][1],{c:'ln nm'}),P('m'+E1[j-1][0]+E1[j-1][1],{t:''}),P('m'+E1[j-1][1]+E1[j-1][0],{t:''})]:null],`edge ${u}-${v}: A[${u}][${v}] = A[${v}][${u}] = 1`)));
 const l=E1[E1.length-1];st.push(S(3,[P('e'+l[0]+l[1],{c:'ln nm'}),P('m'+l[0]+l[1],{t:''}),P('m'+l[1]+l[0],{t:''}),
  ...[0,1,2,3,4].map(i=>P('m'+i+i,{t:'ok'})),L('t',366,232,'symmetric: A = Aᵀ, diagonal 0',{t:'ok'})],'25 cells for 6 edges'));
 DGH.push({title:'Adjacency matrix, edge by edge',H:250,code:['int A[n][n] = {0};','for each edge (u, v): A[u][v] = 1;','  A[v][u] = 1;   // undirected → symmetric','space Θ(n²) = 5 × 5 = 25 cells'],steps:st})}

/* 2 */{const hx=230,nx0=290,ry=i=>20+i*50;const st=[S(0,[...g1({c:'mu'}),...[0,1,2,3,4].map(i=>B('h'+i,hx,ry(i),String(i),{w:38,h:34,t:'chip'}))])];
 ADJ.forEach((ns,i)=>st.push(S([1,2],[P('g'+i,{t:'hi'}),i?P('g'+(i-1),{t:''}):null,
  ...ns.map((v,j)=>B('n'+i+'_'+j,nx0+j*64,ry(i),String(v),{w:46,h:34,t:'ok'})),
  ...ns.map((v,j)=>A('a'+i+'_'+j,j?'n'+i+'_'+(j-1):'h'+i,'n'+i+'_'+j,{hz:1})),
  ...E1.filter(([u,v])=>u===i||v===i).map(([u,v])=>P('e'+u+v,{c:'y nm'})),
  ...E1.filter(([u,v])=>!(u===i||v===i)).map(([u,v])=>P('e'+u+v,{c:'mu nm'}))],`${i}: ${ns.join(' → ')}`)));
 st.push(S(3,[P('g4',{t:''}),...E1.map(([u,v])=>P('e'+u+v,{c:'ln nm'})),L('t',360,272,'5 heads + 12 nodes (each edge twice)',{t:'b'})],'n + 2e = 5 + 12'));
 DGH.push({title:'Adjacency list: har vertex ki chain',H:290,code:['node *adj[n];   // n heads','for each edge (u, v):','  add v to adj[u]; add u to adj[v];','space Θ(n + e)  (undirected: 2e list nodes)'],steps:st})}

/* 3 */{const st=[S(0,[...g1(),...mat('m',250,40,AM),L('sh',464,32,'Σ row',{t:'b'})])];let tot=0;
 [0,1,2,3,4].forEach(i=>{const d=AM[i].reduce((a,b)=>a+b,0);tot+=d;st.push(S(1,[...[0,1,2,3,4].map(j=>P('m'+i+j,{t:'hi'})),
  i?[0,1,2,3,4].map(j=>P('m'+(i-1)+j,{t:AM[i-1][j]?'':'fr'})):null,P('g'+i,{t:'hi'}),i?P('g'+(i-1),{t:''}):null,
  B('d'+i,446,40+i*34,String(d),{w:40,h:30,t:'ok'})],`deg(${i}) = ${d}`))});
 st.push(S(2,[[0,1,2,3,4].map(j=>P('m4'+j,{t:AM[4][j]?'':'fr'})),P('g4',{t:''}),L('t',350,232,'Σ deg = 2+3+3+2+2 = 12 = 2 × 6 edges',{t:'ok'})],'12 = 2e'));
 DGH.push({title:'Degree = row sum (handshaking)',H:250,code:['undirected: deg(i) = Σⱼ A[i][j]','sum of all degrees = 2e','(har edge do baar ginta hai: u ki row me aur v ki row me)'],steps:st})}

/* 4 */{const D=[[0,1],[0,2],[1,2],[2,0],[2,3]],P4=[[80,20],[20,120],[140,120],[80,210]];
 const M=[...Array(4)].map(()=>Array(4).fill(0));D.forEach(([u,v])=>M[u][v]=1);
 const base=[...P4.map(([x,y],i)=>gn('g',i,x,y)),...D.map(([u,v])=>A('e'+u+v,'g'+u,'g'+v,{c:'ink',ox:(u===2&&v===0)?10:(u===0&&v===2)?-10:0,tx:(u===2&&v===0)?10:(u===0&&v===2)?-10:0})),...mat('m',270,40,M)];
 const out=M.map(r=>r.reduce((a,b)=>a+b,0)),inn=[0,1,2,3].map(j=>M.reduce((a,r)=>a+r[j],0));
 DGH.push({title:'Directed graph: out = row sum, in = column sum',H:260,code:['directed edge u → v: sirf A[u][v] = 1 (matrix symmetric nahi)','out-degree(i) = row i ka sum','in-degree(j) = column j ka sum','Σ out = Σ in = e = 5'],steps:[
  S(0,base),
  S(1,[...[0,1,2,3].map(j=>P('m2'+j,{t:'hi'})),P('g2',{t:'hi'}),L('oh',438,32,'out',{t:'b'}),...out.map((d,i)=>B('o'+i,424,40+i*34,String(d),{w:36,h:30,t:i===2?'ok':'fr'}))],'out(2) = 2  (2 → 0, 2 → 3)'),
  S(2,[...[0,1,2,3].map(j=>P('m2'+j,{t:M[2][j]?'':'fr'})),P('g2',{t:''}),...[0,1,2,3].map(i=>P('m'+i+'2',{t:'hi'})),L('ih',258,196,'in',{an:'end',t:'b'}),...inn.map((d,j)=>B('i'+j,270+j*38,180,String(d),{w:34,h:30,t:j===2?'ok':'fr'}))],'in(2) = 2  (0 → 2, 1 → 2)'),
  S(3,[...[0,1,2,3].map(i=>P('m'+i+'2',{t:M[i][2]?'':'fr'})),L('t',340,240,'Σ out = 5 = Σ in = e',{t:'ok'})],'5')]})}

/* 5 */{const cells=[];for(let i=0;i<5;i++)for(let j=0;j<5;j++)cells.push(B('c'+i+j,30+j*26,40+i*26,AM[i][j],{w:22,h:22,fs:11,t:AM[i][j]?'hi':'fr'}));
 const lst=[];ADJ.forEach((ns,i)=>{lst.push(B('lh'+i,250,40+i*26,String(i),{w:22,h:22,fs:11,t:'chip'}));ns.forEach((v,j)=>lst.push(B('ln'+i+j,284+j*26,40+i*26,String(v),{w:22,h:22,fs:11,t:'ok'})))});
 DGH.push({title:'Space: n² vs n + e',H:290,code:['matrix: n² cells, chahe edges kam hon','list: n heads + 2e nodes (undirected)','sparse graph (e ≪ n²) → list; dense (e ≈ n²) → matrix'],steps:[
  S(0,[...cells,L('t1',95,28,'matrix: 25 cells',{t:'b'})],'25'),
  S(1,[...lst,L('t2',320,28,'list: 5 + 12 = 17',{t:'b'})],'17'),
  S(2,[L('s1',260,200,'sparse: n = 1000, e = 3000 → matrix 10⁶, list 7000',{fs:13}),L('s2',260,226,'dense: e ≈ n²/2 → dono Θ(n²), matrix simple + O(1) edge check',{fs:13})],'list wins for sparse'),
  S(2,[L('s3',260,262,'BFS/DFS: matrix Θ(n²), list Θ(n + e)',{t:'ok',fs:14})],'traversal: O(n + e) with list')]})}

/* 6 */{const st=[];const base=[...mat('m',40,40,AM),...ADJ.flatMap((ns,i)=>[B('h'+i,280,40+i*34,String(i),{w:34,h:30,t:'chip'}),...ns.map((v,j)=>B('n'+i+j,330+j*50,40+i*34,String(v),{w:40,h:30})),...ns.map((v,j)=>A('a'+i+j,j?'n'+i+(j-1):'h'+i,'n'+i+j,{hz:1,c:'mu'}))]),L('lm',122,226,'matrix',{t:'b'}),L('ll',380,226,'list',{t:'b'})];
 DGH.push({title:'Edge (1, 3) hai? Neighbours of 1?',H:290,code:['edge check: matrix A[1][3] → O(1)','list: 1 ki chain scan → O(deg(1))','all neighbours of 1: matrix poori row → O(n)','list: sirf chain → O(deg)'],steps:[
  S(0,base),
  S(0,[P('m13',{t:'ok',m:'ok'})],'matrix: 1 lookup'),
  S(1,[P('n10',{t:'hi'})],'list: 0 ≠ 3'),
  S(1,[P('n10',{t:'fr'}),P('n11',{t:'hi'})],'list: 2 ≠ 3'),
  S(1,[P('n11',{t:'fr'}),P('n12',{t:'ok',m:'ok'})],'list: 3 mil gaya → 3 steps'),
  S(2,[P('m13',{m:null}),...[0,1,2,3,4].map(j=>P('m1'+j,{t:'hi'})),P('n10',{t:''}),P('n11',{t:''}),P('n12',{t:'',m:null})],'matrix: 5 cells scan (n)'),
  S(3,[[0,1,2].map(j=>P('n1'+j,{t:'ok'})),L('t',260,262,'neighbours of 1 = {0, 2, 3}: list me 3 steps',{t:'ok'})],'{0, 2, 3}')]})}

/* 7 */{const r1=AM[1],c4=AM.map(r=>r[4]);
 DGH.push({title:'A²[i][j] = length-2 walks from i to j',H:290,code:['A²[i][j] = Σₖ A[i][k] · A[k][j]','A[1][k] = 1 aur A[k][4] = 1 → walk 1 → k → 4','k = 2 aur k = 3 → A²[1][4] = 2'],steps:[
  S(0,[...g1(),L('r',300,16,'row 1 of A',{t:'b'}),...r1.map((v,k)=>B('r'+k,226+k*44,52,v,{w:38,h:32,n:String(k)})),L('c',300,126,'column 4 of A',{t:'b'}),...c4.map((v,k)=>B('c'+k,226+k*44,138,v,{w:38,h:32}))]),
  S(0,[0,1,2,3,4].map(k=>[P('r'+k,{t:r1[k]&&c4[k]?'ok':'fr'}),P('c'+k,{t:r1[k]&&c4[k]?'ok':'fr'})]),'k = 2, 3 dono me 1'),
  S(1,[P('g1',{t:'hi'}),P('g2',{t:'ok'}),P('g4',{t:'hi'}),P('e12',{c:'y nm'}),P('e24',{c:'y nm'})],'1 → 2 → 4'),
  S(1,[P('g3',{t:'ok'}),P('e13',{c:'ok nm'}),P('e34',{c:'ok nm'})],'1 → 3 → 4'),
  S(2,[L('ans',330,230,'A²[1][4] = 1·1 + 1·1 = 2',{fs:18,t:'b'}),L('d',330,262,'A²[i][i] = deg(i): A²[1][1] = 3',{})],'2')]})}

/* ===== Hashing with chaining ===== */
const sy=i=>16+i*42;
const slots7=(o)=>[...Array(7)].map((_,i)=>B('s'+i,40,sy(i),'',{w:44,h:34,n:String(i),ns:'l',t:'chip'}));
const cn=(i,j,v,o)=>B('c'+i+'_'+j,120+j*72,sy(i),String(v),Object.assign({w:54,h:34},o||{}));
const cl=(i,j)=>A('l'+i+'_'+j,j?'c'+i+'_'+(j-1):'s'+i,'c'+i+'_'+j,{hz:1});
/* 8 */{const keys=[50,700,76,85,92,73,101],T={};const st=[S(0,slots7())];let prev=null;
 keys.forEach(k=>{const r=k%7;T[r]=T[r]||[];const j=T[r].length;T[r].push(k);
  st.push(S([1,2],[cn(r,j,k,{t:'hi'}),cl(r,j),prev?P(prev,{t:''}):null,P('s'+r,{t:'hi'}),...[0,1,2,3,4,5,6].filter(x=>x!==r).map(x=>P('s'+x,{t:'chip'})),L('kl',260,330,`${k} mod 7 = ${r}`,{fs:16,t:'b'})],`${k} → slot ${r}${j?' (chain end, position '+(j+1)+')':''}`));prev='c'+r+'_'+j});
 st.push(S(3,[P(prev,{t:''}),P('s3',{t:'chip'}),L('kl',260,330,'α = 7/7 = 1, longest chain = 3',{fs:15,t:'ok'})],'0: 700 · 1: 50→85→92 · 3: 73→101 · 6: 76'));
 DGH.push({title:'Chaining: m = 7, h(k) = k mod 7',H:350,code:['h(k) = k mod 7','list[h(k)] ke END pe insert','collision → same chain me','α = n / m'],steps:st})}

const E2T={0:[700],1:[50,85,92],3:[73,101],6:[76]};
const e2=()=>[...slots7(),...Object.entries(E2T).flatMap(([r,ks])=>ks.flatMap((k,j)=>[cn(+r,j,k),cl(+r,j)]))];
/* 9 */DGH.push({title:'Search: successful vs unsuccessful',H:350,code:['i = h(k); chain[i] me ek-ek compare','mil gaya → successful','NULL tak pahunch gaye → unsuccessful','avg: successful ≈ 1 + α/2, unsuccessful ≈ 1 + α'],steps:[
 S(0,e2()),
 S(0,[P('s1',{t:'hi'}),L('kl',260,330,'search 92: 92 mod 7 = 1',{fs:15,t:'b'})],'slot 1'),
 S(1,[P('c1_0',{t:'bad',m:'x'})],'50 ≠ 92 (1)'),
 S(1,[P('c1_1',{t:'bad',m:'x'})],'85 ≠ 92 (2)'),
 S(1,[P('c1_2',{t:'ok',m:'ok'})],'found: 3 comparisons'),
 S(2,[[0,1,2].map(j=>P('c1_'+j,{t:'',m:null})),L('kl',260,330,'search 99: 99 mod 7 = 1',{fs:15,t:'b'})],'slot 1 again'),
 S(2,[[0,1,2].map(j=>P('c1_'+j,{t:'bad',m:'x'})),B('nul',336,sy(1),'NULL',{w:56,h:34,t:'gh'}),A('ln','c1_2','nul',{hz:1,c:'bad'})],'3 comparisons, then NULL → not found'),
 S(3,[L('kl',260,330,'α = 1: succ ≈ 1.5, unsucc ≈ 2 (average)',{fs:15,t:'ok'})],'unsuccessful = poori chain')]});

/* 10 */{const ks=[7,14,21,28,35],st=[S(0,slots7())];
 ks.forEach((k,j)=>st.push(S(0,[cn(0,j,k,{t:'hi'}),cl(0,j),j?P('c0_'+(j-1),{t:'bad'}):null,P('s0',{t:'bad'}),L('kl',260,330,`${k} mod 7 = 0`,{fs:16,t:'b'})],`chain 0 length ${j+1}`)));
 st.push(S(1,[P('c0_4',{t:'bad'}),L('kl',260,330,'search 35 = 5 comparisons → worst case Θ(n)',{fs:15,t:'bad'})],'Θ(n)'));
 DGH.push({title:'Worst case: sab keys ek hi slot me',H:350,code:['keys 7, 14, 21, 28, 35 → sab mod 7 = 0','ek chain me n keys → search Θ(n)','isliye "simple uniform hashing" assume karte hain'],steps:st})}

/* ===== Open addressing ===== */
const sx=i=>22+i*48;
const slots10=(y,vals,o)=>[...Array(10)].map((_,i)=>B('s'+i,sx(i),y,vals&&vals[i]!=null?String(vals[i]):'',{w:44,h:40,n:String(i),t:vals&&vals[i]!=null?'':'fr'}));
function probeDemo(title,code,keys,m,seq,slot,H,lbl){const xf=m===10?sx:(i=>40+i*64),W=m===10?44:56;
 const T=Array(m).fill(null);const st=[S(0,[...[...Array(m)].map((_,i)=>B('s'+i,xf(i),60,'',{w:W,h:40,n:String(i),t:'fr'}))])];
 keys.forEach((k,ki)=>{const sq=seq(k,T);const pos=sq[sq.length-1];
  const marks=sq.slice(0,-1).map(p=>P('s'+p,{t:'bad',m:'x',sh:1}));
  st.push(S(0,[B('key',xf(0),150,String(k),{w:W,h:36,t:'chip'}),L('pl',xf(0)+W+12,174,lbl(k,sq),{an:'start',fs:14,t:'b'}),
   ...T.map((v,i)=>v!=null?P('s'+i,{t:'',m:null}):null),...marks],sq.length>1?`${sq.length-1} collision${sq.length>2?'s':''}`:'empty, direct'));
  T[pos]=k;st.push(S(1,[P('s'+pos,{v:String(k),t:'hi',m:null}),...sq.slice(0,-1).map(p=>P('s'+p,{t:'',m:null}))],`${k} → slot ${pos}  (probes: ${sq.length})`))});
 st.push(S(2,[X('key','pl'),...T.map((v,i)=>P('s'+i,{t:v==null?'fr':'',m:null})),L('fin',260,H-20,'final: '+T.map((v,i)=>v==null?null:i+':'+v).filter(Boolean).join('  '),{fs:13,t:'ok'})],'done'));
 return {title,H,code,steps:st}}
/* 11 */DGH.push(probeDemo('Linear probing (GATE 2009 keys)',['h(k, i) = (k mod 10 + i) mod 10','occupied → agla slot (i = 0, 1, 2, ...)','keys: 12, 18, 13, 2, 3, 23, 5, 15'],[12,18,13,2,3,23,5,15],10,
 (k,T)=>{const s=[];let i=0;while(true){const p=(k%10+i)%10;s.push(p);if(T[p]==null)return s;i++}},0,250,(k,sq)=>`h = ${k%10}, probes ${sq.join(' → ')}`));

/* 12 */{const T=[null,null,12,13,2,3,23,5,18,15];
 DGH.push({title:'Primary clustering (linear probing)',H:260,code:['occupied slots ka lamba run = cluster','cluster ke kisi bhi slot pe hash → cluster ke END pe jaata hai','bada cluster aur bada hota jaata hai'],steps:[
  S(0,slots10(60,T)),
  S(0,[[2,3,4,5,6,7,8,9].map(i=>P('s'+i,{t:'bad'})),K('cl',sx(2),sx(9)+44,128,'cluster: slots 2..9',{t:'y'})],'8 slots ka cluster'),
  S(1,[B('key',sx(0),160,'27',{w:44,h:36,t:'chip'}),L('pl',sx(1),184,'h = 7: 7 → 8 → 9 → 0',{an:'start',fs:14,t:'b'}),P('s0',{v:'27',t:'hi'})],'27 → slot 0 (4 probes)'),
  S(2,[P('s0',{v:'',t:'ok'}),P('s1',{t:'fr'}),X('key','pl'),L('p0',260,200,'next key slot 0 pe: h ∈ {2..9, 0} → P = 9/10',{t:'ok',fs:14}),L('p1',260,226,'slot 1 pe: sirf h = 1 → P = 1/10',{t:'bad',fs:14})],'unequal: cluster badhta hai')]})}

/* 13 */DGH.push(probeDemo('Quadratic probing: h(k, i) = (k mod 7 + i²) mod 7',['offsets: +0, +1, +4, +9, ...','keys: 76, 40, 48, 5, 55','primary clustering nahi, secondary clustering hai (same h → same sequence)'],[76,40,48,5,55],7,
 (k,T)=>{const s=[];let i=0;while(true){const p=(k%7+i*i)%7;s.push(p);if(T[p]==null)return s;i++}},0,250,(k,sq)=>`h = ${k%7}, probes ${sq.join(' → ')}`));

/* 14 */{const seq=[0,1,2,3,4,5,6].map(i=>(1+i*i)%7);const qx=i=>40+i*64;const st=[S(0,[...[...Array(7)].map((_,i)=>B('s'+i,qx(i),60,'',{w:56,h:40,n:String(i),t:'fr'}))])];
 const seen=new Set();seq.forEach((p,i)=>{const again=seen.has(p);seen.add(p);st.push(S(0,[P('s'+p,again?{t:'bad'}:{t:'hi',v:'i='+i,fs:13}),L('pl',260,150,`i = ${i}: (1 + ${i*i}) mod 7 = ${p}`+(again?'  (dobara!)':''),{fs:15,t:again?'bad':'b'})],[...seen].sort().join(', ')))});
 st.push(S(1,[[0,4,6].map(i=>P('s'+i,{t:'ok',m:'ok'})),L('pl',260,150,'slots 0, 4, 6 kabhi probe nahi hote',{fs:15,t:'bad'}),L('r',260,190,'sirf 4/7 slots: table full na ho, phir bhi insert fail',{fs:13}),L('r2',260,216,'guarantee: m prime aur α ≤ 1/2 → empty slot zaroor milega',{fs:13,t:'ok'})],'{1, 2, 3, 5}'));
 DGH.push({title:'Quadratic probing sab slots nahi dekhta',H:240,code:['m = 7, h = 1: (1 + i²) mod 7','i² mod 7 sirf {0, 1, 2, 4} → 4 alag offsets','linear/double hashing (h2 coprime to m) sab slots dekhte hain'],steps:st})}

/* 15 */DGH.push(probeDemo('Double hashing: (h1 + i·h2) mod 7',['h1(k) = k mod 7,  h2(k) = 5 − (k mod 5)','probe i: (h1 + i·h2) mod 7','h2 kabhi 0 nahi hona chahiye; key-dependent step → no secondary clustering'],[76,93,40,47,10,55],7,
 (k,T)=>{const s=[];let i=0;const h1=k%7,h2=5-k%5;while(true){const p=(h1+i*h2)%7;s.push(p);if(T[p]==null)return s;i++}},0,250,(k,sq)=>`h1 = ${k%7}, h2 = ${5-k%5}, probes ${sq.join(' → ')}`));

/* 16 */{const T=[null,null,12,13,2,3,23,5,18,15];
 DGH.push({title:'Delete in open addressing: DELETED marker',H:270,code:['delete 13 → slot 3 ko EMPTY mat karo','DELETED (tombstone) likho','search: DELETED pe ruko mat, aage badho','insert: DELETED slot reuse ho sakta hai'],steps:[
  S(0,slots10(60,T)),
  S(0,[P('s3',{t:'bad',m:'x'})],'delete 13'),
  S(1,[P('s3',{v:'DEL',t:'gh',m:null,fs:12})],'slot 3 = DELETED'),
  S(2,[L('pl',260,150,'search 23: h = 3',{fs:15,t:'b'}),P('s3',{t:'hi',fs:12})],'slot 3: DEL → continue'),
  S(2,[P('s3',{t:'gh'}),P('s4',{t:'bad'})],'slot 4: 2 ≠ 23'),
  S(2,[P('s4',{t:''}),P('s5',{t:'bad'})],'slot 5: 3 ≠ 23'),
  S(2,[P('s5',{t:''}),P('s6',{t:'ok',m:'ok'})],'slot 6: found (4 probes)'),
  S(3,[L('w',260,196,'agar slot 3 EMPTY kar dete → search 23 slot 3 pe ruk jaata',{fs:13,t:'bad'}),L('w2',260,222,'→ galat "not found"',{fs:13,t:'bad'})],'isliye tombstone')]})}

/* ===== Load factor ===== */
/* 17 */{const al=[.25,.5,.75,.9],y=i=>22+i*66,sc=34;const st=[S(0,[...al.map((a,i)=>L('a'+i,100,y(i)+24,'α = '+a,{an:'end',fs:15,t:'b'})),L('lg1',20,296,'■ unsuccessful 1/(1 − α)',{an:'start',fs:13,t:'bad'}),L('lg2',250,296,'■ successful (1/α) ln(1/(1−α))',{an:'start',fs:13,t:'ok'})])];
 al.forEach((a,i)=>{const u=1/(1-a),s=(1/a)*Math.log(1/(1-a));st.push(S(1,[B('u'+i,112,y(i),(Math.round(u*100)/100)+'',{w:Math.max(56,Math.round(u*sc)),h:24,t:'bad',fs:13}),B('v'+i,112,y(i)+28,s.toFixed(3),{w:Math.max(56,Math.round(s*sc)),h:22,t:'ok',fs:12})],`α = ${a}: unsucc ${Math.round(u*100)/100}, succ ${s.toFixed(3)}`))});
 st.push(S(2,[L('c',260,326,'chaining (α = 0.9): unsucc ≈ 1.9, succ ≈ 1.45',{fs:13})],'α → 1: open addressing bahut slow'));
 st.push(S(3,[L('g',260,350,'GATE: 2000 keys, 25 slots → α = 2000/25 = 80',{fs:13,t:'b'})],'α = n/m'));
 DGH.push({title:'Load factor vs expected probes',H:366,code:['α = n / m  (open addressing: α ≤ 1, chaining: α > 1 bhi)','open addressing: unsucc ≤ 1/(1 − α), succ ≤ (1/α) ln(1/(1 − α))','chaining: unsucc ≈ 1 + α, succ ≈ 1 + α/2'],steps:st})}

/* 18 */DGH.push({title:'3 keys, 10 slots: koi collision nahi?',H:250,code:['uniform hashing: har key har slot me 1/10','key 1: koi bhi slot → 10/10','key 2: baaki 9 me → 9/10','key 3: baaki 8 me → 8/10','P(no collision) = 1 × 0.9 × 0.8 = 0.72'],steps:[
 S(0,slots10(60)),
 S(1,[P('s4',{v:'k1',t:'hi'})],'10/10'),
 S(2,[P('s4',{t:'bad'}),P('s7',{v:'k2',t:'hi'})],'avoid 1 slot: 9/10'),
 S(3,[P('s7',{t:'bad'}),P('s1',{v:'k3',t:'hi'})],'avoid 2 slots: 8/10'),
 S(4,[L('r',260,170,'P = 1 × 9/10 × 8/10 = 0.72',{fs:18,t:'ok'}),L('r2',260,204,'P(at least one collision) = 1 − 0.72 = 0.28',{fs:14})],'0.72')]});

/* ===== GATE PYQs ===== */
/* 19 */{const T=[null,null,42,23,34,52,46,33,null,null];const opts=[['A','46, 42, 34, 52, 23, 33'],['B','34, 42, 23, 52, 33, 46'],['C','46, 34, 42, 23, 52, 33'],['D','42, 46, 33, 23, 34, 52']];
 const sim=o=>{const t=Array(10).fill(null);o.split(', ').map(Number).forEach(k=>{let p=k%10;while(t[p]!=null)p=(p+1)%10;t[p]=k});return t};
 const rw=(pre,y,t,ref)=>[2,3,4,5,6,7].map((i,j)=>B(pre+i,110+j*52,y,t[i]==null?'':String(t[i]),{w:46,h:30,t:ref?(t[i]===ref[i]?'ok':'bad'):'',n:pre==='t'?String(i):''}));
 const st=[S(0,[L('tl',100,51,'given',{an:'end',t:'b'}),...rw('t',36,T)],'slots 2..7 dikhaye; baaki empty')];
 opts.forEach(([n,o],j)=>{const r=sim(o),good=r.every((v,i)=>v===T[i]);st.push(S(1,[L('o'+n,100,98+j*48,n,{an:'end',fs:16,t:good?'ok':'bad'}),...rw('r'+n,82+j*48,r,T),L('q'+n,430,102+j*48,good?'✓ match':'✗',{an:'start',fs:15,t:good?'ok':'bad'})],`(${n}) ${o}`))});
 st.push(S(2,[L('ans',260,282,'Answer (C): 46, 34, 42, 23, 52, 33',{fs:16,t:'ok'})],'(C)'));
 DGH.push({title:'GATE 2010: kaunsa insertion order ye table banata hai?',H:300,code:['m = 10, h(k) = k mod 10, linear probing','table: 2:42 3:23 4:34 5:52 6:46 7:33','har option simulate karo, table se milao'],steps:st})}

/* 20 */{const gx=i=>18+i*21;
 DGH.push({title:'GATE 2020: double hashing, probe 1 for k = 90',H:230,code:['m = 23, h1(k) = k mod 23, h2(k) = 1 + (k mod 19)','probe i: (h1 + i·h2) mod 23','h1(90) = 21, h2(90) = 1 + 14 = 15','probe 1: (21 + 15) mod 23 = 36 mod 23 = 13'],steps:[
  S(0,[...Array(23)].map((_,i)=>B('s'+i,gx(i),70,'',{w:19,h:30,n:i%2?'':String(i),t:'fr'}))),
  S([0,1],[P('s21',{t:'hi',v:'0'}),L('p0',260,140,'probe 0: h1 = 90 mod 23 = 21',{fs:15,t:'b'})],'slot 21'),
  S(2,[L('p1',260,168,'step h2 = 1 + (90 mod 19) = 15',{fs:15})],'h2 = 15'),
  S(3,[P('s13',{t:'ok',v:'1'}),A('j','s21','s13',{arc:30,c:'y'}),L('p2',260,196,'(21 + 15) mod 23 = 36 − 23 = 13 (wrap)',{fs:17,t:'ok'})],'13')]})}

/* 21 */{const sl=['0','1','2','…','99'];
 DGH.push({title:'GATE 2014: 100 slots, first 3 slots empty after 3 inserts',H:230,code:['chaining, simple uniform hashing, m = 100','har key slot 0, 1, 2 se bachni chahiye: 97/100','keys independent → (97/100)³','= 97 × 97 × 97 / 100³ ≈ 0.913'],steps:[
  S(0,[...[0,1,2].map(i=>B('s'+i,60+i*60,60,'',{w:52,h:40,n:String(i),t:'fr'})),B('dots',240,60,'…',{w:52,h:40,t:'hd'}),B('rest',310,60,'97 slots',{w:150,h:40,n:'3..99',t:'ok'})]),
  S(1,[P('rest',{t:'hi'}),L('k1',260,150,'key 1: 97/100',{fs:15,t:'b'})],'0.97'),
  S(2,[L('k2',260,174,'key 2: 97/100,  key 3: 97/100',{fs:15,t:'b'})],'0.97 × 0.97 × 0.97'),
  S(3,[L('r',260,206,'(97/100)³ ≈ 0.9127',{fs:18,t:'ok'})],'(97 × 97 × 97)/100³')]})}

BVD.add("pds-graph",[["Graph representation", 0, 7], ["Hashing with chaining", 7, 10], ["Open addressing", 10, 16], ["Load factor, expected probes", 16, 18], ["GATE PYQs traced", 18, 21]],DGH);
})(BVD.h);
