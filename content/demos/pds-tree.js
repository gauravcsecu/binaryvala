/* demos for pds-tree */
(function({S,B,A,L,G,K,P,X,row,TT,VALID,tf}){
/* groups: [["Traversals",0,7],["Tree properties",7,10],["BST",10,17],["Binary heap",17,25]] */
/* Day 3 · Trees, BST, heaps demos */
const DTR=[];
/* layout: node at heap index i (1-based) -> x by level slot, y by depth */
const dep=i=>31-Math.clz32(i);
const tx=(i,W)=>{const d=dep(i),p=i-(1<<d);return Math.round((W||520)*(p+.5)/(1<<d))};
const tn=(k,i,v,o)=>{o=o||{};const w=o.w||44,h=o.h||36;return B(k,tx(i)-w/2,(o.y0!=null?o.y0:18)+dep(i)*(o.dy||64),v,Object.assign({w,h,t:''},o))};
const te=(k,f,t,o)=>A(k,f,t,Object.assign({v:1,c:'mu'},o||{}));
/* tree from {index:value}; node keys pre+index */
const tree=(pre,m,o)=>{const out=[];for(const i in m){out.push(tn(pre+i,+i,m[i],o));if(+i>1)out.push(te(pre+'e'+i,pre+(i>>1),pre+i))}return out};
/* heap scene: nodes keyed by value (so swaps animate as moves), array row below */
const heap=(arr,o)=>{o=o||{};const hl=o.hl||{},out=[],n=arr.length;
 arr.forEach((v,j)=>{const i=j+1;out.push(tn('v'+v,i,v,{y0:o.y0!=null?o.y0:16,dy:o.dy||54,w:o.w||42,h:o.h||34,t:hl[i]||''}));
  if(i>1)out.push(te('e'+i,'v'+arr[(i>>1)-1],'v'+v,{c:hl['e'+i]||'mu'}));
  if(o.row!==false)out.push(B('a'+i,(o.ax||20)+j*(o.ag||48),o.ay||262,v,{w:o.aw||42,h:32,a:String(i),t:hl[i]||''}))});
 return out};
const ch=(k,x,y,s,o)=>B(k,x,y,s,Object.assign({t:'chip',w:58,h:30},o||{}));
const T7={1:'A',2:'B',3:'C',4:'D',5:'E',6:'F',7:'G'};
function trav(m,i,t,out){if(!(i in m))return;if(t==='pre')out.push(i);trav(m,2*i,t,out);if(t==='in')out.push(i);trav(m,2*i+1,t,out);if(t==='post')out.push(i)}

/* ===== Traversals ===== */
function travDemo(title,t,code,line){const o=[];trav(T7,1,t,o);let s='';
 return {title,H:260,code,steps:[S(0,tree('n',T7,{y0:24,dy:84}),''),
  ...o.map((i,j)=>{s+=(j?' ':'')+T7[i];return S(line,[P('n'+i,{t:'hi'}),j?P('n'+o[j-1],{t:'ok'}):null],s)}),
  S(0,P('n'+o[o.length-1],{t:'ok'}),s)]}}
/* 1 */DTR.push(travDemo('Preorder: Root, Left, Right','pre',['void pre(node *t) {','  if (!t) return;','  visit(t);        // N','  pre(t->left);    // L','  pre(t->right);   // R','}'],2));
/* 2 */DTR.push(travDemo('Inorder: Left, Root, Right','in',['void in(node *t) {','  if (!t) return;','  in(t->left);     // L','  visit(t);        // N','  in(t->right);    // R','}','BST ka inorder = sorted'],3));
/* 3 */DTR.push(travDemo('Postorder: Left, Right, Root','post',['void post(node *t) {','  if (!t) return;','  post(t->left);   // L','  post(t->right);  // R','  visit(t);        // N  (root sabse last)','}'],4));

/* 4 */{const qx=j=>40+j*62,ord=[1,2,3,4,5,6,7];const st=[S(0,[...tree('n',T7,{y0:20,dy:66}),L('ql',20,236,'queue',{an:'start'}),G('qg',30,246,460,54,'',{})]) ];
 let out='',q=[1];st.push(S(0,B('q1',qx(0),256,'A',{w:46,h:34,t:'hi'}),''));
 ord.forEach((i,j)=>{const ch2=[2*i,2*i+1].filter(c=>c<=7);out+=(j?' ':'')+T7[i];q.shift();q.push(...ch2);
  st.push(S([1,2,3],[X('q'+i),P('n'+i,{t:'ok'}),...ch2.map(c=>P('n'+c,{t:'hi'})),...q.map((c,k)=>B('q'+c,qx(k),256,T7[c],{w:46,h:34,t:'hi'}))],out))});
 DTR.push({title:'Level order (BFS) with a queue',H:320,code:['enqueue(root);','while (queue not empty) {','  t = dequeue(); visit(t);','  enqueue(t->left); enqueue(t->right);','}'],steps:st})}

/* 5 */{const IN=['D','B','E','A','F','C','G'],PRE=['A','B','D','E','C','F','G'],pos={A:1,B:2,C:3,D:4,E:5,F:6,G:7};
 const nodeOf=c=>tn('t'+c,pos[c],c,{y0:160,dy:56});
 const r=(p,y,v)=>v.map((c,i)=>B(p+i,140+i*52,y,c,{w:44,h:32}));
 DTR.push({title:'Tree banao: inorder + preorder',H:330,code:['preorder ka pehla = root','inorder me root ke left = left subtree, right = right subtree','dono halves pe yahi recursively'],steps:[
  S(0,[L('li',130,24+16,'inorder',{an:'end'}),...r('i',24,IN),L('lp',130,96+16,'preorder',{an:'end'}),...r('p',96,PRE)]),
  S(0,[P('p0',{t:'hi'}),P('i3',{t:'hi'}),nodeOf('A')]),
  S(1,[P('i0',{t:'ok'}),P('i1',{t:'ok'}),P('i2',{t:'ok'}),P('i4',{t:'fr'}),P('i5',{t:'fr'}),P('i6',{t:'fr'}),K('kl',140,288,64,'left',{t:'y',up:1}),K('kr',348,496,64,'right',{up:1})]),
  S(2,[P('p0',{t:'ok'}),P('p1',{t:'hi'}),P('i1',{t:'hi'}),nodeOf('B'),te('eB','tA','tB')]),
  S(2,[P('p1',{t:'ok'}),P('p2',{t:'ok'}),P('p3',{t:'ok'}),P('i1',{t:'ok'}),nodeOf('D'),nodeOf('E'),te('eD','tB','tD'),te('eE','tB','tE')]),
  S(2,[X('kl'),P('kr',{t:'y'}),P('p4',{t:'hi'}),P('i5',{t:'hi'}),nodeOf('C'),te('eC','tA','tC')]),
  S(2,[P('p4',{t:'ok'}),P('p5',{t:'ok'}),P('p6',{t:'ok'}),P('i4',{t:'ok'}),P('i5',{t:'ok'}),P('i6',{t:'ok'}),nodeOf('F'),nodeOf('G'),te('eF','tC','tF'),te('eG','tC','tG'),X('kr')],'postorder: D E B F G C A')]})}

/* 6 */{const POST=[8,9,6,7,4,5,2,3,1],IN=[8,6,9,4,7,2,5,1,3],ix={1:1,2:2,3:3,4:4,5:5,6:8,7:9,8:16,9:17};
 const o={y0:112,dy:46,w:28,h:28};const nd=v=>tn('t'+v,ix[v],v,o);const ed=v=>te('e'+v,'t'+Object.keys(ix).find(k=>ix[k]===ix[v]>>1),'t'+v);
 const r=(p,y,v)=>v.map((c,i)=>B(p+c,90+i*46,y,c,{w:38,h:30}));
 DTR.push({title:'GATE 2018: postorder + inorder → height',H:370,code:['post: 8 9 6 7 4 5 2 3 1   in: 8 6 9 4 7 2 5 1 3','postorder ka last = root (1)','inorder me 1 ke left {8 6 9 4 7 2 5}, right {3}','left part ka root = 2, phir 4, phir 6','height = longest root→leaf path (edges)'],steps:[
  S(0,[L('lp',82,30,'post',{an:'end'}),...r('p',14,POST),L('li',82,78,'in',{an:'end'}),...r('i',62,IN)]),
  S(1,[P('p1',{t:'hi'}),P('i1',{t:'hi'}),nd(1)]),
  S(2,[[8,6,9,4,7,2,5].map(v=>P('i'+v,{t:'ok'})),P('i3',{t:'fr'}),nd(3),ed(3)]),
  S(3,[P('p2',{t:'hi'}),P('i2',{t:'hi'}),nd(2),ed(2),nd(5),ed(5)]),
  S(3,[P('p4',{t:'hi'}),P('i4',{t:'hi'}),nd(4),ed(4),nd(7),ed(7)]),
  S(3,[P('p6',{t:'hi'}),P('i6',{t:'hi'}),nd(6),ed(6),nd(8),ed(8),nd(9),ed(9)]),
  S(4,[[1,2,4,6,8].map(v=>P('t'+v,{t:'ok'})),[2,4,6,8].map(v=>P('e'+v,{c:'y'})),L('h',440,250,'height = 4',{fs:20,t:'b'})],'4')]})}

/* 7 */{const m={1:1,2:2,3:3,4:4,5:5,6:6,7:7};
 DTR.push({title:'GATE 2021: first 3 of BFS vs DFS',H:300,code:['BFS (level order): root, phir uske dono bachche','DFS: root, left child, uska left child','A − B = ?'],steps:[
  S(0,tree('n',m,{y0:20,dy:74})),
  S(0,[1,2,3].map(i=>P('n'+i,{t:'hi'})),'A = {1, 2, 3}'),
  S(1,[[1,2].map(i=>P('n'+i,{t:'ok'})),P('n3',{t:'hi'}),P('n4',{t:'ok'}),P('ne2',{c:'ok'}),P('ne4',{c:'ok'})],'B = {1, 2, 4}'),
  S(2,[P('n3',{t:'hi',m:'ok'}),L('r',260,270,'A − B = {3}  →  |A − B| = 1',{fs:18,t:'b'})],'1')]})}

/* ===== Tree properties ===== */
/* 8 */{const m={1:'',2:'',3:'',4:'',5:'',7:'',10:'',11:'',14:''};const n2=[1,2,5],n1=[3,7],n0=[4,10,11,14];
 DTR.push({title:'n₀ = n₂ + 1 (leaves = two-child nodes + 1)',H:320,code:['n₀ = leaves, n₁ = one child, n₂ = two children','edges = n − 1 = n₁ + 2·n₂','n₀ + n₁ + n₂ − 1 = n₁ + 2n₂  →  n₀ = n₂ + 1'],steps:[
  S(0,tree('n',m,{y0:18,dy:62})),
  S(0,[n2.map(i=>P('n'+i,{t:'hi',v:'2'})),L('c2',20,290,'n₂ = 3',{an:'start',fs:16,t:'b'})]),
  S(0,[n1.map(i=>P('n'+i,{t:'fr',v:'1'})),L('c1',150,290,'n₁ = 2',{an:'start',fs:16})]),
  S(0,[n0.map(i=>P('n'+i,{t:'ok',v:'0'})),L('c0',280,290,'n₀ = 4 = 3 + 1',{an:'start',fs:16,t:'ok'})]),
  S(1,[tn('n15',15,'0',{y0:18,dy:62,t:'ok'}),te('ne15','n7','n15',{c:'y'}),P('n7',{t:'hi',v:'2'}),P('c2',{s:'n₂ = 4'}),P('c1',{s:'n₁ = 1'}),P('c0',{s:'n₀ = 5 = 4 + 1'})],'n₁ badla, rule wahi'),
  S(2,[],'n₀ = n₂ + 1')]})}

/* 9 */{const m={};for(let i=1;i<=15;i++)m[i]='';
 DTR.push({title:'Height h: max nodes 2^(h+1) − 1',H:320,code:['level i pe max 2^i nodes','h = 3: 1 + 2 + 4 + 8 = 15 = 2^4 − 1','n nodes: min height ⌊log₂ n⌋, max n − 1 (skewed)','GATE 2017: 15 nodes → min 3, max 14'],steps:[
  S(0,[tn('n1',1,'',{y0:18,dy:62}),L('l0',500,40,'1',{an:'end',t:'b'})]),
  S(0,[[2,3].map(i=>[tn('n'+i,i,'',{y0:18,dy:62}),te('ne'+i,'n'+(i>>1),'n'+i)]),L('l1',500,102,'2',{an:'end',t:'b'})]),
  S(0,[[4,5,6,7].map(i=>[tn('n'+i,i,'',{y0:18,dy:62}),te('ne'+i,'n'+(i>>1),'n'+i)]),L('l2',500,164,'4',{an:'end',t:'b'})]),
  S(1,[[8,9,10,11,12,13,14,15].map(i=>[tn('n'+i,i,'',{y0:18,dy:62}),te('ne'+i,'n'+(i>>1),'n'+i)]),L('l3',260,290,'h = 3 → 1 + 2 + 4 + 8 = 15 nodes',{fs:16,t:'b'})],'15'),
  S([2,3],[[8,9,10,11,12,13,14,15].map(i=>P('n'+i,{t:'ok'})),P('l3',{s:'15 nodes: min h = 3 (ye tree), max h = 14 (chain)'})],'3 and 14')]})}

/* 10 */{const m={};for(let i=1;i<=15;i++)m[i]='';const lab=(i,s)=>L('d'+i,tx(i),264,s,{fs:15,t:'b'});
 DTR.push({title:'GATE 2019: expected distance between two leaves',H:320,code:['8 leaves, a ko fix karo (symmetry)','b = a: 0 · sibling: 2 · cousins (2): 4 · doosra half (4): 6','E = (0 + 2 + 4·2 + 6·4) / 8 = 34 / 8'],steps:[
  S(0,[...tree('n',m,{y0:18,dy:62}),P('n8',{t:'hi',v:'a'})]),
  S(1,[lab(8,'0'),P('n9',{t:'ok'}),lab(9,'2'),P('ne9',{c:'y'}),P('ne8',{c:'y'})]),
  S(1,[P('n10',{t:'ok'}),P('n11',{t:'ok'}),lab(10,'4'),lab(11,'4'),P('ne4',{c:'y'}),P('ne5',{c:'y'})]),
  S(1,[[12,13,14,15].map(i=>[P('n'+i,{t:'ok'}),lab(i,'6')]),P('ne2',{c:'y'}),P('ne3',{c:'y'})]),
  S(2,L('r',260,300,'E = 34 / 8 = 4.25',{fs:18,t:'b'}),'4.25')]})}

/* ===== BST ===== */
const BT={1:50,2:30,3:70,4:20,5:40,6:60,7:80};const bo={y0:30,dy:76};
/* 11 */DTR.push({title:'BST search: key 60',H:280,code:['t = root;','while (t && t->key != k)','  t = (k < t->key) ? t->left : t->right;','O(h): balanced log n, skewed n'],steps:[
 S(0,tree('n',BT,bo)),
 S(2,[P('n1',{t:'hi'}),L('c',510,20,'60 > 50 → right',{an:'end'})]),
 S(2,[P('n1',{t:'ok'}),P('ne3',{c:'y'}),P('n3',{t:'hi'}),P('c',{s:'60 < 70 → left'})]),
 S(1,[P('n3',{t:'ok'}),P('ne6',{c:'y'}),P('n6',{t:'ok',m:'ok'}),P('c',{s:'found, 3 comparisons'})],'found')]});

/* 12 */{const seq=[[71,1],[65,2],[84,3],[69,5],[67,10],[83,6]];
 DTR.push({title:'GATE 2015: insert 71, 65, 84, 69, 67, 83',H:300,code:['har insert: root se neeche, chhota → left, bada → right','jahan NULL mile wahi naya leaf','lowest level pe kaun?'],steps:[
  ...seq.map(([v,i],j)=>S(j?0:1,[tn('n'+v,i,v,{y0:20,dy:70,t:'hi'}),i>1?te('e'+v,'n'+seq.find(s=>s[1]===(i>>1))[0],'n'+v,{c:'y'}):null,j?P('n'+seq[j-1][0],{t:''}):null,j>1?P('e'+seq[j-1][0],{c:'mu'}):null],seq.slice(0,j+1).map(s=>s[0]).join(' '))),
  S(2,[P('n83',{t:''}),P('e83',{c:'mu'}),P('n67',{t:'ok',m:'ok'}),L('lv',20,250,'level 3',{an:'start',t:'b'})],'67')]})}

/* 13 */DTR.push({title:'Delete case 1: leaf (80)',H:280,code:['leaf hai → parent ka pointer NULL karo','free(node)'],steps:[
 S(0,tree('n',BT,bo)),S(0,P('n7',{t:'bad'})),S(1,[X('n7','ne7')],'level order: 50 30 70 20 40 60')]});

/* 14 */{const m={1:50,2:30,3:70,4:20,6:60,7:80};
 DTR.push({title:'Delete case 2: one child (30)',H:280,code:['30 ka sirf ek child (20)','parent (50) ko seedha child se jodo','free(30)'],steps:[
  S(0,tree('n',m,bo)),S(0,P('n2',{t:'bad'})),
  S(1,[X('n2','ne2'),P('n4',{x:tx(2)-22,y:30+76,t:'ok'}),te('ne4','n1','n4',{c:'y'})],'level order: 50 20 70 60 80')]})}

/* 15 */DTR.push({title:'Delete case 3: two children (50) → inorder successor',H:300,code:['50 ke do children','successor = right subtree ka min: right ek baar, phir left-left','successor ki value root pe copy','ab successor (leaf / one child) ko delete'],steps:[
 S(0,tree('n',BT,bo)),
 S(0,P('n1',{t:'bad'})),
 S(1,[P('n3',{t:'hi'}),P('ne3',{c:'y'})]),
 S(1,[P('n3',{t:''}),P('n6',{t:'hi'}),P('ne6',{c:'y'}),L('s',tx(6),286,'min of right = 60',{t:'b'})]),
 S(2,[P('n1',{v:60,t:'ok'}),P('n6',{t:'gh'})]),
 S(3,[X('n6','ne6','s'),P('ne3',{c:'mu'})],'preorder: 60 30 20 40 70 80')]});

/* 16 */{const PRE=[12,8,6,2,7,9,10,16,15,19,17,20],ix={12:1,8:2,16:3,6:4,9:5,15:6,19:7,2:8,7:9,10:11,17:14,20:15};
 const o={y0:62,dy:56,w:40,h:32};const par=v=>+Object.keys(ix).find(k=>ix[k]===ix[v]>>1);
 const nd=(v,t)=>[tn('t'+v,ix[v],v,Object.assign({t:t||''},o)),v!==12?te('e'+v,'t'+par(v),'t'+v):null];
 const POST=[2,7,6,10,9,8,15,17,20,19,16,12];
 DTR.push({title:'GATE 2017: BST preorder → postorder',H:290,code:['pre: 12 8 6 2 7 9 10 16 15 19 17 20','root 12 · chhote (8..10) left · bade (16..20) right','har half me pehla element uska root','post = left, right, root'],steps:[
  S(0,PRE.map((v,i)=>B('p'+v,24+i*40,12,v,{w:36,h:30}))),
  S(1,[P('p12',{t:'hi'}),...nd(12,'hi'),[8,6,2,7,9,10].map(v=>P('p'+v,{t:'ok'})),[16,15,19,17,20].map(v=>P('p'+v,{t:'fr'}))]),
  S(2,[P('t12',{t:''}),...nd(8,'ok'),...nd(6,'ok'),...nd(2,'ok'),...nd(7,'ok'),...nd(9,'ok'),...nd(10,'ok')]),
  S(2,[...nd(16,'hi'),...nd(15,'hi'),...nd(19,'hi'),...nd(17,'hi'),...nd(20,'hi')]),
  S(3,PRE.map(v=>P('t'+v,{t:''})),''),
  ...[[2,7,6],[10,9,8],[15,17,20,19,16],[12]].map((g,j)=>S(3,g.map(v=>P('t'+v,{t:'ok'})),POST.slice(0,[3,6,11,12][j]).join(' ')))]})}

/* 17 */{const ch7=[1,7,2,6,3,5,4];const pos=j=>({x:150+(j%2)*120,y:14+j*40});
 DTR.push({title:'GATE 2016: height 6 with 1..7 → 64 orders',H:320,code:['height 6 = chain (har level pe ek node)','har step pe bache hue numbers ka min ya max hi aa sakta hai','pehle 6 steps: 2 choice each, last fixed','2^6 = 64'],steps:[
  S(0,L('rem',470,40,'left: 1 2 3 4 5 6 7',{an:'end'})),
  ...ch7.map((v,j)=>{const rest=[1,2,3,4,5,6,7].filter(x=>!ch7.slice(0,j+1).includes(x));return S(j<6?1:2,[B('c'+v,pos(j).x,pos(j).y,v,{w:44,h:32,t:'hi'}),j?A('ce'+v,'c'+ch7[j-1],'c'+v,{c:'mu'}):null,j?P('c'+ch7[j-1],{t:''}):null,P('rem',{s:rest.length?'left: '+rest.join(' '):'done'}),L('x'+j,470,90+j*28,j<6?'× 2 (min/max)':'× 1',{an:'end',t:j<6?'':'b'})],ch7.slice(0,j+1).join(' '))}),
  S(3,L('tot',470,300,'2^6 = 64',{an:'end',fs:20,t:'b'}),'64')]})}

/* ===== Binary heap ===== */
/* 18 */{const H0=[16,14,10,8,7,9,3,2,4,1];
 DTR.push({title:'Heap = array: parent i/2, children 2i, 2i+1',H:320,code:['index 1 se: left = 2i, right = 2i + 1, parent = ⌊i/2⌋','i = 2 (14): children 4 (8), 5 (7), parent 1','n = 10: leaves ⌊10/2⌋ + 1 = 6 … 10'],steps:[
  S(0,heap(H0)),
  S(1,heap(H0,{hl:{2:'hi',4:'ok',5:'ok',1:'fr',e4:'ok',e5:'ok'}})),
  S(2,heap(H0,{hl:{6:'ok',7:'ok',8:'ok',9:'ok',10:'ok'}}),'leaves = 5 = ⌈n/2⌉')]})}

/* 19 */{const st=[S(0,heap([10,8,5,3,2]),'10 8 5 3 2')];
 st.push(S(0,heap([10,8,5,3,2,1],{hl:{6:'hi'}})));
 st.push(S(1,heap([10,8,5,3,2,1],{hl:{6:'ok',3:'fr'}}),'1 < 5, no swap'));
 st.push(S(0,heap([10,8,5,3,2,1,7],{hl:{7:'hi',3:'fr'}})));
 st.push(S(1,heap([10,8,7,3,2,1,5],{hl:{3:'hi',7:'ok'}}),'7 > 5 → swap'));
 st.push(S(1,heap([10,8,7,3,2,1,5],{hl:{3:'ok',1:'fr'}}),'10 8 7 3 2 1 5'));
 DTR.push({title:'GATE 2014: insert 1, then 7 (sift-up)',H:320,code:['a[++n] = x;          // last position','while (i > 1 && a[i/2] < a[i])','  swap(a[i], a[i/2]), i = i/2;'],steps:st})}

/* 20 */{const st=[S(0,heap([25,14,16,13,10,8,12]),'25 14 16 13 10 8 12')];
 st.push(S(0,heap([25,14,16,13,10,8,12],{hl:{1:'bad',7:'hi'}})));
 st.push(S(1,[X('v25','a7','e7'),...heap([12,14,16,13,10,8],{hl:{1:'hi'}})]));
 st.push(S(2,heap([16,14,12,13,10,8],{hl:{1:'ok',3:'hi'}}),'16 14 12 13 10 8'));
 st.push(S(0,heap([16,14,12,13,10,8],{hl:{1:'bad',6:'hi'}})));
 st.push(S(1,[X('v16','a6','e6'),...heap([8,14,12,13,10],{hl:{1:'hi'}})]));
 st.push(S(2,heap([14,8,12,13,10],{hl:{1:'ok',2:'hi'}})));
 st.push(S(2,heap([14,13,12,8,10],{hl:{2:'ok',4:'hi'}}),'14 13 12 8 10'));
 DTR.push({title:'GATE 2009: delete-max twice (sift-down)',H:320,code:['max = a[1]; a[1] = a[n--];   // last → root','sift-down: bade child se swap','jab tak child bada ho'],steps:st})}

/* 21 */{let a=[4,1,3,2,16,9,10,14,8,7];const st=[S(0,heap(a),a.join(' '))];
 const sw=(i,j)=>{const t=a[i-1];a[i-1]=a[j-1];a[j-1]=t};
 for(let i=5;i>=1;i--){st.push(S(1,heap(a,{hl:{[i]:'hi'}}),'i = '+i));let k=i;
  while(true){let l=2*k,r=l+1,b=k;if(l<=10&&a[l-1]>a[b-1])b=l;if(r<=10&&a[r-1]>a[b-1])b=r;if(b===k)break;sw(k,b);st.push(S(2,heap(a,{hl:{[b]:'hi',[k]:'ok'}}),'i = '+i+': swap'));k=b}}
 st.push(S(3,heap(a,{hl:{1:'ok',2:'ok',3:'ok',4:'ok',5:'ok',6:'ok',7:'ok',8:'ok',9:'ok',10:'ok'}}),a.join(' ')));
 DTR.push({title:'Build-heap bottom-up: O(n)',H:320,code:['for (i = n/2; i >= 1; i--)','  siftDown(i);','  // bade child se swap jab tak heap na bane','total O(n): neeche ke zyada nodes ki height kam'],steps:st})}

/* 22 */{const A0=[23,17,10,6,13,14,1,5,7,12],B0=[23,17,14,7,13,10,1,5,6,12];
 const sc=(p,arr,hl)=>arr.map((v,j)=>[tn(p+(j+1),j+1,v,{y0:20,dy:60,w:42,h:34,t:(hl||{})[j+1]||''}),j?te(p+'e'+(j+1),p+((j+1)>>1),p+(j+1)):null]);
 DTR.push({title:'GATE 2023: kaunsa array max-heap hai?',H:290,code:['har i: A[i] ≥ A[2i] aur A[i] ≥ A[2i+1]','A: 23 17 10 6 13 14 1 5 7 12','B: 23 17 14 7 13 10 1 5 6 12'],steps:[
  S(1,sc('a',A0)),
  S(0,[P('a3',{t:'bad'}),P('a6',{t:'bad',sh:1}),P('ae6',{c:'bad'})],'A ✗: 10 < 14'),
  S(2,[X(...A0.map((_,j)=>'a'+(j+1)),...A0.map((_,j)=>'ae'+(j+1))),...sc('b',B0)]),
  S(0,B0.map((_,j)=>P('b'+(j+1),{t:'ok'})),'B ✓ (C: 13 < 15 ✗, D: 1 < 12 ✗)')]})}

/* 23 */{const M=[1,3,2,7,4,9,5,10,8,6];
 DTR.push({title:'Min-heap ka max sirf leaves me (GATE 2024, 2020)',H:350,code:['internal node ka child usse bada → wo max nahi','leaves: ⌊n/2⌋ + 1 … n  (⌈n/2⌉ positions)','n = 105 → 53 … 105 → 53 values','n = 1023 → 512 leaves → 511 comparisons'],steps:[
  S(0,heap(M),'n = 10'),
  S(0,heap(M,{hl:{1:'gh',2:'gh',3:'gh',4:'gh',5:'gh'}})),
  S(1,heap(M,{hl:{6:'ok',7:'ok',8:'ok',9:'ok',10:'ok'}}),'max = 10 at index 8'),
  S(2,L('f1',260,340,'105 elements: indices 53 … 105 → 53',{fs:16,t:'b'}),'53'),
  S(3,P('f1',{s:'1023 elements: 512 leaves → 511 comparisons'}),'511')]})}

/* 24 */{const m={1:1,2:2,3:3,4:5,5:6,6:4,7:7};
 DTR.push({title:'GATE 2018: kitne min-heaps from 1..7 → 80',H:320,code:['1 hamesha root','baaki 6 me se 3 left subtree ko: C(6,3) = 20','har 3-node subtree: chhota root, 2 bachche swap → 2','20 × 2 × 2 = 80'],steps:[
  S(0,[...tree('n',m,{y0:24,dy:76}),P('n1',{t:'ok'})]),
  S(1,[[2,4,5].map(i=>P('n'+i,{t:'hi'})),[3,6,7].map(i=>P('n'+i,{t:'fr'})),L('c',260,290,'{2, 5, 6} left, {3, 4, 7} right: C(6, 3) = 20',{fs:15,t:'b'})]),
  S(2,[P('n4',{v:6}),P('n5',{v:5}),P('n6',{v:7}),P('n7',{v:4}),P('c',{s:'left 2 → (5, 6) ya (6, 5): × 2, right bhi × 2'})]),
  S(3,P('c',{s:'20 × 2 × 2 = 80'}),'80')]})}

/* 25 */{const R=[0,2,6,14,30,62,126,254,510];
 DTR.push({title:'GATE 2022: complete BST, 0-based, 3rd largest index',H:300,code:['0-based: left 2i+1, right 2i+2, n = 1000 (0..999)','largest: right-right-right … jab tak right exist','510: children 1021, 1022 > 999 → leaf → max','2nd = parent 254 · 3rd = max of 254 ka left subtree','254 ka left = 509 (children 1019, 1020 nahi) → 509'],steps:[
  S(0,[L('t',20,22,'right path indices (0-based)',{an:'start'}),...R.map((v,i)=>B('r'+v,12+i*56,46,v,{w:50,h:32,t:''}))]),
  S(1,R.map(v=>P('r'+v,{t:'hi'}))),
  S(2,[P('r510',{t:'ok',n:'1st'}),B('x1',356,150,'1021 ✗',{w:70,h:30,t:'gh'}),B('x2',440,150,'1022 ✗',{w:70,h:30,t:'gh'}),A('xa','r510','x2',{c:'mu',ds:1})]),
  S(3,[P('r254',{t:'ok',n:'2nd'}),B('n509',200,170,509,{w:58,h:34,t:'hi',n:'3rd?'}),A('ea','r254','n509',{c:'y'})]),
  S(4,[P('n509',{t:'ok',m:'ok',n:'3rd'}),B('x3',120,250,'1019 ✗',{w:70,h:30,t:'gh'}),B('x4',210,250,'1020 ✗',{w:70,h:30,t:'gh'}),L('l3',380,270,'3rd largest at 509',{fs:17,t:'b'})],'509')]})}

BVD.add("pds-tree",[["Traversals", 0, 7], ["Tree properties", 7, 10], ["BST", 10, 17], ["Binary heap", 17, 25]],DTR);
})(BVD.h);
