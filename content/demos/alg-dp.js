/* demos for alg-dp */
(function({S,B,A,L,G,K,P,X,row,TT,VALID,tf}){
/* groups: [["DP ki basics",0,3],["LCS family",3,11],["0/1 knapsack",11,15],["Matrix chain",15,20],["Coin change, subset sum",20,26],["Day 8 revisit",26,36]] */
/* Day 7 · Dynamic programming demos */
const DDP=[];
const T_=(k,y,s,t,fs,x,an)=>L(k,x||260,y,s,{t:t||'b',fs:fs||14,an:an||'middle'});
const c_=(k,x,y,v,w,t,o)=>B(k,x,y,v,Object.assign({w:w||44,h:30,rx:6,fs:13,t:t||''},o||{}));
/* DP grid: keys pre+i+'_'+j; row heads pre+'r'+i; col heads pre+'c'+j */
const gr=(pre,R,C,o)=>{const w=o.w||40,h=o.h||28,gp=4,hw=o.hw||w,x0=o.x!=null?o.x:Math.round((520-hw-(w+gp)*C.length)/2),y0=o.y||20;
 const X0=j=>x0+hw+gp+j*(w+gp),Y0=i=>y0+h+gp+i*(h+gp);
 return{k:(i,j)=>pre+i+'_'+j,X:X0,Y:Y0,w,h,bottom:Y0(R.length),
  head:()=>[R.map((r,i)=>B(pre+'r'+i,x0,Y0(i),r,{w:hw,h,t:'hd',fs:13})),C.map((c,j)=>B(pre+'c'+j,X0(j),y0,c,{w,h,t:'hd',fs:13}))],
  cell:(i,j,v,t)=>B(pre+i+'_'+j,X0(j),Y0(i),v,{w,h,rx:6,fs:13,t:t||''}),
  blank:(t)=>R.flatMap((_,i)=>C.map((_,j)=>B(pre+i+'_'+j,X0(j),Y0(i),'',{w,h,rx:6,fs:13,t:t||'gh'}))),
  row:(i,vs,t)=>vs.map((v,j)=>B(pre+i+'_'+j,X0(j),Y0(i),v,{w,h,rx:6,fs:13,t:t||''}))}};
const lcsT=(a,b)=>{const M=[...Array(a.length+1)].map(()=>Array(b.length+1).fill(0));for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)M[i][j]=a[i-1]===b[j-1]?M[i-1][j-1]+1:Math.max(M[i-1][j],M[i][j-1]);return M};

/* ===== basics ===== */
/* 1 fib tree */{const N=[['a',5,260,20],['b',4,150,80],['c',3,390,80],['d',3,90,140],['e',2,210,140],['f',2,340,140],['g',1,440,140],['h',2,50,200],['i',1,130,200]],E_=[['a','b'],['a','c'],['b','d'],['b','e'],['c','f'],['c','g'],['d','h'],['d','i']];
 const nd=([k,v,x,y])=>B(k,x-32,y,'fib('+v+')',{w:64,h:30,fs:13});
 const ed=E_.map(([u,v])=>A('e'+v,u,v,{v:1,c:'mu nm'}));
 DDP.push({title:'fib(5) recursion: overlapping subproblems',H:330,code:['fib(n) = fib(n−1) + fib(n−2)','fib(3) do baar, fib(2) teen baar solve hota hai','memo: pehli baar store, agli baar seedha answer','Θ(φⁿ) → Θ(n)'],steps:[
  S(0,[N.map(nd),ed],'fib(1), fib(0) wale bachche nahi dikhaye'),
  S(1,[P('c',{t:'bad'}),P('d',{t:'bad'}),T_('m',262,'fib(3): 2 baar','bad')]),
  S(1,[P('c',{t:''}),P('d',{t:''}),P('e',{t:'bad'}),P('f',{t:'bad'}),P('h',{t:'bad'}),P('m',{s:'fib(2): 3 baar'})]),
  S(2,[P('e',{t:'ok'}),P('h',{t:'hi'}),P('f',{t:'gh'}),P('c',{t:'ok'}),P('g',{t:'gh'}),P('m',{s:'table me mil gaya → neeche jaane ki zaroorat nahi',t:'ok'})]),
  S(3,[T_('m2',296,'n alag subproblems × O(1) kaam = Θ(n)','ok',15)],'Θ(n)')]})}
/* 2 tabulation */{const f=[0,1,1,2,3,5,8],x=i=>46+i*62;
 const st=[S(0,[f.map((v,i)=>B('f'+i,x(i),70,i<2?v:'',{w:54,h:40,a:'f['+i+']',t:i<2?'ok':'gh'})),T_('h',36,'bottom-up table (tabulation)')],'base cases')];
 for(let i=2;i<7;i++)st.push(S([1,2],[i>2?[P('f'+(i-3),{t:''})]:null,P('f'+(i-2),{t:'hi'}),P('f'+(i-1),{t:'hi'}),P('f'+i,{v:f[i],t:'ok'}),A('a1','f'+(i-2),'f'+i,{arc:34,c:'y'}),A('a2','f'+(i-1),'f'+i,{arc:16,c:'y'}),T_('m',178,`f[${i}] = ${f[i-2]} + ${f[i-1]} = ${f[i]}`)]));
 st.push(S(3,[P('m',{s:'sirf pichle 2 chahiye → O(1) space bhi possible',t:'ok'})],'8'));
 DDP.push({title:'Tabulation: chhote se bade ki taraf',H:200,code:['f[0] = 0, f[1] = 1','for i = 2..n','  f[i] = f[i−1] + f[i−2]','answer f[n], time Θ(n)'],steps:st})}
/* 3 GATE 2026 orders */{const T=[[1,1,1,1]];for(let i=1;i<4;i++){T.push([1]);for(let j=1;j<4;j++)T[i][j]=2*T[i-1][j]+3*T[i][j-1]}
 const a=gr('p',['0','1','2','3'],['0','1','2','3'],{x:10,y:46,w:44}),b=gr('q',['0','1','2','3'],['0','1','2','3'],{x:270,y:46,w:44}),base=g=>[0,1,2,3].flatMap(i=>[0,1,2,3].map(j=>g.cell(i,j,i&&j?'':1,i&&j?'gh':'fr')));
 const st=[S(0,[a.head(),b.head(),base(a),base(b),T_('ha',34,'B₁: row by row','b',14,130),T_('hb',34,'B₂: i + j = s','b',14,390)],'row 0, column 0 = 1')];
 const o1=[],o2=[];for(let i=1;i<4;i++)for(let j=1;j<4;j++)o1.push([i,j]);for(let s=2;s<=6;s++){const z=[];for(let i=1;i<4;i++)for(let j=1;j<4;j++)if(i+j===s)z.push([i,j]);o2.push(z)}
 let n=0;o2.forEach((z,q)=>{const take=q===4?9-n:2,p=o1.slice(n,n+take);n+=take;st.push(S([1,2],[p.map(([i,j])=>a.cell(i,j,T[i][j],'ok')),z.map(([i,j])=>b.cell(i,j,T[i][j],'ok')),T_('m',232,'B₂: s = '+(q+2)+' ke cells ko sirf s = '+(q+1)+' wale chahiye')]))});
 st.push(S(3,[P('m',{s:'dono tables same → dono algorithms sahi',t:'ok'})],'(A)'));
 DDP.push({title:'GATE 2026 Set 2: do alag filling orders',H:252,code:['T[i][j] = 2·T[i−1][j] + 3·T[i][j−1]','B₁: for i, for j','B₂: for s = 2..2n, jahan i + j = s','har cell se pehle upar aur left ready → sahi'],steps:st})}

/* ===== LCS family ===== */
const fillCells=(X1,Y1,title,code,o)=>{const M=lcsT(X1,Y1),R=['-',...X1],C=['-',...Y1],g=gr('t',R,C,{w:o.w||46,h:28,y:14});
 const st=[S(0,[g.head(),g.blank(),R.map((_,i)=>g.cell(i,0,0,'fr')),C.map((_,j)=>g.cell(0,j,0,'fr'))],'row 0, column 0 = 0')];let prev=[];
 for(let i=1;i<R.length;i++)for(let j=1;j<C.length;j++){const m=X1[i-1]===Y1[j-1];const dep=m?[[i-1,j-1]]:[[i-1,j],[i,j-1]];
  st.push(S(m?1:2,[prev,dep.map(([p,q])=>P(g.k(p,q),{t:'hi'})),g.cell(i,j,M[i][j],m?'ok':''),P('tr'+i,{t:'hd hi'}),P('tc'+j,{t:'hd hi'}),T_('m',g.bottom+20,m?`${X1[i-1]} = ${Y1[j-1]} → diagonal ${M[i-1][j-1]} + 1 = ${M[i][j]}`:`${X1[i-1]} ≠ ${Y1[j-1]} → max(${M[i-1][j]}, ${M[i][j-1]}) = ${M[i][j]}`,m?'ok':'b')]));
  prev=[dep.map(([p,q])=>P(g.k(p,q),{t:p===0||q===0?'fr':X1[p-1]===Y1[q-1]?'ok':''})),P('tr'+i,{t:'hd'}),P('tc'+j,{t:'hd'})]}
 st.push(S(3,[prev,P(g.k(R.length-1,C.length-1),{t:'hi',s:1}),T_('m',g.bottom+20,'LCS length = last cell = '+M[R.length-1][C.length-1],'ok',16)],String(M[R.length-1][C.length-1])));
 return{title,H:g.bottom+36,code,steps:st}};
/* 4 */DDP.push(fillCells('AGCAT','GAC','LCS table: AGCAT aur GAC',['L[i][0] = L[0][j] = 0','match: L[i−1][j−1] + 1','mismatch: max(upar, left)','answer = last cell'],{}));
/* 5 traceback */{const X1='AGCAT',Y1='GAC',M=lcsT(X1,Y1),R=['-',...X1],C=['-',...Y1],g=gr('t',R,C,{w:46,h:28,y:14,x:60});
 const st=[S(0,[g.head(),M.map((r,i)=>g.row(i,r)),P(g.k(5,3),{t:'hi'})],'last cell se shuru')];let i=5,j=3,s='';
 while(i&&j){if(X1[i-1]===Y1[j-1]){s=X1[i-1]+s;st.push(S(1,[P(g.k(i,j),{t:'ok',m:'ok'}),T_('m',100,`match ${X1[i-1]}`,'ok',15,420),T_('z',140,'LCS: '+s,'b',18,420)],s));i--;j--}
  else{const up=M[i-1][j]>=M[i][j-1];st.push(S(2,[P(g.k(i,j),{t:'hi'}),T_('m',100,`${X1[i-1]} ≠ ${Y1[j-1]} → ${up?'upar':'left'}`,'b',15,420)]));up?i--:j--}}
 st.push(S(3,[T_('m',100,'row 0 → ruk jao','b',14,420),T_('z2',180,'O(m + n) steps','b',13,420)],s));
 DDP.push({title:'LCS string nikaalna (traceback)',H:244,code:['last cell se shuru','match → character likho, diagonal jao','mismatch → bade neighbour ki taraf','0 wali row/column → khatam'],steps:st})}
/* 6 GATE 2014 */{const Bs='pqprqrp',x=i=>70+i*54;const cand=['pqrr','qqrr','qprr','qpqr'];
 const st=[S(0,[[...'qpqrr'].map((c,i)=>B('a'+i,x(i),20,c,{w:46,h:32,fs:15})),L('la',50,42,'A',{t:'b'}),[...Bs].map((c,i)=>B('b'+i,x(i),70,c,{w:46,h:32,fs:15})),L('lb',50,92,'B',{t:'b'})]),
  S(1,[T_('m',130,'qpqrr: q₂ p₃ q₅ r₆, doosra r nahi bacha → 5 nahi','bad')],'x ≤ 4')];
 cand.forEach((c,ci)=>{let p=0;const hit=[];for(const ch of c){while(p<7&&Bs[p]!==ch)p++;if(p<7)hit.push(p);p++}const ok=hit.length===4;
  st.push(S(2,[[...Bs].map((_,i)=>P('b'+i,{t:hit.includes(i)?(ok?'ok':'hi'):''})),B('c'+ci,70+ci*96,160,c,{w:88,h:34,fs:15,t:ok?'ok':'bad',m:ok?'ok':'x'}),T_('m',130,ok?c+' mil gaya ✓':c+': doosra r nahi mila ✗',ok?'ok':'bad')]))});
 st.push(S(3,[[...Bs].map((_,i)=>P('b'+i,{t:''})),P('m',{s:'x = 4, y = 3',t:'ok'}),T_('r',230,'4 + 10 × 3 = 34','ok',18)],'34'));
 DDP.push({title:'GATE 2014 Set 2: LCS length aur ginti → 34',H:248,code:['A = qpqrr, B = pqprqrp','poora A (length 5) B me nahi','4 length wale candidates B me check karo','x + 10y'],steps:st})}
/* 7 GATE 2009 dependencies */{const g=gr('t',['0','1','2','3'],['0','1','2','3','4'],{w:46,h:30,y:14,x:30});const ord=[];for(let i=1;i<4;i++)for(let j=1;j<5;j++)ord.push([i,j]);const co=[];for(let j=1;j<5;j++)for(let i=1;i<4;i++)co.push([i,j]);
 const num=(o,n)=>o.map(([i,j],q)=>g.cell(i,j,q<n?q+1:'',q<n?'':'gh'));
 DDP.push({title:'GATE 2009: LCS table kis order me bharein?',H:212,code:['L[i][j] ko chahiye: diagonal, upar, left','row-major: teeno pehle ban chuke','column-major: teeno pehle ban chuke','sirf row 0 aur column 0 ko 0 karna hai'],steps:[
  S(3,[g.head(),g.blank(),[0,1,2,3].map(i=>g.cell(i,0,0,'fr')),[0,1,2,3,4].map(j=>g.cell(0,j,0,'fr'))]),
  S(0,[g.cell(2,3,'?','hi'),P(g.k(1,2),{t:'ok'}),P(g.k(1,3),{t:'ok'}),P(g.k(2,2),{t:'ok'}),A('a1',g.k(1,2),g.k(2,3),{st:1,c:'y'}),T_('m',80,'3 dependencies','b',14,425)]),
  S(1,[X('a1'),num(ord,6),g.cell(2,3,'7','hi'),P(g.k(1,2),{t:'ok'}),P(g.k(1,3),{t:'ok'}),P(g.k(2,2),{t:'ok'}),T_('m',80,'2, 3, 6 < 7 ✓','ok',15,425)],'numbers = bharne ka order'),
  S(2,[num(co,7),g.cell(2,3,'8','hi'),P(g.k(1,2),{t:'ok'}),P(g.k(1,3),{t:'ok'}),P(g.k(2,2),{t:'ok'}),T_('m',80,'4, 5, 7 < 8 ✓','ok',15,425)]),
  S(3,[T_('m3',140,'(B) dono order ✓','ok',14,425)],'(B)')]})}
/* 8 edit distance */{const a='kitten',b='sitting',D=[...Array(7)].map((_,i)=>[...Array(8)].map((_,j)=>i*j===0?Math.max(i,j):0));for(let i=1;i<7;i++)for(let j=1;j<8;j++)D[i][j]=a[i-1]===b[j-1]?D[i-1][j-1]:1+Math.min(D[i-1][j],D[i][j-1],D[i-1][j-1]);
 const g=gr('t',['-',...a],['-',...b],{w:40,h:26,y:10});const st=[S(0,[g.head(),g.blank(),D.map((r,i)=>g.cell(i,0,r[0],'fr')),D[0].map((v,j)=>g.cell(0,j,v,'fr'))],'i deletions ya j insertions')];
 for(let i=1;i<7;i++)st.push(S([1,2],[g.row(i,D[i]).slice(1),P('tr'+i,{t:'hd hi'}),i>1?P('tr'+(i-1),{t:'hd'}):null],'row '+a[i-1]));
 st.push(S(3,[P('tr6',{t:'hd'}),[[6,7],[5,5],[1,1]].map(([i,j])=>P(g.k(i,j),{t:'bad'})),[[6,6],[4,4],[3,3],[2,2]].map(([i,j])=>P(g.k(i,j),{t:'ok'})),T_('m',g.bottom+20,'k→s replace, e→i replace, g insert','b')]));
 st.push(S(3,[T_('m2',g.bottom+44,'edit distance = 3','ok',16)],'3'));
 DDP.push({title:'Edit distance: kitten → sitting = 3',H:g.bottom+58,code:['row 0, column 0: 0, 1, 2, ...','match: diagonal wahi value','mismatch: 1 + min(upar, left, diagonal)','answer = last cell'],steps:st})}
/* 9 common substring */{const a='ABAB',b='BABA',M=[...Array(5)].map(()=>Array(5).fill(0));for(let i=1;i<5;i++)for(let j=1;j<5;j++)M[i][j]=a[i-1]===b[j-1]?M[i-1][j-1]+1:0;
 const g=gr('t',['-',...a],['-',...b],{w:50,h:30,y:14,x:40});const st=[S(0,[g.head(),g.blank(),M.map((_,i)=>g.cell(i,0,0,'fr')),M.map((_,j)=>g.cell(0,j,0,'fr'))])];
 for(let i=1;i<5;i++)st.push(S([1,2],[1,2,3,4].map(j=>g.cell(i,j,M[i][j],M[i][j]?'ok':'')),'row '+a[i-1]));
 st.push(S(3,[P(g.k(3,4),{t:'hi'}),P(g.k(4,3),{t:'hi'}),T_('m',90,'max = 3','ok',18,440),T_('m2',122,'ABA aur BAB','b',14,440),T_('m3',160,'last cell 0 hai!','bad',13,440)],'3'));
 DDP.push({title:'Longest common SUBSTRING: mismatch pe 0',H:228,code:['contiguous chahiye','match: diagonal + 1','mismatch: 0 (LCS me max hota)','answer = poori table ka max, last cell nahi'],steps:st})}
/* 10 LIS */{const a=[3,10,2,1,20,4,6,15],Lx=[],x=i=>16+i*62;const st=[S(0,[a.map((v,i)=>B('a'+i,x(i),60,v,{w:54,h:38,a:'i='+i})),L('h',260,30,'L[i] = i pe khatam hone wali LIS',{t:'b'})])];
 a.forEach((v,i)=>{let best=0,pj=-1;for(let j=0;j<i;j++)if(a[j]<v&&Lx[j]>best){best=Lx[j];pj=j}Lx.push(best+1);
  st.push(S(pj<0?1:2,[a.map((_,j)=>P('a'+j,{t:j===i?'hi':j<i&&a[j]<v?'ok':j<i?'':'gh'})),B('l'+i,x(i),136,best+1,{w:54,h:34,t:'fr'}),T_('m',206,pj<0?`${v}: pehle koi chhota nahi → 1`:`${v}: best chhota = ${a[pj]} (L = ${best}) → ${best+1}`)]))});
 st.push(S(3,[a.map((v,j)=>P('a'+j,{t:[0,5,6,7].includes(j)?'ok':''})),P('l7',{t:'ok'}),T_('m',206,'3, 4, 6, 15 → length 4','ok',16)],'4'));
 DDP.push({title:'LIS: 3, 10, 2, 1, 20, 4, 6, 15',H:226,code:['L[i] = 1 + max L[j], j < i, A[j] < A[i]','koi chhota nahi → L[i] = 1','pehle wale chhote elements dekho','answer = max L[i]; Θ(n²)'],steps:st})}
/* 11 GATE 2011 */{const a=[2,5,7,3,4],Lx=[3,2,1,2,1],x=i=>90+i*72;const st=[S(0,[a.map((v,i)=>B('a'+i,x(i),50,v,{w:56,h:38,n:'A['+i+']'})),B('l4',x(4),130,1,{w:56,h:36,a:'L4',t:'ok'})],'L[n−1] = 1')];
 for(let i=3;i>=0;i--){const up=a[i]<a[i+1];st.push(S(up?1:2,[P('a'+i,{t:'hi'}),P('a'+(i+1),{t:'hi'}),i<3?P('a'+(i+2),{t:''}):null,B('l'+i,x(i),130,Lx[i],{w:56,h:36,a:'L'+i,t:up?'ok':'fr'}),A('r'+i,'l'+(i+1),'l'+i,{c:up?'ok':'mu'}),T_('m',214,up?`${a[i]} < ${a[i+1]} → 1 + ${Lx[i+1]} = ${Lx[i]}`:`${a[i]} > ${a[i+1]} → 1`)]))}
 st.push(S(3,[P('a0',{t:'ok'}),P('a1',{t:'ok'}),P('a2',{t:'ok'}),T_('m',214,'max = 3 (2, 5, 7) · stored answers reuse = DP, Θ(n)','ok')],'(A) DP'));
 DDP.push({title:'GATE 2011: right se left, stored answer se',H:232,code:['L[n−1] = 1','A[i] < A[i+1] → L[i] = 1 + L[i+1]','warna L[i] = 1','answer max L; paradigm = dynamic programming'],steps:st})}

/* ===== knapsack ===== */
const IT=[[1,1],[3,4],[4,5],[5,7]],KT=[[...Array(8)].fill(0)];IT.forEach(([w,v],i)=>KT.push(KT[i].map((z,j)=>j>=w?Math.max(z,v+KT[i][j-w]):z)));
/* 12 */{const g=gr('t',['0 items','(1, 1)','(3, 4)','(4, 5)','(5, 7)'],[0,1,2,3,4,5,6,7],{w:42,h:30,hw:76,y:14});
 const st=[S(0,[g.head(),g.blank(),g.row(0,KT[0],'fr')],'items (weight, value), W = 7')];
 [[1,1],[2,4],[3,7],[4,7]].forEach(([i,j])=>{const [w,v]=IT[i-1],a=KT[i-1][j],b=v+KT[i-1][j-w],take=b>a;
  st.push(S(1,[i>1?[[0,0]].map(()=>null):null,g.row(i,KT[i]),P('tr'+i,{t:'hd hi'}),i>1?P('tr'+(i-1),{t:'hd'}):null],'row bhar gayi'));
  st.push(S(2,[P(g.k(i-1,j),{t:'hi'}),P(g.k(i-1,j-w),{t:'hi'}),P(g.k(i,j),{t:'ok'}),T_('m',g.bottom+20,`j = ${j}: chhodo ${a}, lo ${v} + K[${j-w}] = ${b} → ${KT[i][j]}`)]));
  st.push(S(2,[P(g.k(i-1,j),{t:i-1?'':'fr'}),P(g.k(i-1,j-w),{t:i-1?'':'fr'}),P(g.k(i,j),{t:''})]))});
 st.push(S(3,[P(g.k(4,7),{t:'ok',s:1}),T_('m',g.bottom+20,'K[4][7] = 9','ok',16)],'9'));
 DDP.push({title:'0/1 knapsack table (W = 7)',H:g.bottom+36,code:['row i = pehle i items, column j = capacity','w > j → upar wali value copy','max(K[i−1][j], v + K[i−1][j − w])','answer = K[n][W]'],steps:st})}
/* 13 */{const g=gr('t',['0 items','(1, 1)','(3, 4)','(4, 5)','(5, 7)'],[0,1,2,3,4,5,6,7],{w:42,h:30,hw:76,y:14});
 DDP.push({title:'Kaunse items liye? Table me peeche chalo',H:g.bottom+40,code:['K[n][W] se shuru','K[i][j] = K[i−1][j] → item i nahi liya','alag → item i liya, j = j − w','row 0 pe khatam'],steps:[
  S(0,[g.head(),KT.map((r,i)=>g.row(i,r,i?'':'fr')),P(g.k(4,7),{t:'hi'})]),
  S(1,[P(g.k(3,7),{t:'hi'}),P(g.k(4,7),{t:'gh'}),T_('m',g.bottom+22,'9 = 9 → (5, 7) nahi liya')]),
  S(2,[P(g.k(3,7),{t:'ok'}),P('tr3',{t:'hd hi'}),P(g.k(2,3),{t:'hi'}),T_('m',g.bottom+22,'9 ≠ 5 → (4, 5) liya, j = 7 − 4 = 3','ok')],'(4, 5)'),
  S(2,[P(g.k(2,3),{t:'ok'}),P('tr2',{t:'hd hi'}),P(g.k(1,0),{t:'hi'}),T_('m',g.bottom+22,'4 ≠ 1 → (3, 4) liya, j = 0','ok')],'(4, 5), (3, 4)'),
  S(3,[T_('m',g.bottom+22,'weight 7, value 5 + 4 = 9 ✓','ok',16)],'9')]})}
/* 14 1-D */{const x=i=>14+i*50,W=9,w=3,v=5;const mk=(p,y,vals,t)=>vals.map((z,i)=>B(p+i,x(i),y,z,{w:44,h:32,fs:14,t:t||''}));const up=[0,0,0,5,5,5,10,10,10,15],dn=[0,0,0,5,5,5,5,5,5,5];
 DDP.push({title:'1-D knapsack: loop ki direction',H:290,code:['ek item (w = 3, v = 5), capacity 9','dp[j] = max(dp[j], dp[j − 3] + 5)','j upar ki taraf: dp[j − 3] me item pehle hi laga','j neeche ki taraf: dp[j − 3] purani value → 0/1'],steps:[
  S(0,[[...Array(10)].map((_,i)=>L('i'+i,x(i)+22,24,i,{fs:12})),mk('u',34,Array(10).fill(0),'fr'),mk('d',164,Array(10).fill(0),'fr'),L('lu',14,86,'j = 3 → 9 (upar)',{an:'start',t:'b'}),L('ld',14,216,'j = 9 → 3 (neeche)',{an:'start',t:'b'})]),
  S(2,[3,4,5].map(i=>P('u'+i,{v:5,t:'hi'}))),
  S(2,[[6,7,8].map(i=>P('u'+i,{v:10,t:'bad'})),A('a6','u3','u6',{arcd:22,c:'bad'}),T_('mu',116,'dp[3] me item already hai → do baar lag gaya','bad')]),
  S(2,[P('u9',{v:15,t:'bad'}),P('mu',{s:'3 baar: 15 (unbounded knapsack)'})],'15'),
  S(3,[[9,8,7,6].map(i=>P('d'+i,{v:5,t:'ok'})),A('b9','d6','d9',{arcd:22,c:'ok'}),T_('md',248,'dp[9 − 3] abhi 0 hai → item ek hi baar','ok')]),
  S(3,[[5,4,3].map(i=>P('d'+i,{v:5,t:'ok'})),P('md',{s:'0/1 answer: 5'})],'5')]})}
/* 15 GATE 2010 */{const r=(k,y,a,b,t)=>[B(k+'a',60,y,a,{w:250,h:34,fs:13,t:t||'fr'}),B(k+'b',330,y,b,{w:120,h:34,fs:14,t:t||''})];
 DDP.push({title:'GATE 2010: weighted subsequence, lo ya chhodo',H:290,code:['weight = a₀ + a₁/2 + a₂/4 + ...','a₀ chhodo → Y','a₀ lo → baaki sab ek jagah aage, aadhe → a₀ + Y/2','X = max(Y, a₀ + Y/2)'],steps:[
  S(0,[['a₀ = −1','a₁ = 4','a₂ = 2'].map((v,i)=>B('s'+i,70+i*130,20,v,{w:118,h:40,fs:15}))]),
  S(0,[P('s1',{t:'hi'}),P('s2',{t:'hi'}),r('y',90,'Y = best of (4, 2) = 4 + 2/2','5')],'Y = 5'),
  S(1,[P('s0',{t:'gh'}),r('p',140,'a₀ chhodo: Y','5')]),
  S(2,[P('s0',{t:'ok'}),r('q',190,'a₀ lo: a₀ + Y/2 = −1 + 5/2','1.5')]),
  S(3,[P('pb',{t:'ok'}),T_('m',260,'X = max(5, 1.5) = 5 → option (B)','ok',16)],'(B)')]})}

/* ===== matrix chain ===== */
const mc=p=>{const n=p.length-1,m={},s={};for(let i=1;i<=n;i++)m[i+','+i]=0;for(let l=2;l<=n;l++)for(let i=1;i+l-1<=n;i++){const j=i+l-1;let b=Infinity,bk;for(let k=i;k<j;k++){const c=m[i+','+k]+m[(k+1)+','+j]+p[i-1]*p[k]*p[j];if(c<b){b=c;bk=k}}m[i+','+j]=b;s[i+','+j]=bk}return{m,s,n}};
/* 16 */DDP.push({title:'Order se cost badalti hai: 10 × 30, 30 × 5, 5 × 60',H:300,code:['p × q aur q × r → cost pqr, result p × r','(AB)C = 10·30·5 + 10·5·60','A(BC) = 30·5·60 + 10·30·60','answer same, cost 6 guna alag'],steps:[
  S(0,[B('a',60,20,'A 10×30',{w:120,h:40,fs:14}),B('b',200,20,'B 30×5',{w:120,h:40,fs:14}),B('c',340,20,'C 5×60',{w:120,h:40,fs:14})]),
  S(1,[P('a',{t:'hi'}),P('b',{t:'hi'}),B('ab',60,90,'AB 10×5',{w:120,h:34,fs:13,t:'ok'}),L('k1',200,112,'10·30·5 = 1500',{an:'start'})]),
  S(1,[P('a',{t:''}),P('b',{t:''}),P('c',{t:'hi'}),L('k2',200,140,'+ 10·5·60 = 3000',{an:'start'}),L('k3',350,140,'→ 4500',{an:'start',t:'ok',fs:16})],'(AB)C = 4500'),
  S(2,[P('b',{t:'hi'}),B('bc',60,180,'BC 30×60',{w:120,h:34,fs:13,t:'bad'}),L('q1',200,202,'30·5·60 = 9000',{an:'start'})]),
  S(2,[P('b',{t:''}),P('c',{t:''}),P('a',{t:'hi'}),L('q2',200,230,'+ 10·30·60 = 18000',{an:'start'}),L('q3',370,230,'→ 27000',{an:'start',t:'bad',fs:16})],'A(BC) = 27000'),
  S(3,[P('a',{t:''}),T_('m',276,'minimum 4500','ok',16)],'4500')]});
const mcmDemo=(p,title,fin,out,extra)=>{const {m,s,n}=mc(p),w=78,g=gr('t',[...Array(n)].map((_,i)=>'i='+(i+1)),[...Array(n)].map((_,j)=>'j='+(j+1)),{w,h:30,hw:44,y:44});
 const st=[S(0,[T_('p',24,'p = '+p.join(', ')),g.head(),[...Array(n)].flatMap((_,i)=>[...Array(n)].map((_,j)=>j<i?null:g.cell(i,j,i===j?0:'',i===j?'fr':'gh')))],'m[i][i] = 0')];let pv=[];
 for(let l=2;l<=n;l++)for(let i=1;i+l-1<=n;i++){const j=i+l-1,ops=[];for(let k=i;k<j;k++)ops.push(m[i+','+k]+m[(k+1)+','+j]+p[i-1]*p[k]*p[j]);const k=s[i+','+j];
  const a=g.k(i-1,k-1),b=g.k(k,j-1);
  st.push(S([1,2],[pv,P(a,{t:'hi'}),P(b,{t:'hi'}),g.cell(i-1,j-1,m[i+','+j],'ok'),T_('m',g.bottom+20,`m[${i},${j}]: `+(ops.length>1?'min('+ops.join(', ')+')':ops[0])+(ops.length>1?` → k = ${k}`:` = ${p[i-1]}·${p[i]}·${p[j]}`))],'chain length '+l));
  pv=[P(a,{t:i===k?'fr':''}),P(b,{t:k+1===j?'fr':''}),P(g.k(i-1,j-1),{t:''})]}
 st.push(S(3,[pv,P(g.k(0,n-1),{t:'ok',s:1}),T_('m',g.bottom+20,fin,'ok',15)],out));if(extra)st.push(extra(g));
 return{title,H:g.bottom+(extra?64:38),code:['m[i][i] = 0','length 2, 3, ... (diagonal by diagonal)','min over k: m[i,k] + m[k+1,j] + p(i−1)·p(k)·p(j)','answer m[1][n]'],steps:st}};
/* 17 */DDP.push(mcmDemo([10,5,20,10,5],'GATE 2016 Set 2: MCM table → 1500','A₁((A₂A₃)A₄) = 1500','1500'));
/* 18 */DDP.push(mcmDemo([10,100,20,5,80],'GATE 2011: MCM → 19000','(M₁(M₂M₃))M₄ = 19000','19000'));
/* 19 GATE 2018 */{const nm=['F₁ 2×25','F₂ 25×3','F₃ 3×16','F₄ 16×1','F₅ 1×1000'];
 DDP.push({title:'GATE 2018: kaunsa pair seedha multiply hua?',H:300,code:['sabse chhoti dimension 1: F₁..F₄ → 2×1 pehle','F₃F₄ → F₂(..) → F₁(..) → (..)F₅','explicitly computed pair = do ORIGINAL padosi','sirf F₃F₄'],steps:[
  S(0,nm.map((v,i)=>B('f'+i,10+i*102,20,v,{w:94,h:36,fs:13}))),
  S(1,[P('f2',{t:'ok'}),P('f3',{t:'ok'}),B('x1',214,84,'3×1',{w:196,h:32,fs:13,t:'ok'}),L('c1',426,105,'48',{an:'start',t:'b'})],'F₃F₄ dono original ✓'),
  S(1,[P('f1',{t:'hi'}),B('x2',112,134,'25×1',{w:298,h:32,fs:13}),L('c2',426,155,'+ 75 = 123',{an:'start',t:'b'})],'F₂ × (result)'),
  S(1,[P('f0',{t:'hi'}),B('x3',10,184,'2×1',{w:400,h:32,fs:13}),L('c3',426,205,'+ 50 = 173',{an:'start',t:'b'})],'F₁ × (result)'),
  S(1,[P('f4',{t:'hi'}),B('x4',10,234,'2×1000',{w:400,h:32,fs:13}),L('c4',426,255,'+ 2000',{an:'start',t:'b'})],'2173'),
  S(3,[P('f0',{t:''}),P('f1',{t:''}),P('f4',{t:''}),T_('m',288,'explicitly computed pair: F₃F₄ only → (C)','ok',15)],'(C)')]})}
/* 20 catalan */{const W=['A(B(CD))','A((BC)D)','(AB)(CD)','(A(BC))D','((AB)C)D'],gp=['A | BCD','A | BCD','AB | CD','ABC | D','ABC | D'];
 DDP.push({title:'4 matrices: 5 tarah ke brackets (Catalan)',H:310,code:['aakhri multiplication ka split k choose karo','A | BCD → 1 × 2 = 2','AB | CD → 1 × 1 = 1','ABC | D → 2 × 1 = 2','total 5 = Catalan C(3); n matrices → C(n−1)'],steps:[
  S(0,['A','B','C','D'].map((v,i)=>B('m'+i,130+i*70,16,v,{w:50,h:34}))),
  S(1,[0,1].map(i=>[B('g'+i,50,70+i*40,gp[i],{w:120,h:32,fs:13,t:'fr'}),B('w'+i,200,70+i*40,W[i],{w:150,h:32,fs:14,t:'ok'})]),'2'),
  S(2,[2].map(i=>[B('g'+i,50,70+i*40,gp[i],{w:120,h:32,fs:13,t:'fr'}),B('w'+i,200,70+i*40,W[i],{w:150,h:32,fs:14,t:'ok'})]),'2 + 1'),
  S(3,[3,4].map(i=>[B('g'+i,50,70+i*40,gp[i],{w:120,h:32,fs:13,t:'fr'}),B('w'+i,200,70+i*40,W[i],{w:150,h:32,fs:14,t:'ok'})]),'2 + 1 + 2 = 5'),
  S(4,[T_('m',296,'n = 2, 3, 4, 5, 6 → 1, 2, 5, 14, 42','ok',15)],'5')]})}

/* ===== coin, subset ===== */
/* 21 subset sum */{const A_=[2,3,7,8],W=11,Xs=[[1,...Array(W).fill(0)]];A_.forEach((a,i)=>Xs.push(Xs[i].map((v,j)=>v||(j>=a&&Xs[i][j-a])?1:0)));
 const g=gr('t',['{ }','+2','+3','+7','+8'],[...Array(12)].map((_,j)=>j),{w:34,h:28,hw:40,y:14});const tv=(i,old)=>Xs[i].map((v,j)=>g.cell(i,j,v?'T':'F',v?(old&&!Xs[i-1][j]?'ok':'T'):'F'));
 const st=[S(0,[g.head(),g.blank(),tv(0)],'S = {2, 3, 7, 8}, W = 11')];A_.forEach((a,q)=>{const i=q+1,nw=Xs[i].map((v,j)=>v&&!Xs[i-1][j]?j:-1).filter(j=>j>=0);st.push(S([1,2],[tv(i,1),P('tr'+i,{t:'hd hi'}),q?P('tr'+q,{t:'hd'}):null,T_('m',g.bottom+20,`${a} lene se naye sums: ${nw.join(', ')}`)]))});
 st.push(S(3,[P(g.k(4,11),{t:'ok',s:1}),T_('m',g.bottom+20,'X[4][11] = TRUE: 3 + 8 = 11','ok',16)],'TRUE'));
 DDP.push({title:'Subset sum: {2, 3, 7, 8} se 11?',H:g.bottom+36,code:['X[i][0] = TRUE','X[i−1][j]: aᵢ chhodo','OR X[i−1][j − aᵢ]: aᵢ lo','answer X[n][W]  (GATE 2008)'],steps:st})}
/* 22 GATE 2008 trap */{const g=gr('t',['{ }','+3','+5'],[...Array(9)].map((_,j)=>j),{w:42,h:30,hw:44,y:14}),r0=[1,0,0,0,0,0,0,0,0],r1=[1,0,0,1,0,0,0,0,0],bad=[1,0,0,1,0,0,1,0,0],r2=[1,0,0,1,0,1,0,0,1],tv=(i,r)=>r.map((v,j)=>g.cell(i,j,v?'T':'F',v?'T':'F'));
 DDP.push({title:'GATE 2008: i − 1 wali row kyun?',H:200,code:['S = {3, 5}: kya 6 banta hai? (nahi)','galat: X[i][j] = X[i−1][j] ∨ X[i][j − aᵢ]','sahi: X[i][j] = X[i−1][j] ∨ X[i−1][j − aᵢ]','0/1 DP me hamesha pichli row'],steps:[
  S(0,[g.head(),g.blank(),tv(0,r0)]),
  S(1,[tv(1,bad),P(g.k(1,3),{t:'hi'}),P(g.k(1,6),{t:'bad',sh:1}),A('a',g.k(1,3),g.k(1,6),{arcd:22,c:'bad'}),T_('m',186,'same row: 3 + 3 = 6, element do baar use hua ✗','bad')],'galat TRUE'),
  S(2,[X('a'),tv(1,r1),P(g.k(0,3),{t:'hi'}),P(g.k(1,6),{t:'F',s:1}),T_('m',186,'pichli row: X[0][3] = F → X[1][6] = F ✓','ok')]),
  S(3,[P(g.k(0,3),{t:'F'}),P(g.k(1,6),{s:0}),tv(2,r2),T_('m',186,'{3, 5} ke sums: 0, 3, 5, 8 · answer (B)','ok')],'(B)')]})}
/* 23 coin min */{const C=[1,3,4],A0=6,c=[0],x=i=>30+i*66;const st=[S(0,[[...Array(7)].map((_,i)=>B('c'+i,x(i),70,i?'':0,{w:56,h:40,a:'C['+i+']',t:i?'gh':'ok'})),T_('h',34,'coins {1, 3, 4}, amount 6')])];
 for(let a=1;a<=A0;a++){const op=C.filter(z=>z<=a),b=Math.min(...op.map(z=>c[a-z]));c.push(b+1);st.push(S([1,2],[[...Array(a)].map((_,i)=>P('c'+i,{t:op.includes(a-i)?'hi':''})),P('c'+a,{v:b+1,t:'ok'}),T_('m',166,`C[${a}] = 1 + min(${op.map(z=>'C['+(a-z)+']').join(', ')}) = 1 + min(${op.map(z=>c[a-z]).join(', ')}) = ${b+1}`)]))}
 st.push(S(3,[[...Array(6)].map((_,i)=>P('c'+i,{t:i===3?'hi':''})),T_('m',166,'DP: 3 + 3 = 2 coins','ok',16),T_('m2',198,'greedy: 4 + 1 + 1 = 3 coins ✗','bad',15)],'2'));
 DDP.push({title:'Coin change: minimum coins',H:216,code:['C[0] = 0','for a = 1..A','  C[a] = 1 + min C[a − coin]','Θ(k·A); greedy yahan fail'],steps:st})}
/* 24 ways */{const g=gr('t',['start','coin 1','coin 2','coin 5'],[0,1,2,3,4,5],{w:54,h:32,hw:70,y:14}),R=[[1,0,0,0,0,0],[1,1,1,1,1,1],[1,1,2,2,3,3],[1,1,2,2,3,4]];
 DDP.push({title:'Coin change: kitne tareeke? {1, 2, 5}, amount 5',H:g.bottom+64,code:['ways[0] = 1','coin loop BAHAR, amount loop andar','ways[a] += ways[a − coin]','loops ulte → order wale tareeke (9) gin jaate'],steps:[
  S(0,[g.head(),g.blank(),g.row(0,R[0],'fr')]),
  S(1,[g.row(1,R[1]),T_('m',g.bottom+22,'sirf 1 se: har amount ka 1 tareeka')]),
  S(2,[g.row(2,R[2]),P(g.k(1,4),{t:'hi'}),P(g.k(2,2),{t:'hi'}),P(g.k(2,4),{t:'ok'}),T_('m',g.bottom+22,'ways[4] = 1 (bina 2) + ways[2] = 2 → 3')]),
  S(2,[P(g.k(1,4),{t:''}),P(g.k(2,2),{t:''}),P(g.k(2,4),{t:''}),g.row(3,R[3]),P(g.k(2,5),{t:'hi'}),P(g.k(3,0),{t:'hi'}),P(g.k(3,5),{t:'ok'}),T_('m',g.bottom+22,'ways[5] = 3 + ways[0] = 1 → 4')]),
  S(3,[T_('m2',g.bottom+48,'5 · 2+2+1 · 2+1+1+1 · 1+1+1+1+1','ok',15)],'4')]})}
/* 25 rod */{const p=[0,1,5,8,9,10,17,18],R=[0],x=i=>8+i*64;const st=[S(0,[p.map((v,i)=>[L('i'+i,x(i)+27,20,'n = '+i,{fs:12}),B('p'+i,x(i),28,i?v:'-',{w:56,h:32,t:'fr'}),B('r'+i,x(i),96,i?'':0,{w:56,h:36,t:i?'gh':'ok'})]),L('lp',8,80,'p[i] upar, R[n] neeche',{an:'start',fs:12})])];
 for(let n=1;n<8;n++){let b=-1,bi;for(let i=1;i<=n;i++)if(p[i]+R[n-i]>b){b=p[i]+R[n-i];bi=i}R.push(b);st.push(S([1],[n>1?[...Array(8)].map((_,i)=>P('p'+i,{t:'fr'})):null,[...Array(n)].map((_,i)=>P('r'+i,{t:''})),P('p'+bi,{t:'fr hi'}),P('r'+(n-bi),{t:'hi'}),P('r'+n,{v:b,t:'ok'}),T_('m',166,`R[${n}] = p[${bi}] + R[${n-bi}] = ${p[bi]} + ${R[n-bi]} = ${b}`)]))}
 st.push(S(2,[P('p1',{t:'fr'}),P('r6',{t:''}),T_('m',166,'R₇ = 18'),['7 → 18','6 + 1 → 17 + 1','3+2+2 → 8+5+5'].map((v,i)=>B('z'+i,20+i*164,186,v,{w:154,h:34,fs:12,t:'ok'}))],'3 solutions'));
 st.push(S(3,[T_('m2',252,'A galat (3 pieces wala hai), C aur D sahi','ok',15)],'C, D'));
 DDP.push({title:'GATE 2021 Set 1: rod cutting, R₇ = 18',H:268,code:['R[0] = 0','R[n] = max(p[i] + R[n − i])','R₇ = 18 ke teen alag cuts','answer: C, D'],steps:st})}
/* 26 number line */{const xs={9:60,10:150,11:240,15:420};
 DDP.push({title:'GATE 2014 Set 3: 9 se shortcut 15 → yz = 150',H:240,code:['T(k) = k se 100 tak minimum steps','9 se do hi moves: 10 (unit) ya 15 (shortcut)','T(9) = 1 + min(T(10), T(15))','yz = 10 × 15'],steps:[
  S(0,[Object.keys(xs).map(k=>B('n'+k,xs[k]-22,110,k,{w:44,h:36,rx:18})),A('u0','n9','n10',{c:'mu'}),A('u1','n10','n11',{c:'mu'}),A('u2','n11','n15',{c:'mu',ds:1}),L('e',480,134,'… 100',{t:'b'})]),
  S(1,[P('n9',{t:'hi'}),P('u0',{c:'ok'}),P('n10',{t:'ok'}),T_('a',180,'+1 → 10','ok',14,150)]),
  S(1,[A('sc','n9','n15',{arc:60,c:'y'}),P('n15',{t:'ok'}),T_('b',180,'shortcut → 15','ok',14,420)]),
  S(2,[T_('m',212,'{y, z} = {10, 15}')]),
  S(3,[T_('m',212,'10 × 15 = 150','ok',17)],'150')]})}

/* ===== Day 8 revisit ===== */
/* 27 min path sum */{const a=[[1,3,1,5],[2,8,4,1],[4,2,1,3]],M=a.map(r=>r.map(()=>0));for(let i=0;i<3;i++)for(let j=0;j<4;j++){const c=[];if(i)c.push(M[i-1][j]);if(j)c.push(M[i][j-1]);M[i][j]=a[i][j]+(c.length?Math.min(...c):0)}
 const xa=j=>14+j*56,xb=j=>278+j*58,y=i=>50+i*46;const st=[S(0,[T_('ta',30,'cost','b',14,120),T_('tb',30,'minimum sum','b',14,392),a.flatMap((r,i)=>r.map((v,j)=>c_('a'+i+j,xa(j),y(i),v,50,'fr',{h:38}))),a.flatMap((r,i)=>r.map((v,j)=>c_('m'+i+j,xb(j),y(i),'',52,'gh',{h:38})))])];
 st.push(S(1,[[0,1,2,3].map(j=>P('m0'+j,{v:M[0][j],t:'fr'})),[1,2].map(i=>P('m'+i+'0',{v:M[i][0],t:'fr'}))],'pehli row, column: ek hi raasta'));
 for(let i=1;i<3;i++)for(let j=1;j<4;j++)st.push(S(2,[P('m'+i+j,{v:M[i][j],t:'hi'}),i+j>2?[...Array(1)].map(()=>{const p=j>1?[i,j-1]:[i-1,3];return P('m'+p[0]+p[1],{t:''})}):null,T_('m',210,`${a[i][j]} + min(${M[i-1][j]}, ${M[i][j-1]}) = ${M[i][j]}`,'b',16)]));
 st.push(S(3,[['00','01','02','12','22','23'].map(k=>[P('m'+k,{t:'ok'}),P('a'+k,{t:'ok'})]),T_('m',210,'1 + 3 + 1 + 4 + 1 + 3 = '+M[2][3],'ok',17)],String(M[2][3])));
 DDP.push({title:'Minimum path sum (right ya down)',H:230,code:['M[0][0] = cost[0][0]','pehli row / column: seedha jodte jao','M[i][j] = cost + min(upar, left)','peeche chal ke path nikaalo'],steps:st})}
/* 28 SCS */{const al=[['A',''],['B','B'],['','D'],['C','C'],['','A'],['B','B'],['D',''],['A','A'],['B','']];const x=i=>44+i*52;
 DDP.push({title:'Shortest common supersequence = m + n − LCS',H:250,code:['X = ABCBDAB (7), Y = BDCABA (6)','LCS = BCBA (4): ek hi baar likho','baaki letters apni jagah','7 + 6 − 4 = 9'],steps:[
  S(0,[L('lx',20,42,'X',{t:'b'}),L('ly',20,92,'Y',{t:'b'}),al.map(([p,q],i)=>[p?c_('x'+i,x(i),22,p,44,'',{h:34}):null,q?c_('y'+i,x(i),72,q,44,'',{h:34}):null])],'7 + 6 = 13'),
  S(1,al.map(([p,q],i)=>p&&q?[P('x'+i,{t:'ok'}),P('y'+i,{t:'ok'})]:null),'LCS = BCBA'),
  S(2,[al.map(([p,q],i)=>c_('s'+i,x(i),142,p||q,44,p&&q?'ok':'fr',{h:38})),L('ls',20,164,'S',{t:'b'})],al.map(([p,q])=>p||q).join('')),
  S(3,[T_('r',220,'13 − 4 = 9 (common letters ek hi baar)','ok',17)],'9')]})}
/* 29 LPS */{const s='AGBCBA',n=6,M=[...Array(n)].map(()=>Array(n).fill(0));for(let L_=1;L_<=n;L_++)for(let i=0;i+L_-1<n;i++){const j=i+L_-1;M[i][j]=L_===1?1:s[i]===s[j]?(L_===2?2:2+M[i+1][j-1]):Math.max(M[i+1][j],M[i][j-1])}
 const g=gr('t',[...s],[...s],{w:50,h:30,y:10});const st=[S(0,[g.head(),[0,1,2,3,4,5].map(i=>g.cell(i,i,1,'fr'))],'length 1')];
 for(let L_=2;L_<=n;L_++)st.push(S([1,2],[...Array(n-L_+1)].map((_,i)=>g.cell(i,i+L_-1,M[i][i+L_-1],s[i]===s[i+L_-1]?'ok':'')),'length '+L_));
 st.push(S(3,[P(g.k(0,5),{t:'hi',s:1}),T_('m',g.bottom+22,'A = A → 2 + P[G..B] = 2 + 3 = 5  (ABCBA)','ok',15)],'5'));
 DDP.push({title:'Longest palindromic subsequence (interval DP)',H:g.bottom+40,code:['P[i][i] = 1','ends same: 2 + P[i+1][j−1]','ends alag: max(P[i+1][j], P[i][j−1])','answer P[1][n], chhoti length pehle'],steps:st})}
/* 30 LIS tails */{const A_=[3,10,2,1,20,4,6,15];const x=i=>20+i*61;let t=[];const st=[S(0,[A_.map((v,i)=>B('a'+i,x(i),20,v,{w:54,h:36}))],'tails = [ ]')];
 A_.forEach((v,i)=>{let p=t.findIndex(z=>z>=v);const ap=p<0;if(ap){p=t.length;t.push(v)}else t[p]=v;st.push(S(ap?1:2,[i?P('a'+(i-1),{t:'fr'}):null,P('a'+i,{t:'hi'}),t.map((z,q)=>B('t'+q,120+q*76,110,z,{w:64,h:40,a:'len '+(q+1),t:q===p?'ok':''})),T_('m',196,ap?`${v} sabse bada → aage jodo`:`${v}: pehla tail ≥ ${v} badlo`,'b',15)],'length = '+t.length))});
 st.push(S(3,[P('a7',{t:'fr'}),t.map((z,q)=>P('t'+q,{t:'fr'})),T_('m',196,'LIS length 4 (3, 4, 6, 15)','ok',17),T_('m2',224,`tails = ${t.join(', ')}: khud LIS hona zaroori nahi`,'b',14)],'4'));
 DDP.push({title:'LIS O(n log n): tails array',H:240,code:['har x ke liye binary search','sabse bada hai → append','warna pehla tail ≥ x ko x se badlo','tails ki length = LIS length'],steps:st})}
/* 31 count subsets */{const a=[1,2,3,4],W=5;const g=gr('t',['∅','1','2','3','4'],['0','1','2','3','4','5'],{w:52,h:32,y:10});const N=[[1,0,0,0,0,0]];a.forEach(v=>{const p=N[N.length-1];N.push(p.map((z,j)=>z+(j>=v?p[j-v]:0)))});
 const st=[S(0,[g.head(),g.blank(),g.row(0,N[0],'fr')],'N[0][0] = 1')];a.forEach((v,i)=>st.push(S([1,2],[g.row(i+1,N[i+1]),i?P('tr'+i,{t:'hd'}):null,P('tr'+(i+1),{t:'hd hi'}),T_('m',g.bottom+20,`element ${v}: upar + upar se ${v} khane left`,'b')])));
 st.push(S(3,[P('tr4',{t:'hd'}),P(g.k(4,5),{t:'ok',s:1}),T_('m',g.bottom+20,'{1, 4}, {2, 3} → 2 subsets','ok',16)],'2'));
 DDP.push({title:'Subset count: {1, 2, 3, 4} me sum 5 → 2',H:g.bottom+36,code:['N[0][0] = 1, baaki 0','element chhodo: N[i−1][j]','element lo: + N[i−1][j − aᵢ]','OR ki jagah +'],steps:st})}
/* 32 partition */{const a=[3,9,7,3],x=j=>22+j*40;let R=new Set([0]);const st=[S(0,[[...Array(12).keys()].map(j=>c_('s'+j,x(j),60,j,36,j?'gh':'ok',{h:36})),T_('h',36,'S = 22, S/2 = 11 tak ke sums','b',15)],'sum 0')];
 a.forEach((v,i)=>{const nw=[...R].map(z=>z+v).filter(z=>z<=11&&!R.has(z));nw.forEach(z=>R.add(z));st.push(S(1,[[...R].map(z=>P('s'+z,{t:nw.includes(z)?'hi':'ok'})),T_('m',136,`element ${v} → naye sums: ${nw.length?nw.sort((p,q)=>p-q).join(', '):'koi nahi (≤ 11)'}`,'b',15)]))});
 st.push(S(2,[[...R].map(z=>P('s'+z,{t:'ok'})),P('s10',{t:'hi',s:1}),T_('m',136,'sabse bada s = 10 = {3, 7}','b',16)],'s = 10'));
 st.push(S(3,[T_('r',180,'22 − 2 × 10 = 2   ({3, 7} vs {9, 3})','ok',18)],'2'));
 DDP.push({title:'Minimum difference partition: {3, 9, 7, 3} → 2',H:200,code:['X[0] = TRUE','har element: purane sums + element','S/2 tak ka sabse bada TRUE = s','answer S − 2s'],steps:st})}
/* 33 coin loops */{const xs=[60,290];const co=['1+1+1+1','1+1+2','2+2'],pe=['1+1+1+1','1+1+2','1+2+1','2+1+1','2+2'];
 DDP.push({title:'Coin loop bahar ya andar? {1, 2}, amount 4',H:290,code:['for coin: for a: ways[a] += ways[a − c]','→ combinations: 1, 1, 2, 2, 3','for a: for coin: ways[a] += ways[a − c]','→ order wale: 1, 1, 2, 3, 5'],steps:[
  S(0,[T_('h1',26,'coin bahar','b',15,140),...co.map((s,i)=>c_('c'+i,xs[0],44+i*42,s,160,'fr',{h:34}))]),
  S(1,[T_('r1',270,'3 tareeke','ok',17,140)],'3'),
  S(2,[T_('h2',26,'amount bahar','b',15,370),...pe.map((s,i)=>c_('p'+i,xs[1],44+i*42,s,160,i===0||i===1||i===4?'fr':'hi',{h:34}))]),
  S(3,[T_('r2',270,'5 tareeke (order alag gina)','bad',16,370)],'5')]})}
/* 34 OBST */{const N=(p,x,y,v,t)=>B(p,x-30,y,v,{w:60,h:34,fs:14,t:t||''});const T3=(pre,x,tr)=>tr.map(([k,dx,y,v,pa],i)=>[N(pre+k,x+dx,y,v,i?'':'hi'),pa?A(pre+'e'+k,pre+pa,pre+k,{v:1,c:'mu nm'}):null]);
 const F=(x,s,t)=>T_('f'+x,206,s,t,14,x);
 DDP.push({title:'Optimal BST: frequency 34, 8, 50 → 142',H:260,code:['cost = Σ frequency × level','root k₁: 34 + 50·2 + 8·3 = 158','root k₂: 8 + (34 + 50)·2 = 176','root k₃: 50 + 34·2 + 8·3 = 142'],steps:[
  S(0,[T_('h',20,'k₁ = 34, k₂ = 8, k₃ = 50','b',15)]),
  S(1,[T3('a',70,[['1',0,40,'k₁:34'],['3',34,96,'k₃:50','1'],['2',0,152,'k₂:8','3']]),F(80,'158','b')],'158'),
  S(2,[T3('b',260,[['2',0,40,'k₂:8'],['1',-40,96,'k₁:34','2'],['3',40,96,'k₃:50','2']]),F(260,'176','b')],'176'),
  S(3,[T3('c',450,[['3',0,40,'k₃:50'],['1',-34,96,'k₁:34','3'],['2',0,152,'k₂:8','1']]),F(440,'142 ✓','ok')],'142'),
  S(3,[T_('r',244,'balanced tree hamesha best nahi: badi frequency upar','ok',15)],'142')]})}
/* 35 DAG longest */{const V={A:[20,110],B:[150,40],C:[150,180],D:[290,110],E:[430,110]},E_=[['A','B',3],['A','C',2],['B','C',4],['B','D',2],['C','D',3],['D','E',1],['C','E',2]];
 const gn=(k,v,t)=>B(k,V[k][0],V[k][1],k+':'+v,{w:64,h:38,rx:19,fs:14,t:t||''});const ed=E_.map(([a,b,w])=>{const bd=a==='C'&&b==='E'?24:0;return [A('e'+a+b,a,b,{st:1,c:'mu',bd}),L('w'+a+b,(V[a][0]+V[b][0])/2+32+(a==='B'&&b==='C'?14:0),(V[a][1]+V[b][1])/2+(bd?38:12),String(w),{t:'b',fs:14})]});
 const d={A:0,B:'−',C:'−',D:'−',E:'−'};const st=[S(0,[Object.keys(V).map(k=>gn(k,d[k],k==='A'?'ok':'')),ed],'order: A B C D E')];
 for(const u of ['A','B','C','D']){const up=[];E_.filter(e=>e[0]===u).forEach(([a,b,w])=>{const n=d[a]+w;if(d[b]==='−'||n>d[b]){d[b]=n;up.push(b)}});st.push(S([1,2],[Object.keys(V).map(k=>gn(k,d[k],k===u?'hi':up.includes(k)?'ok':''))],u+' → '+up.map(b=>b+' = '+d[b]).join(', ')))}
 st.push(S(3,[['A','B','C','D','E'].map(k=>gn(k,d[k],'ok')),['AB','BC','CD','DE'].map(k=>P('e'+k,{c:'ok'})),T_('r',268,'A → B → C → D → E = 3 + 4 + 3 + 1 = '+d.E,'ok',16)],String(d.E)));
 DDP.push({title:'DAG me longest path: topological order DP',H:290,code:['topological order nikaalo','har vertex u order me lo','d[v] = max(d[v], d[u] + w)','Θ(V + E); cycle ho toh ye DP nahi chalta'],steps:st})}
/* 36 MCM 2010 */{const p=[5,10,3,12,5,50,6],n=6,m=[...Array(n+1)].map(()=>Array(n+1).fill(0)),s=[...Array(n+1)].map(()=>Array(n+1).fill(0));for(let L_=2;L_<=n;L_++)for(let i=1;i+L_-1<=n;i++){const j=i+L_-1;m[i][j]=1e9;for(let k=i;k<j;k++){const c=m[i][k]+m[k+1][j]+p[i-1]*p[k]*p[j];if(c<m[i][j]){m[i][j]=c;s[i][j]=k}}}
 const H_=['1','2','3','4','5','6'],g=gr('t',H_,H_,{w:56,h:30,y:10});const st=[S(0,[g.head(),H_.map((_,i)=>g.cell(i,i,0,'fr'))],'5, 10, 3, 12, 5, 50, 6')];
 for(let L_=2;L_<=n;L_++)st.push(S([1,2],[...Array(n-L_+1)].map((_,i)=>g.cell(i,i+L_-1,m[i+1][i+L_],L_===n?'ok':'')),'chain length '+L_));
 st.push(S(3,[P(g.k(0,1),{t:'hi'}),P(g.k(2,5),{t:'hi'}),T_('m',g.bottom+22,`k = 2: ${m[1][2]} + ${m[3][6]} + 5·3·6 = ${m[1][6]}`,'b',16)],'split k = '+s[1][6]));
 st.push(S(3,[T_('r',g.bottom+50,'(A₁A₂)((A₃A₄)(A₅A₆)) → '+m[1][6],'ok',17)],String(m[1][6])));
 DDP.push({title:'6 matrices: poori table → 2010',H:g.bottom+66,code:['m[i][i] = 0','length 2, 3, ... diagonal by diagonal','m[i][j] = min m[i][k] + m[k+1][j] + p·p·p','split k se brackets'],steps:st})}

BVD.add("alg-dp",[["DP ki basics", 0, 3], ["LCS family", 3, 11], ["0/1 knapsack", 11, 15], ["Matrix chain", 15, 20], ["Coin change, subset sum", 20, 26], ["Day 8 revisit", 26, 36]],DDP);
})(BVD.h);
