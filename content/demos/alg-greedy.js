/* demos for alg-greedy */
(function({S,B,A,L,G,K,P,X,row,TT,VALID,tf}){
/* groups: [["Greedy: scheduling",0,4],["Huffman & merging",4,9],["Knapsack",9,12],["BFS",12,18],["DFS & topological sort",18,27]] */
/* Day 6 · Greedy, BFS, DFS demos */
const DGY=[];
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
/* ===== scheduling ===== */
/* 1 activity selection */{const A0=[['A',1,4],['B',3,5],['C',0,6],['D',5,7],['E',8,9],['F',5,9]],sx=t=>70+t*44,y=i=>44+i*36;const so=[...A0].sort((a,b)=>a[2]-b[2]);
 const st=[S(0,[[0,1,2,3,4,5,6,7,8,9].map(t=>L('t'+t,sx(t),28,t,{fs:11})),so.map(([n,s,f],i)=>[L('l'+n,50,y(i)+18,n,{t:'b'}),B('b'+n,sx(s),y(i),`${s}–${f}`,{w:(f-s)*44,h:28,fs:12,t:'fr'})])],'finish time se sorted')];let last=-1,got=[];
 so.forEach(([n,s,f])=>{const ok=s>=last;st.push(S(ok?[1,2]:3,[P('b'+n,{t:ok?'ok':'bad',m:ok?'ok':'x'}),T_('m',278,ok?(got.length?`${n}: start ${s} ≥ ${last} ✓`:`${n}: sabse pehle khatam ✓`):`${n}: start ${s} < ${last} ✗`,ok?'ok':'bad')],ok?[...got,n].join(', '):got.join(', ')));if(ok){got.push(n);last=f}});
 DGY.push({title:'Activity selection: earliest finish',H:296,code:['sort by finish time','pehli activity lo','start ≥ last finish → lo, last = finish','warna chhodo'],steps:st})}
/* 2 wrong rules */{const sx=t=>60+t*40;
 DGY.push({title:'Galat rules: earliest start, shortest duration',H:290,code:['earliest START: lambi activity sabko rok deti hai','shortest DURATION: beech wali do ko kaat deti hai','earliest FINISH: hamesha optimal'],steps:[
  S(0,[L('h1',60,24,'Case 1',{t:'b',an:'start'}),B('a',sx(0),34,'0–10',{w:400,h:26,fs:12,t:'fr'}),B('b',sx(1),66,'1–3',{w:80,h:26,fs:12,t:'fr'}),B('c',sx(4),66,'4–6',{w:80,h:26,fs:12,t:'fr'}),B('d',sx(7),66,'7–9',{w:80,h:26,fs:12,t:'fr'})]),
  S(0,[P('a',{t:'bad',m:'x'}),T_('m',118,'earliest start → sirf 1 activity','bad')],'1'),
  S(2,[P('a',{t:'fr',m:null}),...['b','c','d'].map(k=>P(k,{t:'ok'})),P('m',{s:'earliest finish → 3 activities',t:'ok'})],'3'),
  S(1,[L('h2',60,160,'Case 2',{t:'b',an:'start'}),B('e',sx(0),170,'0–5',{w:200,h:26,fs:12,t:'fr'}),B('g',sx(5),170,'5–10',{w:200,h:26,fs:12,t:'fr'}),B('f',sx(4),202,'4–6',{w:80,h:26,fs:12,t:'bad',m:'x'}),T_('m2',254,'shortest duration 4–6 → sirf 1','bad')],'1'),
  S(2,[P('f',{t:'fr',m:null}),P('e',{t:'ok'}),P('g',{t:'ok'}),P('m2',{s:'earliest finish → 2 activities',t:'ok'})],'2')]})}
/* 3 rooms 2003 */{const ev='as bs cs ae ds ce es fs be de gs ee fe hs ge he'.split(' '),x=i=>14+i*31,st=[S(0,ev.map((e,i)=>B('v'+i,x(i),40,e,{w:28,h:28,fs:12,t:'fr'})))];let c=0,mx=0,on=[];
 ev.forEach((e,i)=>{if(e[1]==='s'){c++;on.push(e[0].toUpperCase())}else{c--;on=on.filter(z=>z!==e[0].toUpperCase())}mx=Math.max(mx,c);
  st.push(S(e[1]==='s'?1:2,[P('v'+i,{t:e[1]==='s'?'ok':'bad'}),B('c'+i,x(i),150-c*18,c,{w:28,h:c*18+18,fs:13,t:c===4?'hi':''}),T_('m',212,'chal rahi: '+(on.join(', ')||'koi nahi'))],`rooms abhi ${c}, max ${mx}`))});
 st.push(S(3,[T_('m2',244,'max overlap = 4 → 4 rooms','ok',16)],'4'));
 DGY.push({title:'GATE 2003: minimum rooms = max overlap',H:260,code:['events time order me','start → count + 1','end → count − 1','answer = count ka maximum'],steps:st})}
/* 4 job sequencing 2005 */{const J=[['T3',30,5],['T9',25,3],['T7',23,2],['T2',20,2],['T4',18,3],['T5',18,4],['T8',16,7],['T1',15,7],['T6',10,5]],x=i=>14+i*55;const st=[S(0,[J.map(([n,p,d],i)=>[B('j'+n,x(i),36,n,{w:50,h:28,fs:13,t:'fr'}),L('p'+n,x(i)+25,82,'₹'+p,{fs:12}),L('d'+n,x(i)+25,98,'d='+d,{fs:12})]),[1,2,3,4,5,6,7].map(s=>B('s'+s,50+(s-1)*62,150,'',{w:54,h:36,a:'slot '+s,t:'gh'}))],'profit descending')];const sl={};let tot=0;
 J.forEach(([n,p,d])=>{let s=d;while(s&&sl[s])s--;if(s){sl[s]=n;tot+=p;st.push(S([1,2],[P('j'+n,{t:'ok'}),P('s'+s,{v:n,t:'ok'}),T_('m',244,`${n}: deadline ${d} → slot ${s}`,'ok')],'profit '+tot))}else st.push(S(3,[P('j'+n,{t:'bad',m:'x'}),T_('m',244,`${n}: slot 1..${d} sab bhare → chhoda`,'bad')],'profit '+tot))});
 DGY.push({title:'GATE 2005: 9 jobs with deadlines → 147',H:264,code:['profit ke descending order me jobs','slot = deadline se shuru, peeche jao','pehla khaali slot → job wahan','koi khaali nahi → job chhodo'],steps:st})}
/* ===== Huffman ===== */
const huff=(syms,o)=>{o=o||{};let id=0;const N=syms.map(([c,w])=>({k:'h'+id++,c,w}));let q=[...N],mg=[];const by=(a,b)=>a.w-b.w||a.k.slice(1)-b.k.slice(1);
 while(q.length>1){q.sort(by);const [a,b]=q.splice(0,2),n={k:'h'+id++,w:Math.round((a.w+b.w)*1e6)/1e6,l:a,r:b};mg.push(n);q.push(n)}
 const root=q[0],lv=[];(function dep(n,d){n.d=d;n.l?(dep(n.l,d+1),dep(n.r,d+1)):lv.push(n)})(root,0);const mx=Math.max(...lv.map(n=>n.d)),dx=(o.W||480)/lv.length,dy=o.dy||58,y0=o.y0||20;lv.forEach((n,i)=>n.x=(520-(o.W||480))/2+dx*(i+.5));(function pos(n){if(n.l){pos(n.l);pos(n.r);n.x=(n.l.x+n.r.x)/2}n.y=y0+n.d*dy})(root);
 const bw_=o.bw||46,box=(n,t)=>B(n.k,Math.round(n.x-bw_/2),n.y,n.w,{w:bw_,h:30,fs:13,t,a:n.c||''});
 const st=[S(0,lv.map(n=>box(n,'fr')),'har symbol ek node')];let sum=0;
 mg.forEach(n=>{sum=Math.round((sum+n.w)*1e6)/1e6;st.push(S([1,2],[P(n.l.k,{t:'hi'}),P(n.r.k,{t:'hi'}),box(n,'ok'),A('a'+n.l.k,n.k,n.l.k,{v:1,c:'mu nm'}),A('a'+n.r.k,n.k,n.r.k,{v:1,c:'mu nm'})],`${n.l.w} + ${n.r.w} = ${n.w}`));st.push(S(1,[P(n.l.k,{t:''}),P(n.r.k,{t:''}),P(n.k,{t:''})],`internal sum = ${sum}`))});
 const yb=y0+mx*dy+30;st.push(S(3,[lv.map(n=>L('c'+n.k,n.x,n.y+62,(function f(m,t){if(m===t)return' ';if(!m.l)return null;const a=f(m.l,t);if(a!=null)return'0'+a;const b=f(m.r,t);return b!=null?'1'+b:null})(root,n).trim(),{t:'ok',fs:12})),o.fin?T_('fin',yb+56,o.fin(sum),'ok',15):null],o.out?o.out(sum):'total = '+sum));
 return{title:o.title,H:yb+(o.fin?72:44),code:o.code||['har symbol ek node (weight = frequency)','do SABSE CHHOTE nodes merge karo','naya node = dono ka sum','left 0, right 1 → code; total bits = internal nodes ka sum'],steps:st}};
/* 5 */DGY.push(huff([['a',5],['b',9],['c',12],['d',13],['e',16],['f',45]],{title:'Huffman tree: 5, 9, 12, 13, 16, 45',fin:s=>`14 + 25 + 30 + 55 + 100 = ${s} bits (fixed: 300)`,out:s=>'224'}));
/* 6 */DGY.push(huff([['T',8],['R',17],['S',19],['P',22],['Q',34]],{title:'GATE 2017 Set 2: P Q R S T → 225 bits',fin:s=>'25 + 41 + 59 + 100 = 225 bits per 100 characters',out:()=>'225'}));
/* 7 */DGY.push(huff([['a',1],['d',2],['b',2],['c',2],['e',3]],{title:'GATE 2021 Set 2: abbccddeee → 23',fin:s=>'3 + 4 + 6 + 10 = 23; lengths b 2 ≤ c 2 ≤ d 3 ✓',out:()=>'23'}));
/* 8 decode */{const bits='110111100111010'.split(''),C={h:'0',g:'10',f:'110',e:'1110',d:'11110'},x=i=>12+i*33;const st=[S(0,[bits.map((b,i)=>B('b'+i,x(i),30,b,{w:30,h:34,fs:15})),Object.keys(C).map((k,i)=>[B('k'+k,40+i*90,120,k,{w:40,h:32,t:'chip'}),L('c'+k,60+i*90,172,C[k],{t:'b'})])],'Fibonacci → skewed tree')];let i=0,out='';
 while(i<bits.length){const k=Object.keys(C).find(k=>bits.join('').startsWith(C[k],i)),n=C[k].length;out+=k;st.push(S(2,[[...Array(n)].map((_,j)=>P('b'+(i+j),{t:'hi'})),P('k'+k,{t:'ok'})],out));st.push(S(2,[[...Array(n)].map((_,j)=>P('b'+(i+j),{t:'ok'})),P('k'+k,{t:'chip'}),K('r'+i,x(i),x(i+n-1)+30,82,k,{up:1,t:'ok'})],out));i+=n}
 DGY.push({title:'GATE IT 2006: 110111100111010 decode karo',H:196,code:['a1 b1 c2 d3 e5 f8 g13 h21 → h = 0, g = 10, f = 110, ...','left se padho','jaise hi koi code match ho, letter likho (prefix code)'],steps:st})}
/* 9 merge 2014 */DGY.push(huff([['P',20],['Q',24],['R',30],['S',35],['T',50]],{title:'GATE 2014 Set 2: 5 sequences merge → 358',code:['5 sorted sequences','do sabse chhoti merge karo','worst case comparisons = m + n − 1','total = (44 + 65 + 94 + 159) − 4 merges'],fin:s=>`43 + 64 + 93 + 158 = 362 − 4 = 358 comparisons`,out:()=>'358'}));
/* ===== knapsack ===== */
/* 10 fractional */{const it=[['1',60,10],['2',100,20],['3',120,30]],st=[S(0,[tbl('t',110,20,[['item','value','weight','v/w'],...it.map(([n,v,w])=>[n,v,w,v/w])],{w:70}),B('bag',60,200,'',{w:400,h:44,t:'gh',n:'bag: 50 kg'})],'ratios 6, 5, 4')];let x=60,val=0,c=50;
 it.forEach(([n,v,w],i)=>{const t=Math.min(w,c);val+=v*t/w;c-=t;st.push(S(t===w?1:2,[[0,1,2,3].map(j=>P('t'+(i+1)+'_'+j,{t:'ok'})),B('f'+n,x,200,t===w?`item ${n}`:`${t}/${w} of item ${n}`,{w:t*8,h:44,fs:13,t:t===w?'ok':'hi'}),T_('m',276,`+ ${v*t/w} (${t} kg), bacha ${c} kg`)],'value '+val));x+=t*8});
 st.push(S(3,[P('m',{s:'fractional 240; 0/1 me best 220 (item 2 + 3)',t:'ok'})],'240'));
 DGY.push({title:'Fractional knapsack: v/w greedy',H:294,code:['v/w ke descending order me','poora item aa jaaye toh poora lo','aakhri item ka fraction: 20/30','max ek item ka fraction hota hai'],steps:st})}
/* 11 GATE 2018 */{const it=[['4',24,2,12],['1',60,10,6],['3',20,4,5],['2',28,7,4]];const st=[S(0,[tbl('t',110,16,[['item','value','weight','v/w'],...it],{w:70}),B('g',40,196,'',{w:440*11/11,h:32,t:'gh'}),L('gl',40,190,'greedy (11 kg)',{an:'start',fs:12}),B('o',40,252,'',{w:440,h:32,t:'gh'}),L('ol',40,246,'optimal (11 kg)',{an:'start',fs:12})])];
 let x=40,c=11,v=0;it.forEach(([n,val,w],i)=>{const ok=w<=c;if(ok){c-=w;v+=val}st.push(S(ok?1:2,[[0,1,2,3].map(j=>P('t'+(i+1)+'_'+j,{t:ok?'ok':'bad'})),ok?B('gi'+n,x,196,'item '+n,{w:w*40,h:32,fs:12,t:'ok'}):null],`V_greedy = ${v}`+(ok?'':`  (item ${n}: ${w} > ${c} kg)`)));if(ok)x+=w*40});
 st.push(S(3,B('oi',40,252,'item 1 (10 kg) = 60',{w:400,h:32,fs:12,t:'hi'}),'V_opt = 60'));st.push(S(3,T_('m',308,'60 − 44 = 16','ok',16),'16'));
 DGY.push({title:'GATE 2018: 0/1 knapsack, greedy vs optimal → 16',H:324,code:['v/w order: item 4, 1, 3, 2','aata hai → lo','nahi aata → chhodo (tod nahi sakte)','optimal: sirf item 1 = 60'],steps:st})}
/* 12 coin */{const cn=(k,x,y,v,t)=>B(k,x,y,v,{w:44,h:44,rx:22,t});
 DGY.push({title:'Coins {1, 3, 4}, amount 6: greedy fail',H:230,code:['greedy: sabse bada coin jo aa sake','DP / best: 3 + 3','greedy sirf kuch coin systems pe sahi'],steps:[
  S(0,[L('g',60,66,'greedy',{t:'b'}),L('o',60,146,'best',{t:'b'})],'amount 6'),S(0,cn('a',120,40,4,'ok'),'bacha 2'),S(0,cn('b',176,40,1,'ok'),'bacha 1'),S(0,[cn('c',232,40,1,'ok'),L('g3',360,68,'3 coins',{t:'bad',fs:15})],'3 coins'),
  S(1,cn('d',120,120,3,'hi'),'bacha 3'),S(1,[cn('e',176,120,3,'hi'),L('o2',360,148,'2 coins ✓',{t:'ok',fs:15})],'2 coins'),S(2,T_('m',206,'greedy choice property nahi → DP chahiye','b'),'greedy ✗')]})}
/* ===== BFS ===== */
const GP={s:[60,110],a:[160,50],b:[160,170],c:[270,50],d:[270,170],e:[380,50],f:[380,170],g:[460,110]},GE_=[['s','a'],['s','b'],['a','c'],['a','b'],['b','d'],['c','d'],['c','e'],['d','f'],['e','g'],['f','g']];
const adj=(E,dir)=>{const r={};E.forEach(([u,v])=>{(r[u]=r[u]||[]).push(v);r[v]=r[v]||[];if(!dir)r[v].push(u)});for(const k in r)r[k].sort();return r};
const ek=(E,u,v)=>E.some(([a,b])=>a===u&&b===v)?u+v:v+u;
/* 13 BFS */{const G_=adj(GE_),d={s:0},q=['s'],st=[S([0,1],[gE(GP,GE_),gN(GP),P('ns',{t:'hi'}),L('ds',60,84,'0',{t:'b',fs:13}),L('ql',30,262,'queue',{t:'b',an:'start'}),B('q0_s',90,244,'s',{w:36,h:30,t:'hi'})],'d[s] = 0')];const out=[];let ph=0;
 const drawQ=()=>[X(...Object.keys(GP).map(k=>'q_'+k)),X('q0_s'),q.map((k,i)=>B('q_'+k,90+i*42,244,k,{w:36,h:30,t:'hi'}))];
 while(q.length){const u=q.shift();out.push(u);const nw=G_[u].filter(v=>d[v]==null);nw.forEach(v=>{d[v]=d[u]+1;q.push(v)});
  st.push(S(nw.length?[2,3,4]:[2],[P('n'+u,{t:'ok'}),nw.map(v=>[P('n'+v,{t:'hi'}),L('d'+v,GP[v][0],GP[v][1]+(GP[v][1]>120?32:-26),d[v],{t:'b',fs:13}),P('e'+ek(GE_,u,v),{c:'ok nm'})]),drawQ()],'order: '+out.join(' ')))}
 st.push(S(3,T_('m',230,'hari edges = BFS tree = shortest paths from s','ok',13),'levels: s0 | a b 1 | c d 2 | e f 3 | g 4'));
 DGY.push({title:'BFS: queue aur levels',H:290,code:['mark s, d[s] = 0','enqueue s','u = dequeue','unmarked neighbours: mark, d = d[u] + 1','enqueue'],steps:st})}
/* 14 order check 2017 */{const p={M:[110,50],N:[260,50],O:[410,50],R:[110,170],Q:[260,170],P:[410,170]},E=[['M','N'],['N','O'],['M','R'],['M','Q'],['N','Q'],['O','Q'],['O','P'],['Q','P']],G_=adj(E);
 const ops=['MNOPQR','NQMPOR','QMNROP','POQNMR'],st=[S(0,[gE(p,E),gN(p)])];
 ops.forEach((o,i)=>{const seen=[o[0]],q=[o[0]];let bad=-1;while(q.length&&bad<0){const u=q.shift(),nb=G_[u].filter(v=>!seen.includes(v)),nx=[...o.slice(seen.length,seen.length+nb.length)];if(nx.some(z=>!nb.includes(z))){bad=seen.length+nx.findIndex(z=>!nb.includes(z));break}seen.push(...nx);q.push(...nx)}
  const msg=bad<0?'P → O, Q; O → N; Q → M; M → R ✓':`${o[bad]} abhi nahi aa sakta: pehle ${o[0]} ke neighbours ${G_[o[0]].join(', ')}`;
  st.push(S(i===3?2:1,[[...o].map((c,j)=>B('o'+j,120+j*48,216,c,{w:42,h:34,t:bad<0?'ok':j<bad?'fr':j===bad?'bad':'',m:j===bad?'x':null})),L('op',100,239,'ABCD'[i]+')',{t:'b',an:'end'}),T_('m',276,msg,bad<0?'ok':'bad')],bad<0?'D) POQNMR':'ABCD'[i]+' ✗'))});
 DGY.push({title:'GATE 2017 Set 2: kaunsa BFS order valid?',H:292,code:['edges MN NO MR MQ NQ OQ OP QP','dequeue u → u ke SAARE naye neighbours pehle aane chahiye','valid'],steps:st})}
/* 15 bipartite */{const c4={1:[90,50],2:[200,50],3:[200,160],4:[90,160]},c5={a:[370,40],b:[450,100],c:[420,190],d:[320,190],e:[290,100]};const Ea=[['1','2'],['2','3'],['3','4'],['1','4']],Eb=[['a','b'],['b','c'],['c','d'],['d','e'],['a','e']];
 DGY.push({title:'BFS se 2-colouring (bipartite test)',H:270,code:['source level 0 → colour 0','level even → colour 0, odd → colour 1','edge ke dono ends same level → odd cycle → not bipartite'],steps:[
  S(0,[gE(c4,Ea),gN(c4),gE(c5,Eb),gN(c5),P('n1',{t:'ok'}),P('na',{t:'ok'})],'level 0'),
  S(1,[nc('24','hi'),nc('be','hi')],'level 1'),S(1,[nc('3','ok'),nc('cd','ok')],'level 2'),
  S(1,[L('m1',145,220,'4-cycle: sab edges alag rang ✓',{t:'ok'})],'even cycle → bipartite'),
  S(2,[P('ecd',{c:'bad nm'}),L('m2',370,236,'c, d dono level 2 ✗',{t:'bad'})],'odd cycle → not bipartite')]})}
/* 16 tree diameter 2025 */{const p={a:[60,40],b:[150,90],c:[240,50],f:[300,20],g:[340,66],e:[70,140],h:[40,210],d:[230,150],i:[160,210],j:[270,220],k:[330,130],l:[390,86],m:[410,150],n:[480,170]},E='ab bc bd be cf cg eh di dj dk kl km mn'.split(' ').map(x=>[x[0],x[1]]);const G_=adj(E),dist=s=>{const d={[s]:0},q=[s];while(q.length){const u=q.shift();G_[u].forEach(v=>{if(d[v]==null){d[v]=d[u]+1;q.push(v)}})}return d};const d1=dist('b'),d2=dist('n');const sh=(d)=>Object.keys(d).map(k=>P('n'+k,{v:d[k]}));
 DGY.push({title:'GATE 2025 Set 2: double BFS = tree diameter → 6',H:260,code:['koi bhi v se BFS (yahan b)','sabse door u = n','u se dobara BFS','sabse door distance = diameter'],steps:[
  S(0,[gE(p,E),gN(p),P('nb',{t:'hi'})],'start b'),S(0,sh(d1),'distances from b'),S(1,[P('nn',{t:'ok',m:'ok'}),T_('m',250,'sabse door: n (distance 4)')],'u = n'),S(2,[sh(d2),P('nb',{t:''})],'distances from n'),
  S(3,['mn','km','dk','bd','bc','cf'].map(e=>P('e'+e,{c:'ok nm'})).concat([P('nf',{t:'ok'}),P('m',{s:'n – m – k – d – b – c – f = 6 edges',t:'ok'})]),'6')]})}
/* 17 height vs diameter */{const x=i=>40+i*73;const path=(pre,y)=>[0,1,2,3,4,5,6].map(i=>B(pre+i,x(i)-17,y,'',{w:34,h:34,rx:17}));const ln=(pre)=>[0,1,2,3,4,5].map(i=>A(pre+'e'+i,pre+i,pre+(i+1),{st:1,c:'mu nm'}));
 DGY.push({title:'GATE 2025 Set 1: BFS height ≥ diameter / 2',H:230,code:['path graph, diameter D = 6','root end pe → height 6 = D','root beech me → height 3 = D/2','height h: D ≤ 2h → h ≥ ⌈D/2⌉; D = 30 → h ≥ 15'],steps:[
  S(0,[path('p',40),ln('p'),path('r',140),ln('r')],'D = 6'),S(1,[0,1,2,3,4,5,6].map(i=>P('p'+i,{v:i,t:i===0?'hi':i===6?'ok':''})),'height 6'),S(2,[0,1,2,3,4,5,6].map(i=>P('r'+i,{v:Math.abs(i-3),t:i===3?'hi':i%6===0?'ok':''})),'height 3'),S(3,T_('m',214,'D/2 ≤ height ≤ D, "exactly" wale options galat','ok'),'at least 15')]})}
/* 18 1→100 */{const r=[100,99,33,11,10,9,3,1],x=i=>14+i*63;const st=[S(0,B('v0',x(0),70,100,{w:46,h:38,t:'hi'}),'ulta chalo: 100 se')];for(let i=1;i<r.length;i++){const dv=r[i]*3===r[i-1];st.push(S(dv?1:2,[P('v'+(i-1),{t:''}),B('v'+i,x(i),70,r[i],{w:46,h:38,t:'hi'}),A('a'+i,'v'+(i-1),'v'+i,{hz:1,c:dv?'ok':'ink'}),L('l'+i,x(i)-8,54,dv?'÷3':'−1',{t:dv?'ok':'b',fs:12})],i+' edges'))}
 st.push(S(3,T_('m',160,'1 → 3 → 9 → 10 → 11 → 33 → 99 → 100','ok'),'7'));DGY.push({title:'GATE IT 2005: 1 se 100, edges i+1 ya 3i → 7',H:184,code:['target se source ki taraf','3 se divide ho → ÷3','warna −1','BFS distance = 7'],steps:st})}
/* ===== DFS ===== */
/* 19 DFS d/f */{const p={a:[70,50],b:[190,50],c:[310,50],d:[70,160],e:[190,160],f:[310,160]},E=[['a','b'],['a','d'],['b','c'],['b','e'],['c','f'],['e','f'],['d','e']],G_=adj(E);const st=[S(0,[gE(p,E),gN(p),L('sl',440,30,'stack',{t:'b'})])];let t=0;const D={},F={},stk=[];
 const sk=()=>[X(...Object.keys(p).map(k=>'k_'+k)),stk.map((k,i)=>B('k_'+k,415,190-i*32,k,{w:50,h:28,fs:14,t:'hi'}))];
 const lab=k=>L('t_'+k,p[k][0],p[k][1]+(p[k][1]>100?34:-24),`${D[k]}/${F[k]||''}`,{t:F[k]?'ok':'b',fs:12});
 (function go(u,par){D[u]=++t;stk.push(u);st.push(S(1,[P('n'+u,{t:'hi'}),par?P('e'+ek(E,par,u),{c:'ok nm'}):null,lab(u),sk()],`d[${u}] = ${t}`));G_[u].forEach(v=>{if(!D[v])go(v,u)});F[u]=++t;stk.pop();st.push(S(4,[P('n'+u,{t:'ok'}),lab(u),sk()],`f[${u}] = ${t}`))})('a');
 st.push(S(3,[T_('m',226,'hari = tree edges (5), baaki = back edges (2)','ok')],'tree n − k = 6 − 1 = 5'));
 DGY.push({title:'DFS: stack, discovery / finish time',H:240,code:['DFS(u):','  d[u] = ++time; mark u (stack me)','  for v in Adj[u]:','    unmarked → DFS(v)','  f[u] = ++time (stack se bahar)'],steps:st})}
/* 20 edge types directed */{const p={u:[90,50],v:[90,170],w:[230,170],x:[230,50],y:[370,50]};
 const E2=[['u','v'],['v','w'],['w','x'],['x','v'],['u','x'],['y','x'],['y','w']];
 DGY.push({title:'DFS edge types: tree, back, forward, cross',H:262,code:['tree: v naya','back: v abhi stack me (ancestor) → cycle','forward: v descendant, khatam ho chuka','cross: v khatam, koi rishta nahi'],steps:[
  S(0,[gE(p,E2,{dir:1}),gN(p),P('nu',{t:'hi'}),L('lu',90,26,'1/8',{t:'b',fs:13})],'u: d = 1'),
  S(0,[P('euv',{c:'ok'}),P('nv',{t:'hi'}),L('lv',90,206,'2/7',{t:'b',fs:13})],'u → v tree'),S(0,[P('evw',{c:'ok'}),P('nw',{t:'hi'}),L('lw',230,206,'3/6',{t:'b',fs:13})],'v → w tree'),S(0,[P('ewx',{c:'ok'}),P('nx',{t:'hi'}),L('lx',230,26,'4/5',{t:'b',fs:13})],'w → x tree'),
  S(1,[P('exv',{c:'bad'}),T_('m',236,'x → v: v abhi khula hai → BACK edge → cycle','bad')],'cycle v → w → x → v'),
  S(2,[nc('xwv','ok'),P('eux',{c:'y'}),P('m',{s:'u → x: x, u ka descendant, pehle hi khatam → FORWARD',t:'b'})],'d[u] < d[x] < f[x] < f[u]'),
  S(3,[P('nu',{t:'ok'}),P('ny',{t:'hi'}),L('ly',370,26,'9/10',{t:'b',fs:13}),P('eyx',{c:'ink'}),P('eyw',{c:'ink'}),P('m',{s:'y → x, y → w: dono khatam, y unka ancestor nahi → CROSS',t:'b'})],'f[x] < d[y]')]})}
/* 21 parenthesis */{const sx=t=>50+t*42,iv=[['u',1,8,0],['v',2,7,1],['w',3,6,2],['x',4,5,3],['y',9,10,0]];
 DGY.push({title:'Parenthesis theorem: intervals',H:250,code:['har vertex ka interval [d, f]','andar = descendant','alag = koi rishta nahi','aadha overlap KABHI nahi (GATE 2026 option D)'],steps:[
  S(0,[[1,2,3,4,5,6,7,8,9,10].map(t=>L('t'+t,sx(t),26,t,{fs:11})),iv.map(([k,d,f,r])=>B('i'+k,sx(d)-10,40+r*34,`${k} [${d}, ${f}]`,{w:(f-d)*42+20,h:28,fs:f-d>2?12:10.5}))]),
  S(1,['v','w','x'].map(k=>P('i'+k,{t:'ok'})),'x ⊂ w ⊂ v ⊂ u'),S(2,P('iy',{t:'hi'}),'y disjoint'),S(3,[B('bd',sx(5)-10,190,'[5, 9] jaisa?',{w:188,h:28,fs:12,t:'bad',m:'x'})],'d[u] < d[v] < f[u] < f[v] impossible')]})}
/* 22 Kahn */{const p={a:[60,110],b:[170,50],c:[290,50],d:[170,170],e:[290,170],f:[410,110]},E=[['a','b'],['b','c'],['c','f'],['a','d'],['d','e'],['e','f']],G_=adj(E,1),ind={};Object.keys(p).forEach(k=>ind[k]=E.filter(e=>e[1]===k).length);
 const st=[S(0,[gE(p,E,{dir:1}),gN(p),Object.keys(p).map(k=>L('i'+k,p[k][0]+24,p[k][1]-16,ind[k],{t:'b',fs:13}))],'chhote number = in-degree')];const o=[];let q=['a'];
 while(q.length){const u=q.shift();o.push(u);const el_=[];G_[u].forEach(v=>{ind[v]--;el_.push(X('e'+u+v),L('i'+v,p[v][0]+24,p[v][1]-16,ind[v],{t:ind[v]?'b':'ok',fs:13}));if(!ind[v])q.push(v)});st.push(S([1,2],[P('n'+u,{t:'ok'}),X('i'+u),el_,q.map(v=>P('n'+v,{t:'hi'})),B('o'+o.length,90+(o.length-1)*58,228,u,{w:48,h:32,t:'ok'})],o.join(' ')))}
 st.push(S(3,[],'a b d c e f (ek valid order)'));DGY.push({title:"Kahn's topological sort (in-degree 0)",H:276,code:['in-degree nikaalo','in-degree 0 wala nikaalo, output karo','uski edges hatao → in-degree ghatao','sab nikal gaye → DAG; bache toh cycle'],steps:st})}
/* 23 topo via finish */{const p={1:[60,120],2:[180,50],3:[180,190],4:[310,120],5:[440,50],6:[440,190]},E=[['1','2'],['1','3'],['2','4'],['2','5'],['3','4'],['3','6'],['4','5'],['4','6']],G_=adj(E,1);const st=[S(0,[gE(p,E,{dir:1}),gN(p)])];let t=0;const D={},F={},o=[];
 (function go(u){D[u]=++t;st.push(S(0,P('n'+u,{t:'hi',a:`${D[u]}/`}),`DFS(${u})`));G_[u].forEach(v=>{if(!D[v])go(v)});F[u]=++t;o.unshift(u);st.push(S(1,[P('n'+u,{t:'ok',a:`${D[u]}/${F[u]}`}),o.map((k,i)=>B('o'+k,110+(i+6-o.length)*52,246,k,{w:44,h:30,t:'ok'}))],`f[${u}] = ${F[u]} → list ke AAGE ${u}`))})('1');
 st.push(S(2,[],o.join(' ')));DGY.push({title:'Topological sort = finish time descending',H:290,code:['DFS chalao','vertex khatam hua → list ke aage lagao','har edge u → v me f[u] > f[v] (GATE IT 2007)'],steps:st})}
/* 24 count orders */{const all=['bcde','bdce','bdec','dbce','dbec','debc'];DGY.push({title:'GATE 2016: kitne topological orders? → 6',H:300,code:['a pehle, f aakhri (fixed)','b → c aur d → e: do chains interleave','4 me se 2 jagah b, c ke liye: C(4, 2) = 6'],steps:[
  S(0,[B('a',60,30,'a',{w:40,h:32,t:'hi'}),B('f',420,30,'f',{w:40,h:32,t:'hi'}),...[0,1,2,3].map(i=>B('s'+i,130+i*70,30,'?',{w:46,h:32,t:'gh'}))],'beech me 4 jagah'),
  ...all.map((o,i)=>S(1,[[...o].map((c,j)=>P('s'+j,{v:c,t:'bc'.includes(c)?'ok':''})),L('r'+i,i%2?360:160,104+Math.floor(i/2)*34,'a '+[...o].join(' ')+' f',{t:'b',fs:15})],String(i+1))),
  S(2,T_('m',240,'C(4, 2) = 6','ok',18),'6')]})}
/* 25 articulation */{const p={1:[90,50],2:[50,150],3:[190,150],4:[110,220],5:[320,90],6:[400,190],7:[460,90]},E=[['1','2'],['1','3'],['2','3'],['2','4'],['3','5'],['5','6'],['5','7']];const pt=[['2','4 kat gaya',['4']],['3','{5, 6, 7} kat gaye',['5','6','7']],['5','6 aur 7 kat gaye',['6','7']],['1','graph juda raha',[]]];const st=[S(0,[gE(p,E),gN(p)])];
 pt.forEach(([v,m,cut],i)=>st.push(S(cut.length?1:2,[nc('1234567','',{dm:0}),E.map(([a,b])=>P('e'+a+b,{c:a===v||b===v?'bad nm':'mu nm'})),P('n'+v,{t:'bad'}),cut.map(k=>P('n'+k,{t:'hi'})),T_('m',262,`${v} hatao → ${m}`,cut.length?'bad':'ok')],cut.length?`articulation: ${pt.slice(0,i+1).map(z=>z[0]).join(', ')}`:'1 nahi')));
 st.push(S(3,[E.map(([a,b])=>P('e'+a+b,{c:'mu nm'})),nc('1467',''),nc('235','ok'),P('m',{s:'3 articulation points; leaves 4, 6, 7 kabhi nahi',t:'ok'})],'3'));
 DGY.push({title:'GATE 1999: articulation points → 2, 3, 5',H:278,code:['vertex hatao, uski edges bhi','graph toot gaya → articulation point','nahi toota → nahi','low[child] ≥ d[u] se O(V + E) me milta hai'],steps:st})}
/* 26 SCC */{const p={a:[60,60],b:[170,60],c:[115,160],d:[290,60],e:[290,160],f:[420,110]},E=[['a','b'],['b','c'],['c','a'],['b','d'],['d','e',null,16],['e','d',null,16],['e','f']];
 DGY.push({title:'SCC (Kosaraju): G aur Gᵀ ke SCC same',H:260,code:['DFS on G: finish times','transpose: saari edges ulti','Gᵀ pe DFS, finish descending','har tree = ek SCC'],steps:[
  S(0,[gE(p,E,{dir:1}),gN(p)]),S(0,[['a',12],['b',11],['c',4],['d',10],['e',9],['f',8]].map(([k,f])=>L('f'+k,p[k][0],p[k][1]+('ce'.includes(k)?34:-25),'f = '+f,{t:'b',fs:12})),'finish descending: a b d e f c'),
  S(1,E.map(([u,v,w,b])=>P('e'+u+v,{f:'n'+v,t:'n'+u,c:'y',bd:b?-b:0})),'Gᵀ'),
  S(2,nc('abc','ok'),'SCC 1 = {a, b, c}'),S(2,nc('de','hi'),'SCC 2 = {d, e}'),S(3,[nc('f','bad'),T_('m',236,'{a, b, c} → {d, e} → {f}: condensation hamesha DAG','ok')],'3 SCCs')]})}
/* 27 recursion depth 2014 */{const p={},E=[],id=(g,r,c)=>g+r+c;['L','R'].forEach((g,gi)=>{for(let r=0;r<3;r++)for(let c=0;c<3;c++){p[id(g,r,c)]=[40+c*62+gi*250,40+r*62];if(c<2)E.push([id(g,r,c),id(g,r,c+1)]);if(r<2)E.push([id(g,r,c),id(g,r+1,c)])}});p.X=[228,164];p.Y=[228,102];p.Z=[486,102];E.push(['L22','X'],['X','R20'],['X','Y'],['R12','Z']);
 const pa=['L00','L01','L02','L12','L11','L10','L20','L21','L22','X','R20','R21','R22','R12','R02','R01','R11','R10','R00'];const st=[S(0,[E.map(([u,v])=>A('e'+u+v,'n'+u,'n'+v,{st:1,c:'mu nm'})),Object.keys(p).map(k=>B('n'+k,p[k][0]-13,p[k][1]-13,'',{w:26,h:26,rx:13,fs:11}))],'21 vertices')];
 pa.forEach((k,i)=>st.push(S(1,[P('n'+k,{v:i+1,t:'ok'}),i?P('e'+(E.some(e=>e[0]===pa[i-1]&&e[1]===k)?pa[i-1]+k:k+pa[i-1]),{c:'ok nm'}):null],'depth '+(i+1))));
 st.push(S(2,T_('m',206,'9 + 1 + 9 = 19 (Y, Z chhoot gaye)','ok',15),'19'));DGY.push({title:'GATE 2014 Set 3: max recursion depth → 19',H:226,code:['max depth = sabse lamba simple path','left grid poora (9) → X → right grid poora (9)','Y leaf hai: wahan gaye toh wapas aana padega'],steps:st})}

BVD.add("alg-greedy",[["Greedy: scheduling", 0, 4], ["Huffman & merging", 4, 9], ["Knapsack", 9, 12], ["BFS", 12, 18], ["DFS & topological sort", 18, 27]],DGY);
})(BVD.h);
