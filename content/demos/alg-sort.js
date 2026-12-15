/* demos for alg-sort */
(function({S,B,A,L,G,K,P,X,row,TT,VALID,tf}){
/* groups: [["Binary search",0,4],["Merge sort",4,9],["Quick sort",9,14],["Heap sort",14,15],["Insertion, selection, bubble",15,19],["Counting & radix",19,21],["Lower bound, stability",21,24]] */
/* Day 5 · Searching and sorting demos */
const DSO=[];
const x0=(n,g)=>Math.round((520-n*g+6)/2);
/* a = [{id,v}] ; hl = {index:class} */
const ar=(a,o)=>{o=o||{};const n=o.n||a.length,g=o.g||Math.min(60,Math.floor(500/n)),hl=o.hl||{},s=o.x!=null?o.x:x0(n,g);
 return a.map((e,i)=>B((o.p||'e')+e.id,s+i*g,o.y!=null?o.y:60,e.v,{w:g-6,h:o.h||38,a:o.ix===false?'':String(i+(o.b||0)),t:hl[i]||'',fs:o.fs}))};
const mkA=v=>v.map((x,i)=>({id:i,v:x}));
const rng=(a,b,t)=>{const h={};for(let i=a;i<=b;i++)h[i]=t;return h};
const sw=(a,i,j)=>{const t=a[i];a[i]=a[j];a[j]=t};

/* 1 binary search */{const V=[3,8,15,21,34,47,59,62,78,90],a=mkA(V),st=[S([0,1],[ar(a,{y:70}),L('c',260,30,'x = 59 dhoondo',{t:'b',fs:16})])];let lo=0,hi=9,c=0;
 while(lo<=hi){const m=(lo+hi)>>1,h={...rng(0,lo-1,'gh'),...rng(hi+1,9,'gh')};h[m]='hi';c++;
  st.push(S(2,[ar(a,{y:70,hl:h}),P('c',{s:`lo = ${lo}, hi = ${hi}, mid = ${m}, a[mid] = ${V[m]}`})],'probes = '+c));
  if(V[m]===59){h[m]='ok';st.push(S(3,[ar(a,{y:70,hl:h}),P('e'+m,{m:'ok'}),L('r',260,190,'mil gaya: 4 probes = ⌊log₂ 10⌋ + 1',{t:'ok',fs:16})],'index 6'));break}
  if(V[m]<59){st.push(S(4,[P('c',{s:`${V[m]} < 59 → right half, lo = ${m+1}`}),Array.from({length:m-lo+1},(_,k)=>P('e'+(lo+k),{t:'gh'}))]));lo=m+1}
  else{st.push(S(5,[P('c',{s:`${V[m]} > 59 → left half, hi = ${m-1}`}),Array.from({length:hi-m+1},(_,k)=>P('e'+(m+k),{t:'gh'}))]));hi=m-1}}
 DSO.push({title:'Binary search: key 59',H:210,code:['lo = 0, hi = n - 1','while (lo <= hi)','  mid = (lo + hi) / 2','  if (a[mid] == x) return mid','  if (a[mid] < x) lo = mid + 1','  else hi = mid - 1'],steps:st})}

/* 2 buggy */{const a=mkA(Array(10).fill(2)),st=[S(0,[ar(a,{y:80}),L('c',260,30,'Y = sab 2,  x = 3',{t:'b',fs:16})])];
 [[0,9],[4,9],[6,9],[7,9],[8,9],[8,9]].forEach(([i,j],q)=>{const k=(i+j)>>1,h=rng(0,i-1,'gh');h[j]='fr';h[k]='hi';st.push(S(q===5?3:[1,2],[ar(a,{y:80,hl:h}),P('c',{s:`i = ${i}, j = ${j}, k = ${k}  →  2 < 3  →  i = k = ${k}`}),q===5?[P('e8',{t:'bad',sh:1}),L('r',260,190,'i = 8, j = 9 pe atak gaya: infinite loop',{t:'bad',fs:16})]:null],q===5?'infinite loop':''))});
 st.push(S(4,[P('e8',{t:'ok'}),P('r',{s:'fix: i = k + 1 → i = 9 → aage badhta hai',t:'ok'})],'option (C) pe fail'));
 DSO.push({title:'GATE 2008: i = k wala bug',H:210,code:['do {','  k = (i + j) / 2;','  if (Y[k] < x) i = k; else j = k;','} while (Y[k] != x && i < j);','sahi: i = k + 1; j = k - 1;'],steps:st})}

/* 3 31 probes */{const st=[],w=n=>n*14;let lo=0,hi=30;
 st.push(S(0,[G('g0',43,40,434,40,'31 locations: 0 … 0 1 … 1',{}),L('c',260,26,'pehla 1 kahan hai?',{t:'b',fs:16})]));
 [15,7,3,1].forEach((left,q)=>{const mid=(lo+hi)>>1;hi=mid-1;st.push(S([1,2],[B('m'+q,330,92+q*46,'A['+mid+']',{w:60,h:30,t:'hi'}),B('s'+q,43+lo*14,92+q*46,'',{w:Math.max(12,w(left)),h:30,t:'ok'}),L('t'+q,505,112+q*46,left+' bache',{an:'end',t:'b'})],'probes = '+(q+1)))});
 st.push(S(2,[B('m4',330,276,'A[0]',{w:60,h:30,t:'hi'}),L('t4',505,296,'0 bache',{an:'end',t:'b'})],'probes = 5'));
 st.push(S(3,L('r',260,340,'31 = 2⁵ − 1 → worst case 5 probes',{t:'ok',fs:17}),'5'));
 DSO.push({title:'GATE 2017: 31 bits, pehla 1 → 5 probes',H:360,code:['A = 0 0 … 0 1 1 … 1 (31 numbers)','middle probe karo: 1 mila → left me dhoondo','31 → 15 → 7 → 3 → 1 → 0','k probes → zyada se zyada 2^k − 1 locations'],steps:st})}

/* 4 bitonic */{const V=[2,5,9,14,20,17,11,6,3],bx=i=>38+i*50,bar=(i,t)=>B('b'+i,bx(i),230-V[i]*8,V[i],{w:44,h:V[i]*8,t:t||'',a:String(i+1)});
 DSO.push({title:'GATE 2025: bitonic array me search = Θ(log n)',H:310,code:['peak dhoondo: A[mid] < A[mid+1] → right, warna left','left part increasing: binary search','right part decreasing: ulti binary search','log n + log n + log n = Θ(log n)'],steps:[
  S(0,[V.map((_,i)=>bar(i)),L('c',260,290,'x = 6 dhoondo',{t:'b',fs:16})]),
  S(0,[bar(4,'hi'),bar(5,'fr'),P('c',{s:'mid = 5: 20 > 17 → peak yahan ya left me'})]),
  S(0,[bar(2,'hi'),bar(3,'fr'),bar(4),bar(5),P('c',{s:'mid = 3: 9 < 14 → right jao'})]),
  S(0,[bar(2),bar(3),bar(4,'ok'),P('c',{s:'peak = 20 (index 5)'})],'peak = 5'),
  S(1,[[0,1,2,3,4].map(i=>bar(i,'gh')),P('c',{s:'left part me 6 nahi mila (log n)'})]),
  S(2,[bar(6,'hi'),P('c',{s:'right part: mid = 7, 11 > 6 → decreasing, aur right'})]),
  S(2,[bar(6),bar(7,'ok'),P('b7',{m:'ok'}),P('c',{s:'6 mila index 8 pe'})],'index 8'),
  S(3,P('c',{s:'3 binary searches → Θ(log n)',t:'ok'}),'Θ(log n)')]})}

/* 5 merge */{const La=[2,7,9],Ra=[3,5,12,15],st=[];const lx=i=>40+i*56,rx=i=>270+i*56,ox=i=>66+i*56;
 st.push(S(0,[La.map((v,i)=>B('l'+i,lx(i),40,v,{w:50,t:'fr'})),Ra.map((v,i)=>B('r'+i,rx(i),40,v,{w:50})),L('ll',115,24,'L (m = 3)',{t:'b'}),L('rl',380,24,'R (n = 4)',{t:'b'}),G('o',56,140,400,62,'',{})]));
 let i=0,j=0,k=0,c=0;while(i<3&&j<4){c++;const p=La[i]<=Ra[j];st.push(S(1,[P('l'+i,{s:1}),P('r'+j,{s:1}),L('c',260,120,`${La[i]} vs ${Ra[j]}`,{t:'b',fs:16})],'comparisons = '+c));
  const key=p?'l'+i:'r'+j;st.push(S(2,[P(key,{x:ox(k),y:150,t:'ok',s:0}),P(p?'r'+j:'l'+i,{s:0})],'comparisons = '+c));k++;p?i++:j++}
 const rest=[];while(i<3)rest.push(P('l'+i++,{x:ox(k++),y:150,t:'ok'}));while(j<4)rest.push(P('r'+j++,{x:ox(k++),y:150,t:'ok'}));
 st.push(S(3,[rest,P('c',{s:'bache hue seedha copy (no comparison)'})],'comparisons = '+c));
 st.push(S(4,L('r',260,240,`yahan ${c} comparisons; range min(3, 4) = 3 se 3 + 4 − 1 = 6`,{t:'ok',fs:15}),'5'));
 DSO.push({title:'Merge: do sorted lists',H:260,code:['L aur R dono sorted','dono ke front compare karo','chhota wala output me (tie pe L: stable)','ek list khatam → doosri copy','comparisons: min(m, n) … m + n − 1'],steps:st})}

/* 6 GATE 2026 void merges */{const A0=[10,7,8,19,41,35,25,31],g=58,X=i=>30+i*g,ro=(p,y,v,t)=>v.map((x,i)=>B(p+i,X(i),y,x,{w:50,h:32,t:(t&&t[i])||''}));
 const L1=[7,10,8,19,35,41,25,31],L2=[7,8,10,19,25,31,35,41];const c4=(a)=>a.flatMap(x=>Array(8/a.length).fill(x?'ok':'bad'));
 DSO.push({title:'GATE 2026: void merges gino → 3',H:330,code:['void merge: last(L) ≤ first(R) → output = L phir R','level 1: (10,7) (8,19) (41,35) (25,31)','level 2: (7 10 | 8 19) (35 41 | 25 31)','level 3: (7 8 10 19 | 25 31 35 41)'],steps:[
  S(0,[ro('a',20,A0)]),
  S(1,[ro('b',90,L1,c4([0,1,0,1])),L('v1',260,148,'8 ≤ 19 ✓, 25 ≤ 31 ✓ → 2 void',{t:'b'})],'void = 2'),
  S(2,[ro('c',170,L2,c4([0,0])),L('v2',260,228,'10 > 8 ✗, 41 > 25 ✗ → 0 void',{t:'b'})],'void = 2'),
  S(3,[ro('d',250,L2,c4([1])),L('v3',260,310,'19 ≤ 25 ✓ → 1 void, total 3',{t:'ok',fs:16})],'3')]})}

/* 7 straight 2-way */{const A0=[20,47,15,8,9,4,40,30,12,17],st=[S(0,ar(mkA(A0),{y:60,ix:false}))];let a=mkA(A0);
 [2,4,8,16].forEach((s,q)=>{const n=[];for(let i=0;i<10;i+=s)n.push(...a.slice(i,i+s).sort((x,y)=>x.v-y.v));a=n;const h={};a.forEach((_,i)=>h[i]=(Math.floor(i/s)%2)?'fr':'ok');st.push(S(q+1,[ar(a,{y:60,ix:false,hl:h}),L('c',260,140,`pass ${q+1}: sorted blocks of ${s>10?10:s}`,{t:'b',fs:16}),q===1?L('r',260,170,'GATE 1999 ka answer yahi: 8 15 20 47 | 4 9 30 40 | 12 17',{t:'ok'}):X('r')],a.map(e=>e.v).join(' ')))});
 DSO.push({title:'Straight 2-way merge sort passes (GATE 1999)',H:200,code:['20 47 15 8 9 4 40 30 12 17','pass 1: pairs merge (size 2)','pass 2: size 4 blocks','pass 3: size 8 blocks','pass 4: poora → ⌈log₂ 10⌉ = 4 passes'],steps:st})}

/* 8 k-way */{const Ls=[[2,9],[4,6],[1,8]],st=[],lx=i=>60+i*56;const key=(r,c)=>'k'+r+c;
 st.push(S(0,[Ls.map((l,r)=>[L('n'+r,44,48+r*48,'L'+(r+1),{an:'end',t:'b'}),l.map((v,c)=>B(key(r,c),lx(c),24+r*48,v,{w:48,h:36}))]),G('h',250,20,240,60,'min-heap (size k = 3)',{}),G('o',30,200,460,52,'',{}),L('ol',48,190,'output',{t:'b'})]));
 const pos=[0,0,0];let hp=[[2,0,0],[4,1,0],[1,2,0]],k=0;const hx=i=>262+i*74;
 const show=()=>hp.map((e,i)=>P(key(e[1],e[2]),{x:hx(i),y:26,t:i?'fr':'hi'}));
 hp.sort((a,b)=>a[0]-b[0]);st.push(S(1,show()));
 while(hp.length){const e=hp.shift();const r=e[1],c=e[2]+1;const el=[P(key(e[1],e[2]),{x:40+k*74,y:206,t:'ok'})];k++;if(c<2)hp.push([Ls[r][c],r,c]);hp.sort((a,b)=>a[0]-b[0]);st.push(S(2,[el,show()],Ls.flat().sort((a,b)=>a-b).slice(0,k).join(' ')))}
 st.push(S(3,L('r',260,290,'har element: O(log k) → total Θ(n log k); k = log n → n log log n',{t:'ok',fs:13}),'Θ(n log k)'));
 DSO.push({title:'k-way merge with min-heap (GATE 2005)',H:310,code:['k sorted lists, total n elements','har list ka front heap me','delete-min → output, usi list ka agla insert','n baar O(log k)'],steps:st})}

/* 9 comparisons on sorted */{const R=[['Insertion','n − 1','7','ok'],['Merge','4 + 4 + 4','12',''],['Selection','n(n − 1)/2','28','bad'],['Quick (last pivot)','7 + 6 + … + 1','28','bad']];
 DSO.push({title:'GATE 2021: pehle se sorted array, kam comparisons?',H:300,code:['23 32 45 69 72 73 89 97 (n = 8, sorted)','insertion: har naya element sirf left wale se','merge: har merge me min(m, n) comparisons','selection hamesha poora scan','quick, last pivot: split 7 : 0'],steps:[
  S(0,ar(mkA([23,32,45,69,72,73,89,97]),{y:20,ix:false})),
  ...R.map((r,i)=>S(i+1,[B('a'+i,40,86+i*48,r[0],{w:170,h:38,fs:15}),B('b'+i,220,86+i*48,r[1],{w:160,h:38,fs:15}),B('c'+i,390,86+i*48,r[2],{w:70,h:38,t:r[3]||'fr'})],r[0]+': '+r[2])),
  S(1,P('c0',{m:'ok'}),'Insertion sort')]})}

/* 10 lomuto */{let a=mkA([2,8,7,1,3,5,6,4]);const st=[S(0,[ar(a,{y:60,hl:{7:'hi'}}),L('c',260,26,'pivot = 4 (last)',{t:'b',fs:16})])];let i=-1;
 for(let j=0;j<7;j++){const h={...rng(0,i,'ok'),...rng(i+1,j-1,'bad'),7:'hi'};h[j]='fr';if(a[j].v<=4){const v=a[j].v;i++;sw(a,i,j);const h2={...rng(0,i,'ok'),...rng(i+1,j,'bad'),7:'hi'};st.push(S([2,3],[ar(a,{y:60,hl:h2}),P('c',{s:`j = ${j}: ${v} ≤ 4 → i = ${i}, swap(a[${i}], a[${j}])`})],'i = '+i))}
  else{h[j]='bad';st.push(S(1,[ar(a,{y:60,hl:h}),P('c',{s:`j = ${j}: ${a[j].v} > 4 → kuch nahi`})],'i = '+i))}}
 sw(a,i+1,7);st.push(S(4,[ar(a,{y:60,hl:{...rng(0,i,'ok'),...rng(i+2,7,'bad'),[i+1]:'hi'}}),P('c',{s:'swap(a[i + 1], pivot) → pivot final jagah pe'}),L('r',260,150,'left ≤ 4 < right · comparisons = n − 1 = 7',{t:'ok',fs:15})],a.map(e=>e.v).join(' ')));
 DSO.push({title:'Quick sort partition (Lomuto, last pivot)',H:180,code:['x = a[hi]; i = lo − 1','for j = lo … hi − 1','  if (a[j] <= x)','    i++, swap(a[i], a[j])','swap(a[i+1], a[hi])'],steps:st})}

/* 11 GATE 2014 comparisons */{const X=(i)=>24+i*40,ro=(p,y,v,o)=>v.map((x,i)=>B(p+i,X(i)+(o||0),y,x,{w:36,h:32,t:i===0?'hi':''}));
 DSO.push({title:'GATE 2014: t₁ (sorted) vs t₂',H:330,code:['first element = pivot, partition = n − 1 comparisons','{1 2 3 4 5}: har baar split 0 : n − 1','{4 1 5 3 2}: pivot 4 → {1 3 2} aur {5}','t₁ = 10 > t₂ = 7'],steps:[
  S(0,[ro('a',16,[1,2,3,4,5]),L('la',238,38,'4',{t:'b'}),ro('p',16,[4,1,5,3,2],245),L('lp',484,38,'4',{t:'b'})]),
  S(1,[ro('b',66,[2,3,4,5]),L('lb',238,88,'+ 3',{t:'b'})]),
  S(1,[ro('c',116,[3,4,5]),L('lc',238,138,'+ 2',{t:'b'})]),
  S(1,[ro('d',166,[4,5]),L('ld',238,188,'+ 1',{t:'b'}),ro('e',216,[5]),L('r1',130,284,'t₁ = 4 + 3 + 2 + 1 = 10',{t:'bad',fs:16})],'t₁ = 10'),
  S(2,[ro('q',66,[1,3,2],245),B('q9',430,66,5,{w:36,h:32}),L('lq',404,88,'+ 2',{t:'b'})]),
  S(2,[ro('s',116,[3,2],285),L('ls',404,138,'+ 1',{t:'b'}),L('r2',390,284,'t₂ = 4 + 2 + 1 = 7',{t:'ok',fs:16})],'t₂ = 7'),
  S(3,L('f',260,316,'t₁ > t₂',{t:'b',fs:18}),'t₁ > t₂')]})}

/* 12 worst pivot prob */DSO.push({title:'GATE 2019: worst pivot ki probability 2/25',H:210,code:['25 distinct elements, pivot random','worst = split 0 : 24 → pivot sabse chhota ya sabse bada','P = 2/25 = 0.08'],steps:[
 S(0,[Array.from({length:25},(_,i)=>B('p'+i,10+i*20,60,'',{w:16,h:50})),L('c',260,30,'sorted order me 25 possible pivots',{t:'b',fs:15})]),
 S(1,[P('p0',{t:'bad'}),P('p24',{t:'bad'}),L('a',20,136,'smallest',{an:'start',t:'bad'}),L('b',506,136,'largest',{an:'end',t:'bad'})]),
 S(1,[Array.from({length:13},(_,i)=>P('p'+(i+6),{t:'ok'})),L('g',260,136,'beech wale: accha split',{t:'ok'})]),
 S(2,L('r',260,186,'2 / 25 = 0.08',{t:'ok',fs:18}),'0.08')]});

/* 13 pivot identify */{const V=[3,1,2,5,9,7,8,12],a=mkA(V),st=[S(0,ar(a,{y:60,ix:false}))];
 [[0,'right me 1, 2 chhote hain'],[3,'left 3 1 2 < 5 < right 9 7 8 12'],[4,'right me 7, 8 chhote'],[6,'left me 9 bada'],[7,'left sab chhote, right khaali']].forEach(([i,s])=>{const ok=V.slice(0,i).every(x=>x<V[i])&&V.slice(i+1).every(x=>x>V[i]);const h={};V.forEach((x,k)=>{if(k<i)h[k]=x<V[i]?'ok':'bad';if(k>i)h[k]=x>V[i]?'fr':'bad'});h[i]='hi';st.push(S(1,[V.map((_,k)=>P('e'+k,{m:null})),ar(a,{y:60,ix:false,hl:h}),P('e'+i,{m:ok?'ok':'x'}),L('c',260,140,`${V[i]}: ${s}`,{t:ok?'ok':'bad',fs:15})],ok?V[i]+' pivot ho sakta hai':V[i]+' nahi'))});
 st.push(S(2,[V.map((_,k)=>P('e'+k,{t:(k===3||k===7)?'ok':'',m:(k===3||k===7)?'ok':null})),P('c',{s:'5 aur 12',t:'ok'})],'5, 12'));
 DSO.push({title:'Partition ke baad array: pivot kaun tha?',H:170,code:['3 1 2 5 9 7 8 12','left sab chhote AUR right sab bade hone chahiye','kai candidates ho sakte hain'],steps:st})}

/* 14 quickselect */{const V=[7,2,9,4,8,1,5];
 DSO.push({title:'Quickselect: 3rd smallest (GATE 2015 code)',H:290,code:['p = partition(a, n)   // first element pivot','if (p + 1 == k) return a[p]','if (p + 1 > k) → left: (a, p, k)','else → right: (a + p + 1, n − p − 1, k − p − 1)','average Θ(n), worst Θ(n²)'],steps:[
  S(0,[ar(mkA(V),{y:20,hl:{0:'hi'},p:'a',ix:false}),L('c',260,84,'pivot 7, k = 3',{t:'b',fs:15})]),
  S(0,[ar(mkA([2,4,1,5,7,9,8]),{y:100,hl:{...rng(0,3,'ok'),4:'hi',...rng(5,6,'bad')},p:'b',ix:false}),P('c',{s:'p = 4 → 7 is 5th smallest'})],'p + 1 = 5 > 3'),
  S(2,[[5,6].map(i=>P('b'+i,{t:'gh'})),P('b4',{t:'gh'}),P('c',{s:'5 > 3 → sirf left part {2 4 1 5}, k = 3 wahi'})]),
  S(0,[ar(mkA([1,2,4,5]),{y:190,hl:{0:'ok',1:'hi',2:'bad',3:'bad'},p:'c',ix:false,g:60}),L('d',260,256,'pivot 2 → p = 1 → 2nd smallest',{t:'b',fs:15})],'p + 1 = 2 < 3'),
  S(3,[P('c0',{t:'gh'}),P('c1',{t:'gh'}),P('d',{s:'2 < 3 → right part {4 5}, k = 3 − 1 − 1 = 1'})]),
  S(1,[P('c2',{t:'ok',m:'ok'}),P('d',{s:'{4 5} ka 1st smallest = 4',t:'ok'})],'4')]})}

/* 15 heap sort */{let a=[16,14,10,8,7,9],n=6;const dp=i=>31-Math.clz32(i),px=i=>Math.round(520*((i-(1<<dp(i)))+.5)/(1<<dp(i)));
 const sc=(m)=>a.map((v,j)=>{const i=j+1;return [B('r'+v,60+j*68,210,v,{w:60,h:34,t:i>n?'ok':(m&&m[i])||'',a:String(i)}),i<=n?B('t'+v,px(i)-22,14+dp(i)*62,v,{w:44,h:34,t:(m&&m[i])||''}):null,i<=n&&i>1?A('e'+i,'t'+a[(i>>1)-1],'t'+v,{v:1,c:'mu'}):null]});
 const st=[S(0,sc(),'16 14 10 8 7 9')];
 while(n>1){const mx=a[0];sw(a,0,n-1);n--;st.push(S(1,[X('t'+mx,'e'+(n+1)),sc({1:'hi'})],a.join(' ')));
  let k=1,mv=0;while(true){let b=k;for(const c of [2*k,2*k+1])if(c<=n&&a[c-1]>a[b-1])b=c;if(b===k)break;sw(a,k-1,b-1);k=b;mv=1}if(mv)st.push(S(2,sc({[k]:'fr'}),a.join(' ')))}
 n=0;st.push(S(3,[X(...a.map(v=>'t'+v)),sc()],a.join(' ')));
 DSO.push({title:'Heap sort: root ↔ last, phir heapify',H:270,code:['build max-heap: Θ(n)','swap(a[1], a[n]); n−−   // max end pe fix','root ko sift-down: O(log n)','n − 1 baar → Θ(n log n), space O(1), stable nahi'],steps:st})}

/* 16 insertion */{let a=mkA([5,2,4,6,1,3]);const st=[S(0,ar(a,{y:60,hl:{0:'ok'}}))];let sh=0;
 for(let i=1;i<6;i++){const v=a[i].v;st.push(S(1,[ar(a,{y:60,hl:{...rng(0,i-1,'ok'),[i]:'hi'}}),L('c',260,30,`key = ${v}`,{t:'b',fs:16})],'shifts = '+sh));let j=i,c=0;while(j>0&&a[j-1].v>v){sw(a,j,j-1);j--;c++}sh+=c;st.push(S([2,3],[ar(a,{y:60,hl:{...rng(0,i,'ok'),[j]:'hi'}}),P('c',{s:`${v} ko ${c} position left (${c} shift)`})],'shifts = '+sh))}
 st.push(S(4,[ar(a,{y:60,hl:rng(0,5,'ok')}),P('c',{s:'total shifts = 9 = inversions',t:'ok'})],'9'));
 DSO.push({title:'Insertion sort: shifts = inversions',H:150,code:['for i = 1 … n − 1','  key = a[i]','  while (j > 0 && a[j−1] > key)','    ek right shift, j−−','time = Θ(n + inversions)'],steps:st})}

/* 17 selection */{let a=mkA([5,2,4,6,1,3]);const st=[S(0,ar(a,{y:60}))];let s=0;
 for(let i=0;i<5;i++){let m=i;for(let j=i+1;j<6;j++)if(a[j].v<a[m].v)m=j;st.push(S(1,[ar(a,{y:60,hl:{...rng(0,i-1,'ok'),[i]:'fr',[m]:'hi'}}),L('c',260,30,`min of [${i}..5] = ${a[m].v} (${5-i} comparisons)`,{t:'b',fs:16})],'swaps = '+s));if(m!==i){sw(a,i,m);s++}st.push(S(2,ar(a,{y:60,hl:rng(0,i,'ok')}),'swaps = '+s))}
 st.push(S(3,[ar(a,{y:60,hl:rng(0,5,'ok')}),P('c',{s:'comparisons 5 + 4 + 3 + 2 + 1 = 15, swaps '+s+' ≤ n − 1',t:'ok'})],'swaps = '+s));
 DSO.push({title:'Selection sort: har pass max 1 swap',H:150,code:['for i = 0 … n − 2','  unsorted part ka min dhoondo','  a[i] se swap','comparisons n(n − 1)/2 hamesha, swaps ≤ n − 1'],steps:st})}

/* 18 bubble */{let a=mkA([5,4,3,2,1]);const st=[S(0,[ar(a,{y:60}),L('c',260,30,'descending order = worst case',{t:'b',fs:16})],'swaps = 0')];let s=0;
 for(let i=0;i<4;i++)for(let j=0;j<4-i;j++){sw(a,j,j+1);s++;st.push(S([1,2,3],[ar(a,{y:60,hl:{...rng(5-i,4,'ok'),[j]:'fr',[j+1]:'hi'}}),P('c',{s:`pass ${i+1}: swap`})],'swaps = '+s))}
 st.push(S(4,[ar(a,{y:60,hl:rng(0,4,'ok')}),P('c',{s:'n = 5: 10 swaps = 5·4/2',t:'ok'}),L('r',260,150,'n = 30: 30·29/2 = 435 (GATE 2025)',{t:'ok',fs:16})],'435'));
 DSO.push({title:'Bubble sort: swaps = inversions (GATE 2025: 435)',H:175,code:['for i = 0 … n − 2','  for j = 0 … n − i − 2','    if (a[j] > a[j+1])','      swap','reverse sorted: n(n − 1)/2 swaps'],steps:st})}

/* 19 cocktail */{let a=mkA([3,5,1,4,6,2]);const st=[S(0,[ar(a,{y:60}),L('c',260,30,'descending bubble, dono direction',{t:'b',fs:15})])];
 const f=(i)=>{if(a[i].v<a[i+1].v){sw(a,i,i+1);st.push(S(1,[ar(a,{y:60,hl:{[i]:'hi',[i+1]:'fr'}}),P('c',{s:`forward i = ${i}: swap`})],a.map(e=>e.v).join(' ')))}};
 const b=(i)=>{if(a[i].v>a[i-1].v){sw(a,i,i-1);st.push(S(2,[ar(a,{y:60,hl:{[i-1]:'hi',[i]:'fr'}}),P('c',{s:`backward i = ${i}: swap`})],a.map(e=>e.v).join(' ')))}};
 for(let r=0;r<2;r++){for(let i=0;i<=4;i++)f(i);for(let i=5;i>=1;i--)b(i)}
 st.push(S(3,[ar(a,{y:60,hl:{3:'ok'}}),P('c',{s:'array[3] = 3',t:'ok'})],'3'));
 DSO.push({title:'GATE 2017: do taraf wala bubble → 3',H:150,code:['3 5 1 4 6 2','forward: if (a[i] < a[i+1]) swap','backward: if (a[i] > a[i−1]) swap','printf(array[3])'],steps:st})}

/* 20 counting */{const V=[2,5,3,0,2,3,0,3],ix=i=>50+i*54,cx=i=>104+i*54;const cnt=[0,0,0,0,0,0];
 const st=[S(0,[L('la',42,40,'A',{an:'end',t:'b'}),V.map((v,i)=>B('a'+i,ix(i),16,v,{w:48,h:36})),L('lc',96,124,'C',{an:'end',t:'b'}),cnt.map((c,i)=>B('c'+i,cx(i),100,0,{w:48,h:36,n:String(i)}))])];
 V.forEach(v=>cnt[v]++);st.push(S(1,[cnt.map((c,i)=>P('c'+i,{v:c,t:'fr'}))],'count: '+cnt.join(' ')));
 for(let i=1;i<6;i++)cnt[i]+=cnt[i-1];st.push(S(2,[cnt.map((c,i)=>P('c'+i,{v:c,t:'hi'}))],'prefix: '+cnt.join(' ')));
 st.push(S(3,[L('lb',42,218,'B',{an:'end',t:'b'}),V.map((_,i)=>B('b'+i,ix(i),194,'',{w:48,h:36,t:'gh',a:String(i+1)}))]));
 for(let j=7;j>=0;j--){const v=V[j],p=cnt[v];cnt[v]--;st.push(S(3,[j<7?P('a'+(j+1),{t:'gh'}):null,P('a'+j,{t:'hi'}),[0,1,2,3,4,5].map(i=>P('c'+i,{t:i===v?'hi':'',v:cnt[i]})),P('b'+(p-1),{v:v,t:'ok'}),L('m',260,270,`A[${j+1}] = ${v} → B[${p}], C[${v}]−−`,{t:'b',fs:15})],''))}
 st.push(S(4,P('m',{s:'0 0 2 2 3 3 3 5 · right se left → stable',t:'ok'}),'0 0 2 2 3 3 3 5'));
 DSO.push({title:'Counting sort: count, prefix sum, place',H:285,code:['C[0..k] = 0','har v: C[v]++','prefix sum: C[v] = kitne ≤ v (aakhri jagah)','j = n → 1: B[C[A[j]]] = A[j]; C[A[j]]−−','Θ(n + k)'],steps:st})}

/* 21 radix */{let a=mkA([329,457,657,839,436,720,355]);const st=[S(0,[a.map((e,i)=>B('e'+e.id,30,14+i*38,e.v,{w:80,h:32})),L('h0',70,296,'start',{t:'b'})])];
 [1,10,100].forEach((d,q)=>{const s=a.map(e=>e).sort((x,y)=>Math.floor(x.v/d)%10-Math.floor(y.v/d)%10);a=s;const cxx=150+q*125;
  st.push(S(q+1,[a.map((e,i)=>[B('p'+q+e.id,cxx,14+i*38,e.v,{w:80,h:32,t:q===2?'ok':'hi',m:null}),A('r'+q+e.id,q?'p'+(q-1)+e.id:'e'+e.id,'p'+q+e.id,{hz:1,c:'mu'})]),q?a.map(e=>P('p'+(q-1)+e.id,{t:''})):null,L('h'+(q+1),cxx+40,296,['units','tens','hundreds'][q],{t:'b'})],a.map(e=>e.v).join(' ')))});
 DSO.push({title:'Radix sort (LSD): units → tens → hundreds',H:310,code:['d = 3 digits, base 10','units digit pe stable sort','tens digit pe stable sort (units ka order bacha)','hundreds digit pe stable sort','Θ(d(n + b)); range n³, base n → Θ(n) (GATE 1992)'],steps:st})}

/* 22 decision tree */{const nd=(k,x,y,v,t,w)=>B(k,x-(w||64)/2,y,v,{w:w||64,h:32,t:t||'',fs:14});const ed=(k,f,t,c)=>A(k,f,t,{v:1,c:c||'mu'});
 DSO.push({title:'Decision tree n = 3: lower bound ⌈log₂ n!⌉',H:330,code:['har internal node = ek comparison','har leaf = ek permutation → kam se kam n! leaves','height h wale tree me ≤ 2^h leaves','2^h ≥ n! → h ≥ log₂(n!) = Θ(n log n)','n = 5: ⌈log₂ 120⌉ = 7 (GATE 1991)'],steps:[
  S(0,nd('r',260,14,'a : b','hi')),
  S(0,[nd('l',130,86,'b : c'),nd('q',390,86,'a : c'),ed('e1','r','l'),ed('e2','r','q'),L('t1',170,46,'a < b',{}),L('t2',350,46,'a > b',{})]),
  S(1,[nd('l1',50,164,'a b c','ok',76),nd('l2',180,164,'a : c'),nd('q1',330,164,'b a c','ok',76),nd('q2',450,164,'b : c'),ed('e3','l','l1'),ed('e4','l','l2'),ed('e5','q','q1'),ed('e6','q','q2')]),
  S(1,[nd('m1',130,240,'a c b','ok',76),nd('m2',225,240,'c a b','ok',76),nd('n1',385,240,'b c a','ok',76),nd('n2',478,240,'c b a','ok',76),ed('e7','l2','m1'),ed('e8','l2','m2'),ed('e9','q2','n1'),ed('e10','q2','n2')],'6 leaves = 3!'),
  S([2,3],L('c',260,308,'height = 3 = ⌈log₂ 6⌉ comparisons worst case',{t:'ok',fs:16}),'3'),
  S(4,P('c',{s:'n = 5 → ⌈log₂ 120⌉ = ⌈6.9⌉ = 7'}),'7')]})}

/* 23 stability */{const st=[];const pr=[['5a',5],['3',3],['5b',5],['1',1]];let a=pr.map((p,i)=>({id:i,v:p[0],k:p[1]}));const h=m=>({y:60,g:80,ix:false,hl:m});
 st.push(S(0,[ar(a,h({0:'hi',2:'fr'})),L('c',260,30,'5a pehle, 5b baad me',{t:'b',fs:16})]));
 sw(a,0,3);st.push(S(1,[ar(a,h({0:'ok',3:'hi',2:'fr'})),P('c',{s:'pass 1: min 1 ↔ 5a → 5a kood ke end pe'})],'1 3 5b 5a'));
 st.push(S(1,[ar(a,h({0:'ok',1:'ok',3:'hi',2:'fr'})),P('c',{s:'pass 2, 3: koi swap nahi'})],'1 3 5b 5a'));
 st.push(S(2,[ar(a,h({0:'ok',1:'ok',2:'bad',3:'bad'})),P('c',{s:'order ulta ho gaya: 5b, 5a → NOT stable',t:'bad'})],'not stable'));
 const b=[{id:3,v:'1'},{id:1,v:'3'},{id:0,v:'5a'},{id:2,v:'5b'}];st.push(S(3,[ar(b,h({0:'ok',1:'ok',2:'ok',3:'ok'})),P('c',{s:'insertion sort: equal pe ruk jaata hai → 5a, 5b',t:'ok'})],'stable'));
 DSO.push({title:'Stable kya hai: selection vs insertion',H:130,code:['input: 5a 3 5b 1','selection sort ka door wala swap','equal keys ka order bigda','insertion / merge / counting: order same'],steps:st})}

/* 24 min comparisons neither */DSO.push({title:'GATE 2015: na min na max → sirf 3 comparisons',H:190,code:['koi bhi 3 elements lo','aapas me compare karo (max 3)','beech wala: ek usse bada, ek chhota → na min, na max','n kuch bhi ho → Θ(1)'],steps:[
 S(0,[ar(mkA([42,17,88,5,63,29,71]),{y:50,ix:false,hl:{0:'hi',1:'hi',2:'hi'}})]),
 S(1,[L('c',260,130,'17 < 42,  42 < 88',{t:'b',fs:16})],'2-3 comparisons'),
 S(2,[P('e0',{t:'ok',m:'ok'}),P('e1',{t:'fr'}),P('e2',{t:'fr'}),P('c',{s:'42: usse chhota 17, usse bada 88'})]),
 S(3,L('r',260,168,'Θ(1) · "largest nahi" ke liye 1 comparison (GATE 2025)',{t:'ok',fs:14}),'Θ(1)')]});

BVD.add("alg-sort",[["Binary search", 0, 4], ["Merge sort", 4, 9], ["Quick sort", 9, 14], ["Heap sort", 14, 15], ["Insertion, selection, bubble", 15, 19], ["Counting & radix", 19, 21], ["Lower bound, stability", 21, 24]],DSO);
})(BVD.h);
