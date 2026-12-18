/* demos for alg-basics */
(function({S,B,A,L,G,K,P,X,row,TT,VALID,tf}){
/* groups: [["Growth & notation",0,4],["Loops ka time",4,8],["Recursion trees & master",8,14],["Divide & conquer",14,19],["Space complexity",19,21],["Day 8 revisit",21,32]] */
/* Day 5 · Asymptotics and divide & conquer demos */
const DAB=[];
const tb=(p,xs,ws,y,vals,t,o)=>vals.map((v,i)=>B(p+i,xs[i],y,v,Object.assign({w:ws[i],h:32,fs:14,t:Array.isArray(t)?(t[i]||''):(t||'')},o||{})));
const nd=(k,cx,y,v,t,w,o)=>B(k,Math.round(cx-(w||56)/2),y,v,Object.assign({w:w||56,h:32,t:t||'',fs:14},o||{}));
const ed=(k,f,t,c)=>A(k,f,t,{v:1,c:c||'mu'});

/* 1 growth table */{const xs=[10,96,168,240,322,412],ws=[80,66,66,76,84,98];const R=[['4','2','2','8','16','16'],['16','4','4','64','256','65536'],['64','6','8','384','4096','1.8·10¹⁹'],['256','8','16','2048','65536','1.2·10⁷⁷']];
 DAB.push({title:'n badhao, dekho kaun kitna badhta hai',H:260,code:['log n < √n < n log n < n² < 2ⁿ','n 4 guna → log n me sirf + 2','√n 2 guna, n² 16 guna, 2ⁿ ki power 4 guna'],steps:[
  S(0,tb('h',xs,ws,14,['n','log₂ n','√n','n log n','n²','2ⁿ'],'hd')),
  ...R.map((r,i)=>S(i?[1,2]:0,[tb('r'+i,xs,ws,58+i*44,r,i===3?['hi','ok','ok','fr','fr','bad']:['hi'])],'n = '+r[0])),
  S(0,L('c',260,250,'bade n pe order fix: log < √ < n log n < n² < 2ⁿ',{t:'ok',fs:15}),'')]})}

/* 2 big O definition */{const ns=[1,4,8,10,12,16],x=i=>40+i*80,s=3.2;const f=n=>3*n+10,g=n=>4*n;
 DAB.push({title:'Big-O definition: 3n + 10 = O(n), c = 4, n₀ = 10',H:320,code:['f(n) = 3n + 10,  c·g(n) = 4n','f(n) ≤ 4n kab? 3n + 10 ≤ 4n → n ≥ 10','n₀ = 10 ke baad hamesha ≤ → O(n)','f(n) ≥ 3n hamesha → Ω(n) → Θ(n)'],steps:[
  S(0,[ns.map((n,i)=>B('f'+i,x(i),270-f(n)*s,f(n),{w:30,h:Math.round(f(n)*s),fs:13,t:'fr'})),ns.map((n,i)=>L('n'+i,x(i)+31,292,'n = '+n,{})),L('c',20,24,'f = 3n + 10',{an:'start',t:'b'})]),
  S(0,[ns.map((n,i)=>B('g'+i,x(i)+32,270-g(n)*s,g(n),{w:30,h:Math.round(g(n)*s),fs:13})),P('c',{s:'f = 3n + 10 (left) vs 4n (right)'})]),
  S(1,ns.map((n,i)=>P('g'+i,{t:n>=10?'ok':'bad'})),'n ≥ 10'),
  S(2,L('r',20,50,'n₀ = 10 se aage 4n hamesha upar → f = O(n)',{an:'start',t:'ok',fs:15}),'O(n)'),
  S(3,P('r',{s:'f ≥ 3n bhi → Ω(n) → f = Θ(n)'}),'Θ(n)')]})}

/* 3 limit test */{const xs=[20,130,250,370],ws=[100,110,110,130];
 DAB.push({title:'Limit test: f/g kahan jaata hai?',H:290,code:['lim f/g = 0 → f = o(g) (aur O)','lim f/g = constant → f = Θ(g)','lim f/g = ∞ → f = ω(g) (aur Ω)','log₂n/n → 0: log hamesha polynomial se haarta hai'],steps:[]});
 const d=DAB[DAB.length-1];const val=n=>[String(n),(1/n).toString(),((n*n+2*n)/(n*n)).toFixed(3).replace(/0+$/,'').replace(/\.$/,''),(Math.log2(n)/n).toFixed(3)];
 d.steps=[S(0,tb('h',xs,ws,14,['n','n / n²','(n²+2n)/n²','log₂ n / n'],'hd')),...[10,100,1000].map((n,i)=>S([0,1],tb('r'+i,xs,ws,58+i*42,val(n),['hi']),'n = '+n)),
  S([0,1],[tb('z',xs,ws,188,['n → ∞','0','1','0'],['hi','ok','fr','ok'])]),
  S([0,1,3],tb('y',xs,ws,234,['matlab','n = o(n²)','Θ(n²)','o(n)'],['hd','ok','fr','ok']),'GATE 2023: n = O(n²), o(n²) ✓; Ω, Θ ✗')]}

/* 4 log trick */DAB.push({title:'Log lene ka tareeka (GATE 2021: 10ⁿ, n^log n, n^√n)',H:300,code:['power wale functions ka log lo','log(n^log n) = (log n)²','log(n^√n) = √n · log n','log(10ⁿ) = n · log 10','n = 65536: 256 < 4096 < 217706'],steps:[
 S(0,[nd('a',90,30,'n^(log n)','fr',120),nd('b',260,30,'n^(√n)','fr',120),nd('c',430,30,'10ⁿ','fr',120)]),
 S(1,[nd('a1',90,110,'(log n)²','hi',120),ed('e1','a','a1','y')]),
 S(2,[nd('b1',260,110,'√n · log n','hi',120),ed('e2','b','b1','y')]),
 S(3,[nd('c1',430,110,'n · log 10','hi',120),ed('e3','c','c1','y')]),
 S(4,[nd('a2',90,190,'16² = 256','ok',120),nd('b2',260,190,'256·16 = 4096','ok',130),nd('c2',430,190,'≈ 217706','ok',120),ed('e4','a1','a2'),ed('e5','b1','b2'),ed('e6','c1','c2')]),
 S(4,L('r',260,270,'n^(log n)  <  n^(√n)  <  10ⁿ',{t:'ok',fs:18}),'f2, f3, f1')]});

/* 5 i *= 2 */{const st=[S(0,[L('c',260,26,'n = 50',{t:'b',fs:16}),G('g',20,60,480,50,'',{})])];let c=0;for(let i=1;i<=50;i*=2){const k=c++;st.push(S([1,2],[k?P('i'+(k-1),{t:'ok'}):null,B('i'+k,30+k*76,66,i,{w:68,h:38,t:'hi',a:'2^'+k})],'count = '+c))}
 st.push(S(1,[P('i5',{t:'ok'}),L('x',260,160,'64 > 50 → stop',{t:'bad',fs:15})],'count = 6'));
 st.push(S(3,L('r',260,200,'6 = ⌊log₂ 50⌋ + 1 = 5 + 1 → Θ(log n)',{t:'ok',fs:17}),'Θ(log n)'));
 DAB.push({title:'Loop: i *= 2 → ⌊log₂ n⌋ + 1 (GATE 2007)',H:220,code:['i = 1','while (i <= n)','  count++, i = i * 2','body ⌊log₂ n⌋ + 1 baar'],steps:st})}

/* 6 harmonic */{const n=12,st=[S(0,[L('c',350,22,'j → 1 … 11',{t:'b'})])];let tot=0;const ks=[];for(let i=1;i<=6;i++){const d=[];for(let j=1;j<n;j+=i)d.push(j);tot+=d.length;st.push(S(1,[L('l'+i,60,52+i*34-20,'i = '+i,{an:'end',t:'b'}),d.map(j=>B('d'+i+'_'+j,70+j*32,48+(i-1)*34,j,{w:28,h:26,fs:12,t:i%2?'fr':'ok'})),L('k'+i,505,66+(i-1)*34,String(d.length),{an:'end',t:'b'})],'printf = '+tot))}
 st.push(S(2,L('r',260,280,'n/1 + n/2 + n/3 + … = n(1 + 1/2 + 1/3 + …)',{t:'b',fs:15})));
 st.push(S(3,L('q',260,308,'= n · Hₙ = Θ(n log n)',{t:'ok',fs:17}),'Θ(n log n)'));
 DAB.push({title:'GATE 2017: j += i → n·Hₙ = Θ(n log n)',H:325,code:['for (i = 1; i <= n; i++)','  for (j = 1; j < n; j += i)  printf','total = Σ n/i','Hₙ = Θ(log n)'],steps:st})}

/* 7 geometric loop */{const st=[];let c=0,x=14;const st0=S(0,L('c',260,26,'n = 64: har baar i aadha',{t:'b',fs:16}));st.push(st0);[64,32,16,8,4,2,1].forEach((i,k)=>{c+=i;const w=Math.max(14,Math.round(i*3.4));st.push(S([0,1],[B('b'+k,x,60,i>=8?i:'',{w,h:46,t:k%2?'fr':'ok'}),L('t',260,150,[64,32,16,8,4,2,1].slice(0,k+1).join(' + '),{t:'b',fs:15})],'count = '+c));x+=w+6});
 st.push(S(2,L('r',260,186,'= 127 = 2n − 1 → Θ(n), n log n NAHI',{t:'ok',fs:17}),'Θ(n)'));
 DAB.push({title:'i aadha, andar i baar → Θ(n)',H:210,code:['for (i = n; i > 0; i /= 2)','  for (j = 0; j < i; j++) count++','geometric series: pehla term hi sab kuch'],steps:st})}

/* 8 GATE 2015 fun1 */DAB.push({title:'GATE 2015: fun1 ka return value ≈ n log log n',H:300,code:['for i = 1 … n − 1:','  p = 0; for (j = n; j > 1; j /= 2) ++p;','  for (k = 1; k < p; k *= 2) ++q;','return q'],steps:[
 S(0,[L('c',260,26,'n = 65536',{t:'b',fs:16})]),
 S(1,[nd('j',120,60,'j: 65536 → 1','fr',170),nd('p',360,60,'p = 16 = log n','hi',170),A('a1','j','p',{hz:1,c:'y'})],'p = 16'),
 S(2,[nd('k',120,130,'k: 1 2 4 8','fr',170),nd('q',360,130,'q += 4 = log p','hi',170),A('a2','k','q',{hz:1,c:'y'})],'har i pe + 4'),
 S(0,[nd('t',260,200,'65535 × 4 = 262140','ok',220)],'q = 262140'),
 S(3,L('r',260,270,'q ≈ n · log(log n)  (p har i pe reset hota hai)',{t:'ok',fs:15}),'n log log n')]});

/* 9 tree 2T(n/2)+n */{const lv=(p,y,n,v,t)=>Array.from({length:n},(_,i)=>nd(p+i,40+(380*(i+.5))/n,y,v,t,n===8?40:n===4?62:n===2?80:90));const es=(p,q,n)=>Array.from({length:n},(_,i)=>ed('e'+q+i,p+(i>>1),q+i));const sm=(i,y,s)=>L('s'+i,510,y,s,{an:'end',t:'b',fs:15});
 DAB.push({title:'Recursion tree: T(n) = 2T(n/2) + n',H:310,code:['root ka kaam n','har node → 2 children, size aadha','har level ka total = n','levels = log₂ n + 1','total = n log n'],steps:[
  S(0,[lv('a',16,1,'n','hi'),sm(0,38,'n')]),
  S(1,[lv('b',84,2,'n/2','fr'),es('a','b',2),sm(1,106,'2·n/2 = n')]),
  S(1,[lv('c',152,4,'n/4','fr'),es('b','c',4),sm(2,174,'n')]),
  S(2,[lv('d',220,8,'n/8','fr'),es('c','d',8),sm(3,242,'n')]),
  S([3,4],L('r',260,296,'n per level × log₂ n levels = Θ(n log n)',{t:'ok',fs:17}),'Θ(n log n)')]})}

/* 10 unequal tree */{const sm=(i,y,s,t)=>L('s'+i,512,y,s,{an:'end',t:t||'b',fs:15});const bar=(i,y,w)=>B('w'+i,20,y,'',{w,h:16,t:'ok'});
 DAB.push({title:'GATE 2021: T(n/2) + T(2n/5) + 7n → Θ(n)',H:330,code:['root: 7n','level 1: 7(n/2) + 7(2n/5) = 7n · 0.9','level 2: 7n · 0.9²','0.9 < 1 → geometric: 7n / (1 − 0.9) = 70n','fractions ka sum 1 hota toh n log n'],steps:[
  S(0,[nd('r',210,14,'7n','hi',80),sm(0,36,'7n'),bar(0,220,400)]),
  S(1,[nd('a',110,84,'7n/2','fr',80),nd('b',310,84,'14n/5','fr',80),ed('e1','r','a'),ed('e2','r','b'),sm(1,106,'0.9 × 7n'),bar(1,240,360)]),
  S(2,[nd('c',60,154,'7n/4','',72),nd('d',155,154,'7n/5','',72),nd('e',265,154,'7n/5','',72),nd('f',360,154,'28n/25','',80),ed('e3','a','c'),ed('e4','a','d'),ed('e5','b','e'),ed('e6','b','f'),sm(2,176,'0.81 × 7n'),bar(2,260,324)]),
  S(3,[bar(3,280,292),L('r2',440,276,'ghat raha hai…',{t:'b'})]),
  S(3,L('z',260,318,'7n ≤ T(n) ≤ 70n → Θ(n)',{t:'ok',fs:17}),'Θ(n)')]})}

/* 11 master */{const bars=(p,x,ws,t)=>ws.map((w,i)=>B(p+i,x+75-w/2,70+i*30,'',{w,h:24,t:t}));
 DAB.push({title:'Master theorem: leaves vs root',H:300,code:['T(n) = aT(n/b) + f(n), compare n^(log_b a) vs f(n)','case 1: leaves jeete → Θ(n^(log_b a))','case 2: barabar → Θ(n^(log_b a) · log n)','case 3: root jeeta → Θ(f(n))'],steps:[
  S(0,[L('h1',95,30,'4T(n/2) + n',{t:'b',fs:15}),L('h2',260,30,'2T(n/2) + n',{t:'b',fs:15}),L('h3',425,30,'2T(n/2) + n²',{t:'b',fs:15}),L('n1',95,52,'n² vs n',{}),L('n2',260,52,'n vs n',{}),L('n3',425,52,'n vs n²',{})]),
  S(1,[bars('a',20,[18,36,72,146],'ok'),L('r1',95,220,'neeche bada: leaves',{t:'b'}),L('q1',95,250,'Θ(n²)',{t:'ok',fs:17})],'case 1'),
  S(2,[bars('b',185,[100,100,100,100],'hi'),L('r2',260,220,'har level same',{t:'b'}),L('q2',260,250,'Θ(n log n)',{t:'ok',fs:17})],'case 2'),
  S(3,[bars('c',350,[146,73,36,18],'fr'),L('r3',425,220,'upar bada: root',{t:'b'}),L('q3',425,250,'Θ(n²)',{t:'ok',fs:17})],'case 3'),
  S(0,L('z',260,286,'bar ki chaudai = us level ka total kaam',{}))]})}

/* 12 sqrt */{const v=['65536','256','16','4','2'],e=['2¹⁶','2⁸','2⁴','2²','2¹'];const st=[];v.forEach((x,i)=>st.push(S(i?1:0,[nd('v'+i,60+i*100,40,x,'hi',80),nd('m'+i,60+i*100,110,'m = '+(16>>i),'fr',80),i?[P('v'+(i-1),{t:'ok'}),A('a'+i,'v'+(i-1),'v'+i,{hz:1,c:'y'})]:null],'step '+i)));
 st.push(S(2,[P('v4',{t:'ok'}),L('r',260,190,'m aadha hota hai → log₂ m = log₂ log₂ n = 4 steps',{t:'b',fs:15})],'4 steps'));
 st.push(S(3,L('q',260,222,'T(√n) + 1 → Θ(log log n)',{t:'ok',fs:16})));
 st.push(S(4,L('z',260,252,'2T(√n) + 1: 1 + 2 + 4 + … + 2⁴ ≈ 2·16 → Θ(log n)',{t:'ok',fs:16}),'Θ(log n)'));
 DAB.push({title:'√n recurrence: n = 2^m substitution (GATE 2017)',H:270,code:['n = 65536 = 2¹⁶, m = 16','√n lo → m aadha','log log n steps','T(√n) + 1 → log log n (2007)','2T(√n) + 1 → log n (2006, 2017)'],steps:st})}

/* 13 hanoi */{const px=p=>90+p*170,st=[];const pegs=[[3,2,1],[],[]];const dw={1:44,2:76,3:108};
 const sc=h=>pegs.map((s,p)=>s.map((d,i)=>B('d'+d,px(p)-dw[d]/2,170-i*34,d,{w:dw[d],h:30,t:d===h?'hi':'fr'})));
 st.push(S(0,[[0,1,2].map(p=>[B('p'+p,px(p)-62,206,'ABC'[p],{w:124,h:28,t:'hd'})]),sc()],'moves = 0'));let c=0;
 (function h(n,a,b,m){if(!n)return;h(n-1,a,m,b);pegs[b].push(pegs[a].pop());c++;st.push(S([1,2,3],[sc(n),L('c',260,40,`disk ${n}: ${'ABC'[a]} → ${'ABC'[b]}`,{t:'b',fs:16})],'moves = '+c));h(n-1,m,b,a)})(3,0,2,1);
 st.push(S(4,P('c',{s:'T(3) = 2·3 + 1 = 7 = 2³ − 1',t:'ok'}),'Θ(2ⁿ)'));
 DAB.push({title:'Towers of Hanoi: T(n) = 2T(n − 1) + 1 = 2ⁿ − 1',H:250,code:['3 disks A → C','n − 1 disks A → B','sabse bada A → C','n − 1 disks B → C','2ⁿ − 1 moves'],steps:st})}

/* 14 f table josephus */{const f=[0,1];for(let n=2;n<=12;n++)f[n]=n%2?2*f[n>>1]+1:2*f[n>>1]-1;const x=n=>6+(n-1)*43;const st=[S(0,[L('a',260,20,'n',{t:'b'}),Array.from({length:12},(_,i)=>B('n'+(i+1),x(i+1),30,i+1,{w:38,h:28,t:'hd'})),B('f1',x(1),70,1,{w:38,h:34,t:'ok'})],'f(1) = 1')];
 for(let n=2;n<=12;n++)st.push(S(n%2?2:1,[n>2?P('f'+(n-1),{t:''}):P('f1',{t:''}),B('f'+n,x(n),70,f[n],{w:38,h:34,t:'hi'}),L('c',260,136,`f(${n}) = 2·f(${n>>1}) ${n%2?'+':'−'} 1 = ${f[n]}`,{t:'b',fs:16})],'f('+n+') = '+f[n]));
 st.push(S(3,[[1,3,7].map(n=>P('f'+n,{t:'ok'})),P('f12',{t:''}),P('c',{s:'f(2ⁿ − 1) = 2ⁿ − 1 ✓: 1, 3, 7',t:'ok'})],'A ✓'));
 st.push(S(3,[[1,3,7].map(n=>P('f'+n,{t:''})),[2,4,8].map(n=>P('f'+n,{t:'ok'})),P('c',{s:'f(2ⁿ) = 1 ✓'})],'A, B ✓'));
 st.push(S(3,[[2,4,8].map(n=>P('f'+n,{t:''})),[5,10].map(n=>P('f'+n,{t:'ok'})),P('c',{s:'f(5) = 3, f(10) = 5 → f(5·2ⁿ) = 2^(n+1) + 1 ✓'})],'A, B, C ✓'));
 st.push(S(3,[P('f5',{t:'bad'}),P('f10',{t:''}),P('c',{s:'f(2² + 1) = f(5) = 3 ≠ 5 → D ✗',t:'bad'})],'A, B, C'));
 DAB.push({title:'GATE 2022: f(2n), f(2n + 1) recurrence',H:160,code:['f(1) = 1','f(2n) = 2f(n) − 1','f(2n + 1) = 2f(n) + 1','table bana ke options check'],steps:st})}

/* 15 min max */{const V=[8,3,9,1,6,4,7,2],st=[],x=i=>30+i*58;st.push(S(0,V.map((v,i)=>B('v'+i,x(i),20,v,{w:50,h:34})),'comparisons = 0'));
 const W=[],Lo=[];for(let p=0;p<4;p++){const a=V[2*p],b=V[2*p+1];W.push(Math.max(a,b));Lo.push(Math.min(a,b))}
 st.push(S(1,[0,1,2,3].map(p=>{const hi=V[2*p]>V[2*p+1]?2*p:2*p+1,lo=hi===2*p?2*p+1:2*p;return [P('v'+hi,{t:'ok'}),P('v'+lo,{t:'fr'}),K('k'+p,x(2*p),x(2*p+1)+50,74,'1',{up:1})]}),'comparisons = 4'));
 st.push(S(1,[0,1,2,3].map(p=>[B('w'+p,30+p*58,120,W[p],{w:50,h:34,t:'ok'}),B('l'+p,272+p*58,120,Lo[p],{w:50,h:34,t:'fr'}),]).concat([L('lw',142,112,'winners',{t:'ok'}),L('ll',384,112,'losers',{t:'b'})]),'comparisons = 4'));
 st.push(S(2,[P('w1',{t:'hi',m:'ok'}),L('m1',142,184,'max = 9 (3 comparisons)',{t:'b'})],'comparisons = 7'));
 st.push(S(3,[P('l1',{t:'hi',m:'ok'}),L('m2',384,184,'min = 1 (3 comparisons)',{t:'b'})],'comparisons = 10'));
 st.push(S(4,L('r',260,230,'n/2 + 2(n/2 − 1) = 3n/2 − 2:  n = 8 → 10,  n = 100 → 148',{t:'ok',fs:15}),'148'));
 DAB.push({title:'Min + max pairs se: 3n/2 − 2 (GATE 2014: 148)',H:250,code:['8 numbers','n/2 pairs: har pair 1 comparison','winners me max: n/2 − 1','losers me min: n/2 − 1','alag-alag karte toh 2n − 3'],steps:st})}

/* 16 tournament */{const L0=[5,2,9,4,8,1,7,3];const T=[L0];while(T[T.length-1].length>1){const a=T[T.length-1],b=[];for(let i=0;i<a.length;i+=2)b.push(Math.max(a[i],a[i+1]));T.push(b)}const cx=(l,i)=>520*(i+.5)/T[l].length;
 const st=[S(0,L0.map((v,i)=>nd('t0_'+i,cx(0,i),220,v,'',46)))];let c=0;for(let l=1;l<T.length;l++){c+=T[l].length;st.push(S(0,T[l].map((v,i)=>[nd('t'+l+'_'+i,cx(l,i),220-l*66,v,l===3?'ok':'fr',46),ed('e'+l+i+'a','t'+(l-1)+'_'+2*i,'t'+l+'_'+i),ed('e'+l+i+'b','t'+(l-1)+'_'+(2*i+1),'t'+l+'_'+i)]),'comparisons = '+c))}
 st.push(S(1,[P('t2_1',{t:'hi'}),P('t1_0',{t:'hi'}),P('t0_3',{t:'hi'}),L('c',260,288,'9 se seedha haare: 8, 5, 4 (log₂ 8 = 3)',{t:'b',fs:15})],'comparisons = 7'));
 st.push(S(2,[P('t2_1',{m:'ok'}),P('c',{s:'inka max = 8 → 2 comparisons → total 7 + 2 = 9'})],'9'));
 st.push(S(3,P('c',{s:'n + ⌈log₂ n⌉ − 2 = 8 + 3 − 2 = 9 ✓  (n = 64: 68)',t:'ok'}),'9'));
 DAB.push({title:'Largest aur second largest: tournament',H:305,code:['max: n − 1 comparisons (tournament)','second max = unme se jo winner se haare','un log₂ n ka max: log₂ n − 1','total n + ⌈log₂ n⌉ − 2'],steps:st})}

/* 17 kadane */{const V=[-5,-10,6,3,-1,-2,13,4,-9,-1,4,12,-3,0],x=i=>8+i*36;let cur=0,best=-1e9;const st=[S(0,[V.map((v,i)=>B('a'+i,x(i),30,v,{w:33,h:32,fs:13,a:String(i)}))])];
 V.forEach((v,i)=>{const fresh=i===0||cur<0;cur=fresh?v:cur+v;best=Math.max(best,cur);st.push(S(fresh?1:2,[i?P('a'+(i-1),{t:''}):null,P('a'+i,{t:'hi'}),B('c'+i,x(i),110,cur,{w:33,h:32,fs:13,t:cur===best?'ok':''}),L('m',260,180,fresh?`naya start: cur = ${cur}`:`cur + (${v}) = ${cur}`,{t:'b',fs:16})],'best = '+best))});
 st.push(S(3,[P('a13',{t:''}),[2,3,4,5,6,7,8,9,10,11].map(i=>P('a'+i,{t:'ok'})),K('k',x(2),x(11)+33,212,'sum 29',{up:1}),P('m',{s:'index 2 … 11'})],'29'));
 DAB.push({title:'GATE 2019: max subarray sum → 29 (Kadane)',H:245,code:['cur = best = −∞','cur < 0 → yahan se naya start: cur = A[i]','warna cur = cur + A[i]','best = max(best, cur)'],steps:st})}

/* 18 power */{const xs=[30,130,250,380],ws=[80,100,110,110];let r=1,a=2,b=5;const st=[S(0,[tb('h',xs,ws,14,['step','res','a','b'],'hd'),tb('r0',xs,ws,58,['start',1,2,5],'')],'res · a^b = 32')];let i=1;
 while(b){let t;if(b%2===0){a*=a;b/=2;t=1}else{r*=a;b--;t=2}st.push(S(t,[tb('r'+i,xs,ws,58+i*42,[b%2===0&&t===2?'b odd':'b even',r,a,b],['',t===2?'hi':'',t===1?'hi':'','hi'])],'res · a^b = '+r*Math.pow(a,b)));i++}
 st.push(S(3,L('c',260,58+i*42+20,'invariant: X^Y = res · a^b hamesha 32 → answer (C)',{t:'ok',fs:16}),'32'));
 DAB.push({title:'GATE 2016: fast power ka loop invariant',H:310,code:['res = 1, a = X = 2, b = Y = 5','b even: a = a·a, b = b/2','b odd: res = res·a, b = b − 1','X^Y = res · a^b, Θ(log Y) steps'],steps:st})}

/* 19 flowchart 2016 */DAB.push({title:'GATE 2016: flowchart me sabse zyada A(n/2) calls',H:340,code:['Start ke baad pehla call','decision 1: right branch me 2 calls','decision 2: neeche branch me 1 call','decision 3: left branch me 1 call','5 calls → T = 5T(n/2) + O(1) → n^(log₂ 5) = n^2.32'],steps:[
 S(0,[nd('s',130,12,'Start','hd',80),nd('a1',130,66,'A(n/2)','hi',80),ed('e1','s','a1')],'calls = 1'),
 S(1,[nd('d1',130,126,'?','fr',50),ed('e2','a1','d1'),nd('b1',45,126,'A(n/2)','gh',70),A('e3','d1','b1',{hz:1,c:'mu'}),nd('a2',240,126,'A(n/2)','hi',80),nd('a3',340,126,'A(n/2)','hi',80),A('e4','d1','a2',{hz:1,c:'y'}),A('e5','a2','a3',{hz:1,c:'y'})],'calls = 3'),
 S(2,[nd('d2',440,126,'?','fr',50),A('e6','a3','d2',{hz:1,c:'y'}),nd('a4',440,196,'A(n/2)','hi',80),ed('e7','d2','a4','y')],'calls = 4'),
 S(3,[nd('d3',440,260,'?','fr',50),ed('e8','a4','d3','y'),nd('a5',330,260,'A(n/2)','hi',80),A('e9','d3','a5',{hz:1,c:'y'})],'calls = 5'),
 S(4,L('r',180,324,'α = log₂ 5 = 2.32',{t:'ok',fs:17}),'2.32')]});

/* 20 fib stack */{const pos={f4:[200,10,'fib(4)'],f3:[110,70,'fib(3)'],f2b:[300,70,'fib(2)'],f2:[60,130,'fib(2)'],f1b:[160,130,'fib(1)'],f1:[35,190,'fib(1)'],f0:[105,190,'fib(0)'],g1:[260,130,'fib(1)'],g0:[335,130,'fib(0)']},par={f3:'f4',f2b:'f4',f2:'f3',f1b:'f3',f1:'f2',f0:'f2',g1:'f2b',g0:'f2b'};
 const st=[],stk=[];let mx=0,c=0;const show=()=>[0,1,2,3].map(i=>stk[i]?B('k'+i,400,206-i*48,pos[stk[i]][2],{w:96,h:40,fs:14,t:i===stk.length-1?'hi':'fr'}):{k:'k'+i,del:1});
 const go=k=>{stk.push(k);c++;mx=Math.max(mx,stk.length);st.push(S(1,[nd(k,pos[k][0],pos[k][1],pos[k][2],'hi',62,{fs:13}),par[k]?ed('e'+k,par[k],k):null,show(),c===1?[L('sl',448,276,'stack',{t:'b'})]:null],`calls = ${c}, max depth = ${mx}`));Object.keys(par).filter(x=>par[x]===k).forEach(go);stk.pop();st.push(S(2,[P(k,{t:'ok'}),show()],`calls = ${c}, max depth = ${mx}`))};go('f4');
 st.push(S(3,L('r',200,262,'9 calls, par stack me max 4 frames',{t:'ok',fs:16}),'time ≈ 1.618ⁿ, space Θ(n)'));
 DAB.push({title:'Space = depth, calls nahi: fib(4)',H:290,code:['fib(n) = fib(n−1) + fib(n−2)','call → frame push','return → frame pop','space Θ(n), time exponential'],steps:st})}

/* 21 array frames */DAB.push({title:'Frame me array: space = sizes ka sum',H:290,code:['void f(n) { int a[n]; f(n/2); f(n/2); }','stack: n, n/2, n/4, … (ek hi path)','pop ke baad doosra call wahi jagah use karta hai','total n + n/2 + n/4 + … = 2n → Θ(n)'],steps:[
 S(0,[B('a',20,20,'a[n]',{w:240,h:40,t:'fr'}),L('c',400,44,'f(n)',{t:'b',fs:15})],'n'),
 S(1,[B('b',20,70,'a[n/2]',{w:120,h:40,t:'fr'}),L('c2',400,94,'pehla f(n/2)',{t:'b',fs:15})],'3n/2'),
 S(1,[B('d',20,120,'n/4',{w:60,h:40,t:'fr'}),B('e',20,170,'',{w:30,h:40,t:'fr'}),L('c3',400,144,'f(n/4), …',{t:'b',fs:15})],'≈ 2n'),
 S(2,[X('d','e','c3'),P('b',{t:'gh'}),P('c2',{s:'return → pop'})],'n'),
 S(2,[P('b',{t:'hi'}),P('c2',{s:'doosra f(n/2): wahi jagah'})],'3n/2'),
 S(3,L('r',260,250,'max space = n(1 + 1/2 + 1/4 + …) = 2n = Θ(n)',{t:'ok',fs:16}),'Θ(n)')]});

/* ===== Day 8 revisit ===== */
const tl=(k,y,s,t,fs,x,an)=>L(k,x||260,y,s,{t:t||'b',fs:fs||15,an:an||'middle'});
/* 22 s += i */{const st=[S(0,[tl('h',24,'n = 30','b',16)],'i = 1, s = 1')];let i=1,s=1,c=0;while(s<=30){st.push(S([1,2],[c?P('b'+(c-1),{t:''}):null,B('b'+c,14+c*70,60,s,{w:62,h:40,t:'hi',a:'i = '+i}),tl('m',150,`s = ${s} ≤ 30 → chala`,'b')],'count = '+(c+1)));c++;i++;s+=i}
 st.push(S(1,[P('b'+(c-1),{t:''}),tl('m',150,`s = ${s} > 30 → stop`,'bad')],'count = '+c));
 st.push(S(3,[tl('r',190,`s = i(i + 1)/2 > n → i ≈ √(2n) → Θ(√n)`,'ok',16)],'Θ(√n)'));
 DAB.push({title:'Loop: s += i → Θ(√n)',H:215,code:['i = 1, s = 1','while (s <= n)','  i++, s += i','s = 1 + 2 + 3 + … + i'],steps:st})}

/* 23 i = i*i */DAB.push({title:'Loop: i = i × i → Θ(log log n)',H:230,code:['for (i = 2; i < n; i = i*i)','i = 2^1, 2^2, 2^4, 2^8, 2^16','power double hoti hai','2^(2^k) = n → k = log₂ log₂ n'],steps:[
 S(0,[tl('h',24,'n = 65536','b',16),nd('a0',50,50,'2','hi',80)],'count = 1'),
 ...['4','16','256'].map((v,k)=>S(1,[P('a'+k,{t:''}),nd('a'+(k+1),154+k*104,50,v,'hi',80),A('e'+k,'a'+k,'a'+(k+1),{hz:1,c:'y'})],'count = '+(k+2))),
 S(1,[P('a3',{t:''}),nd('a4',466,50,'65536','bad',80),A('e3','a3','a4',{hz:1,c:'mu'}),tl('m',120,'65536 < 65536 nahi → stop','bad')],'count = 4'),
 S(2,[[1,2,4,8,16].map((p,i)=>L('p'+i,50+i*104,150,'2^'+p,{t:'b',fs:15}))]),
 S(3,[tl('r',196,'log₂ log₂ 65536 = log₂ 16 = 4 ✓','ok',17)],'Θ(log log n)')]});

/* 24 triple loop */{const n=5,xs=[40,150,290,410],ws=[90,120,100,90],st=[S(0,[tb('h',xs,ws,14,['j','i kitni baar','n − j','j(n − j)'],'hd')],'n = 5')];let t=0;for(let j=1;j<=n;j++){t+=j*(n-j);st.push(S([1,2],[tb('r'+j,xs,ws,20+j*38,[j,j,n-j,j*(n-j)],['hi','','','ok'],{h:30})],'D = '+t))}
 st.push(S(3,[tl('r',270,'(n − 1)·n·(n + 1)/6 = 4·5·6/6 = 20 ✓','ok',17)],'one-sixth'));
 DAB.push({title:'GATE 2014: teen nested loops, Σ j(n − j)',H:290,code:['for i = 1..n, for j = i..n, for k = j+1..n','k loop: n − j multiplications','j ki value i = 1..j, yaani j baar','total = (n − 1)n(n + 1)/6'],steps:st})}

/* 25 IT 2008 */{const xs=[30,140,280,410],ws=[90,120,110,90],R=[[1,'1','1','1'],[4,'6','2','3'],[16,'20','4','5'],[64,'56','8','7']];
 DAB.push({title:'GATE IT 2008: √2·T(n/2) + √n',H:280,code:['T(n) = √2·T(n/2) + √n, T(1) = 1','√n se divide karo: S(n) = T(n)/√n','S(n) = S(n/2) + 1','T(n) = √n (log₂ n + 1)'],steps:[
  S([0,1],[tb('h',xs,ws,14,['n','T(n)','√n','T/√n'],'hd')]),
  ...R.map((r,i)=>S(i?2:0,[tb('r'+i,xs,ws,54+i*42,r,['hi','','','ok'])],'n = '+r[0]+': S = '+r[3])),
  S(2,[tl('m',238,'n 4 guna → S me + 2, yaani har double pe + 1','b')]),
  S(3,[tl('r',266,'T(64) = 8 × (6 + 1) = 56 ✓','ok',17)],'√n (log n + 1)')]})}

/* 26 GATE 2020 */DAB.push({title:'GATE 2020: T(n^(1/a)) + 1 → log_a log_b n',H:240,code:['a = 2, b = 2, n = 65536 = 2^16','har step: power ÷ a','power 1 hui → n = b → stop','steps = log_a (log_b n)'],steps:[
 S(0,[nd('a0',50,50,'2^16','hi',82)],'steps = 0'),
 ...['2^8','2^4','2^2','2^1'].map((v,k)=>S(k<3?1:2,[P('a'+k,{t:''}),nd('a'+(k+1),154+k*104,50,v,k<3?'hi':'ok',82),A('e'+k,'a'+k,'a'+(k+1),{hz:1,c:'y'}),L('l'+k,102+k*104,44,'√',{t:'b',fs:14})],'steps = '+(k+1))),
 S(3,[tl('m',140,'log_b n = 16, log₂ 16 = 4 steps','b',16)]),
 S(3,[tl('r',190,'T(n) = Θ(log_a log_b n)','ok',18)],'(A)')]});

/* 27 akra */{const bars=[[480,'n²'],[150,'5n²/16'],[47,''],[15,'']];DAB.push({title:'T(n/4) + T(n/2) + n² → Θ(n²)',H:280,code:['level 0: n²','level 1: (n/4)² + (n/2)² = n²(1/16 + 1/4)','har level × 5/16','Σ < 1 → root jeeta'],steps:[
 ...bars.map(([w,s],i)=>S(Math.min(i,2),[B('b'+i,20,20+i*50,s,{w,h:38,t:i?'':'ok'}),L('l'+i,Math.min(500,w+36),44+i*50,['','× 5/16','× 25/256','× 125/4096'][i],{an:'start',t:'b',fs:13})],'level '+i)),
 S(3,[tl('m',238,'n²(1 + 5/16 + 25/256 + …) = 16n²/11','b',16),tl('r',268,'geometric → Θ(n²), log nahi','ok',17)],'Θ(n²)')]})}

/* 28 2008 trace */{const f=[0,1];for(let i=2;i<9;i++)f.push(2*f[i-1]+3*f[i-2]);const x=i=>8+i*56;const st=[S(0,[f.map((v,i)=>B('f'+i,x(i),50,i<2?v:'',{w:52,h:40,fs:14,a:'n = '+i,t:i<2?'fr':'gh'}))],'f(0) = 0, f(1) = 1')];
 for(let i=2;i<9;i++)st.push(S(1,[i>2?P('f'+(i-3),{t:''}):null,P('f'+(i-2),{t:'hi'}),P('f'+(i-1),{t:'hi'}),P('f'+i,{v:f[i],t:'ok'}),tl('m',150,`2·${f[i-1]} + 3·${f[i-2]} = ${f[i]}`,'b',17)],'f('+i+') = '+f[i]));
 st.push(S(2,[tl('r',190,'f1: Θ(2ⁿ) calls, f2: Θ(n) loop, value dono ki 1640','ok',15)],'1640 and 1640'));
 DAB.push({title:'GATE 2008: f1(8) = f2(8) = 1640',H:210,code:['f(0) = 0, f(1) = 1','f(n) = 2·f(n − 1) + 3·f(n − 2)','f2 wahi recurrence loop se karta hai'],steps:st})}

/* 29 gcd */{let a=21,b=13,c=1;const xs=[60,200,340],ws=[110,110,120],st=[S(0,[tb('h',xs,ws,12,['n','m','n % m'],'hd')])];while(true){const r=a%b;st.push(S(r?[1,2]:1,[tb('r'+c,xs,ws,14+c*38,[a,b,r],['','',r?'hi':'ok'],{h:30})],'calls = '+c));if(!r)break;a=b;b=r;c++}
 st.push(S(3,[tl('r',36+(c+1)*38,'Fibonacci numbers = worst case, phir bhi Θ(log n)','ok')],'Θ(log n)'));
 DAB.push({title:'GATE 2007: gcd me kitni recursive calls?',H:56+(c+1)*38,code:['gcd(21, 13)','if (n % m == 0) return m','return gcd(m, n % m)','do calls me n aadhe se kam'],steps:st})}

/* 30 horner */DAB.push({title:"Horner's rule: degree 3 → 3 multiplications (GATE 2006)",H:260,code:['p(x) = 5 + 3x + 4x² + 2x³, x = 2','p(x) = 5 + x(3 + x(4 + x·2))','andar se bahar: × x, phir + agla coefficient','n multiplications, n additions'],steps:[
 S(0,[[5,3,4,2].map((v,i)=>nd('c'+i,80+i*120,20,v,'fr',70)),['a₀','a₁','a₂','a₃'].map((v,i)=>L('n'+i,80+i*120,70,v,{t:'b'}))]),
 S(1,[P('c3',{t:'hi'}),nd('r3',440,110,'2','hi',80)],'r = 2'),
 S(2,[P('c3',{t:''}),P('c2',{t:'hi'}),nd('r2',320,110,'2·2 + 4 = 8','ok',110),A('e2','r3','r2',{hz:1,c:'y'})],'1 multiplication'),
 S(2,[P('c2',{t:''}),P('c1',{t:'hi'}),nd('r1',190,110,'8·2 + 3 = 19','ok',116),A('e1','r2','r1',{hz:1,c:'y'})],'2 multiplications'),
 S(2,[P('c1',{t:''}),P('c0',{t:'hi'}),nd('r0',62,110,'19·2 + 5 = 43','ok',116),A('e0','r1','r0',{hz:1,c:'y'})],'3 multiplications'),
 S(3,[tl('r',200,'p(2) = 43, sirf 3 multiplications','ok',17),tl('rz',232,'seedha: 1 + 2 + 3 = 6 (powers dobara)','b',14)],'3')]});

/* 31 neither */DAB.push({title:'Na min na max: sirf 3 comparisons',H:230,code:['n distinct numbers, koi ek do jo min ya max na ho','pehle 3 lo, baaki ko dekho bhi mat','teen me se beech wala → answer'],steps:[
 S(0,[[7,2,5,9,1,8].map((v,i)=>B('v'+i,40+i*76,30,v,{w:62,h:40}))],'n = 6'),
 S(1,[[3,4,5].map(i=>P('v'+i,{dm:1})),[0,1,2].map(i=>P('v'+i,{t:'hi'}))],'3 elements'),
 S(1,[tl('m',120,'7 > 2,  5 > 2,  7 > 5','b',16)],'3 comparisons'),
 S(2,[P('v0',{t:''}),P('v1',{t:''}),P('v2',{t:'ok',m:'ok'}),tl('r',160,'5: ek isse bada hai, ek isse chhota','ok',16)],'5'),
 S(2,[tl('r2',200,'n 10 lakh ho tab bhi 3 → Θ(1)','b',15)],'Θ(1)')]});

/* 32 2^f */{const xs=[40,130,240,370],ws=[70,90,110,120];DAB.push({title:'f = O(g), par 2^f = O(2^g) nahi',H:270,code:['f = 2n, g = n  → f = O(g) ✓','2^f = 4ⁿ, 2^g = 2ⁿ','ratio 4ⁿ/2ⁿ = 2ⁿ → ∞','exponent ka constant exponential ka base badal deta hai'],steps:[
 S(0,[tb('h',xs,ws,14,['n','f/g','2^g','2^f / 2^g'],'hd')]),
 ...[2,5,10,20].map((n,i)=>S(i?2:1,[tb('r'+i,xs,ws,54+i*42,[n,2,Math.pow(2,n),Math.pow(2,n)],['hi','ok','',i?'bad':'bad'])],'ratio = '+Math.pow(2,n))),
 S(3,[tl('r',246,'f/g hamesha 2, par 2^f/2^g badhta hi jaata hai','bad',15)],'2^f ≠ O(2^g)')]})}

BVD.add("alg-basics",[["Growth & notation", 0, 4], ["Loops ka time", 4, 8], ["Recursion trees & master", 8, 14], ["Divide & conquer", 14, 19], ["Space complexity", 19, 21], ["Day 8 revisit", 21, 32]],DAB);
})(BVD.h);
