/* demos for pds-lin */
(function({S,B,A,L,G,K,P,X,row,TT,VALID,tf}){
/* Day 2 · Arrays, linked lists, stacks, queues demos */
const DLN=[];
const nd=(k,x,y,v,o)=>B(k,x,y,v,Object.assign({w:50},o||{}));
const nul=(k,x,y)=>B(k,x,y,'NULL',{t:'gh',w:56});
const ch=(k,x,y,s,o)=>B(k,x,y,s,Object.assign({t:'chip',w:58,h:30},o||{}));
const nx=(k,f,t,o)=>A(k,f,t,Object.assign({hz:1},o||{}));

/* ===== Array address ===== */
/* 1 */DLN.push({title:'Row-major vs column-major',H:300,code:['int A[2][3] = {{a,b,c},{d,e,f}};','Row-major (C): row 0, then row 1','Column-major: column 0, then 1, then 2'],steps:[
 S(0,[L('t1',30,48,'A[2][3]',{an:'start'}),...['a','b','c','d','e','f'].map((v,i)=>B('m'+i,150+(i%3)*64,34+(i/3|0)*48,v,{n:i<3?`[${i}]`:'',w:56,h:40})),L('r0',140,59,'row 0',{an:'end'}),L('r1',140,107,'row 1',{an:'end'})]),
 S(1,[...['a','b','c','d','e','f'].map((v,i)=>B('r'+i,40+i*76,190,v,{a:String(1000+i*4),t:i<3?'hi':'ok',w:56})),K('kr0',40,248,172,'row 0',{up:1,t:'y'}),K('kr1',268,476,172,'row 1',{up:1})],'a b c d e f'),
 S(2,[...['a','d','b','e','c','f'].map((v,i)=>P('r'+i,{v,t:i<2?'hi':i<4?'ok':''})),P('kr0',{x1:40,x2:172,s:'col 0'}),P('kr1',{x1:192,x2:324,s:'col 1'}),K('kr2',344,476,172,'col 2',{up:1})],'a d b e c f')]});

/* 2 */{const bar=(i,t)=>B('b'+i,110,14+i*40,'15 elements',{n:'row '+(i+1),ns:'l',w:300,h:32,t:t||''});
DLN.push({title:'&A[5][7] = ?  (lower bound 1)',H:340,code:['A[1..10][1..15], base 100, w = 2','Row-major: rows before row 5 = 5 − 1 = 4','4 × 15 = 60 elements','In row 5: 7 − 1 = 6 elements before it','100 + (60 + 6) × 2 = 232','Column-major: (7−1)×10 + (5−1) = 64 → 100 + 128 = 228'],steps:[
 S(0,[0,1,2,3].map(i=>bar(i))),
 S(1,[0,1,2,3].map(i=>P('b'+i,{t:'hi'})),'4 rows'),
 S(2,L('c60',470,90,'60',{fs:22,t:'y'}),'60'),
 S(3,[...[0,1,2,3,4,5,6].map(i=>B('c'+i,110+i*42,190,i<6?'':'★',{w:36,h:32,n:i===6?'A[5][7]':'',t:i<6?'ok':'hi'})),L('r5',100,211,'row 5',{an:'end'}),K('k6',110,356,246,'6 before',{t:'y',up:1})],'66'),
 S(4,P('c6',{t:'ok',m:'ok'}),'232'),
 S(5,[[0,1,2,3].map(i=>P('b'+i,{t:''})),L('cm',260,316,'column-major: 64 × 2 + 100 = 228',{fs:15})],'228')]})}

/* 3 */{const stored=(i,j)=>j<=i;let n=0;const idx={};for(let i=0;i<4;i++)for(let j=0;j<=i;j++)idx[i+''+j]=n++;
DLN.push({title:'Lower triangular: index = i(i+1)/2 + j',H:290,code:['n × n, store only j ≤ i, row-major, 0-based','rows 0..i−1 hold 1 + 2 + … + i = i(i+1)/2','A[3][2]: 3·4/2 + 2 = 8','total stored = n(n+1)/2 = 10'],steps:[
 S(0,[...[0,1,2,3].flatMap(i=>[0,1,2,3].map(j=>B('g'+i+j,140+j*64,16+i*56,stored(i,j)?'':'0',{w:56,h:44,t:stored(i,j)?'':'gh'})))]),
 S(1,[0,1,2].flatMap(i=>[0,1,2].filter(j=>j<=i).map(j=>P('g'+i+j,{v:idx[i+''+j],t:'hi'}))),'6 before row 3'),
 S(2,[P('g30',{v:6,t:'ok'}),P('g31',{v:7,t:'ok'}),P('g32',{v:8,t:'ok',m:'ok'})],'8'),
 S(3,[P('g33',{v:9,t:''}),P('g32',{m:null})],'10')]})}

/* ===== Linked lists ===== */
/* 4 */DLN.push({title:'Insert at head: O(1)',H:240,code:['Node *t = malloc(...); t->data = 5;','t->next = head;','head = t;'],steps:[
 S(0,[ch('hd',150,20,'head'),nd('n1',150,110,10),nd('n2',270,110,20),nd('n3',390,110,30),nx('e1','n1','n2'),nx('e2','n2','n3'),A('h','hd','n1',{v:1})]),
 S(0,nd('t',40,190,5,{t:'hi',n:'t',ns:'l'})),
 S(1,A('te','t','n1',{c:'y'})),
 S(2,[P('h',{t:'t',c:'y',pl:1}),P('t',{t:'ok'})],'5 → 10 → 20 → 30')]});

/* 5 */DLN.push({title:'Delete the node after p',H:240,code:['Node *q = p->next;','p->next = q->next;','free(q);'],steps:[
 S(0,[nd('n1',30,100,10),nd('n2',150,100,20,{n:'p',t:'hi'}),nd('n3',270,100,30),nd('n4',390,100,40),nx('e1','n1','n2'),nx('e2','n2','n3'),nx('e3','n3','n4')]),
 S(0,[P('n3',{n:'q',t:'bad'})]),
 S(1,[A('e2','n2','n4',{arcd:46,c:'y'})]),
 S(2,[X('n3','e3'),P('n2',{t:''})],'10 → 20 → 40')]});

/* 6 */{const X0={NL:20,n1:120,n2:230,n3:340,NR:450};
const pc=(k,at,y)=>[ch(k,X0[at]-1,y,k==='h'?'curr':k),A('a'+k,k,at,{v:1,c:k==='prev'?'mu':k==='h'?'y':''})];
DLN.push({title:'Reverse: prev, curr, next',H:320,code:['Node *prev = NULL, *nx;','while (curr) {','  nx = curr->next;','  curr->next = prev;','  prev = curr; curr = nx;','}','return prev;   // new head'],steps:[
 S(0,[nul('NL',X0.NL,90),nd('n1',X0.n1+3,90,1),nd('n2',X0.n2+3,90,2),nd('n3',X0.n3+3,90,3),nul('NR',X0.NR,90),nx('e1','n1','n2'),nx('e2','n2','n3'),nx('e3','n3','NR'),...pc('prev','NL',190),...pc('h','n1',190)]),
 ...[['n1','n2','NL','e1'],['n2','n3','n1','e2'],['n3','NR','n2','e3']].flatMap(([c,nn,pv,e])=>[
  S(2,pc('nx',nn,250)),
  S(3,A(e,c,pv,{hz:1,c:'y'})),
  S(4,[...pc('prev',c,190),...pc('h',nn,190),X('nx','anx')])]),
 S(6,[P('n3',{t:'ok'}),P('n2',{t:'ok'}),P('n1',{t:'ok'})],'3 → 2 → 1')]})}

/* 7 */DLN.push({title:'Doubly list: insert X after A',H:290,code:['X->next = A->next;   // B','X->prev = A;','A->next->prev = X;   // B->prev','A->next = X;'],steps:[
 S(0,[nd('A',60,90,'A'),nd('B',400,90,'B'),A('ab','A','B',{arc:40}),A('ba','B','A',{arcd:40,c:'mu'}),nd('X',230,210,'X',{t:'hi'})]),
 S(0,P('X',{y:90})),
 S(0,P('X',{y:90})),
 S(0,[A('xb','X','B',{arc:24,c:'y'})]),
 S(1,[P('xb',{c:''}),A('xa','X','A',{arcd:24,c:'y'})]),
 S(2,[P('xa',{c:'mu'}),P('ba',{t:'X',arcd:24,c:'y'})]),
 S(3,[P('ba',{c:'mu'}),P('ab',{t:'X',arc:24,c:'y'}),P('X',{t:'ok'})],'A ⇄ X ⇄ B')]});

/* 8 */DLN.push({title:'Queue on circular list: keep only rear (GATE 2004)',H:300,code:['front = rear->next','enqueue(x): t->next = rear->next;','           rear->next = t; rear = t;','dequeue(): rear->next = rear->next->next;'],steps:[
 S(0,[nd('n1',60,110,1),nd('n2',180,110,2),nd('n3',300,110,3),nx('e1','n1','n2'),nx('e2','n2','n3'),A('e3','n3','n1',{arcd:56}),ch('r',299,24,'rear'),A('ar','r','n3',{v:1,c:'y'}),L('fl',85,96,'front',{t:'y'})]),
 S(1,[nd('n4',420,110,4,{t:'hi'}),A('e4','n4','n1',{arcd:72,c:'y'})]),
 S(2,[X('e3'),nx('e34','n3','n4',{c:'y'})]),
 S(2,[P('r',{x:419}),P('n4',{t:''}),P('e34',{c:''}),P('e4',{c:''})],'O(1)'),
 S(3,[X('e4','n1','e1'),A('e4b','n4','n2',{arcd:60,c:'y'}),P('fl',{x:205})],'dequeued 1 · O(1)')]});

/* 9 */{const xs=i=>14+i*76;
const ptr=(k,i,y)=>[ch(k,xs(i)-4,y,k),A('a'+k,k,'n'+i,{v:1,c:k==='s'?'y':'mu'})];
DLN.push({title:'Middle node: slow 1 step, fast 2 steps',H:270,code:['Node *s = h, *f = h;','while (f && f->next) {','  s = s->next; f = f->next->next;','}','return s->value;'],steps:[
 S(0,[...[1,2,3,4,5,6].map((v,i)=>nd('n'+i,xs(i),100,v)),...[0,1,2,3,4].map(i=>nx('e'+i,'n'+i,'n'+(i+1))),...ptr('s',0,190),...ptr('f',0,20)]),
 S(2,[...ptr('s',1,190),...ptr('f',2,20)]),
 S(2,[...ptr('s',2,190),...ptr('f',4,20)]),
 S(2,[...ptr('s',3,190),nul('NL',458,100),P('f',{x:458}),P('af',{t:'NL'}),nx('e5','n5','NL')]),
 S(4,P('n3',{t:'ok',m:'ok'}),'4')]})}

/* 10 */{const xs=i=>14+i*72,vals=[1,2,3,4,5,6,7];
DLN.push({title:'PYQ 2008: rearrange()',H:260,code:['p = list; q = list->next;','while (q) {','  swap(p->value, q->value);','  p = q->next;','  q = p ? p->next : 0;','}'],steps:[
 S(0,[...vals.map((v,i)=>nd('n'+i,xs(i),110,v)),...[0,1,2,3,4,5].map(i=>nx('e'+i,'n'+i,'n'+(i+1))),ch('p',xs(0)-4,30,'p'),A('ap','p','n0',{v:1,c:'y'}),ch('q',xs(1)-4,190,'q'),A('aq','q','n1',{v:1,c:'mu'})]),
 ...[0,2,4].flatMap(i=>[
  S(2,[P('n'+i,{v:vals[i+1],t:'hi'}),P('n'+(i+1),{v:vals[i],t:'hi'})]),
  S(4,[P('n'+i,{t:''}),P('n'+(i+1),{t:''}),P('p',{x:xs(i+2)-4}),P('ap',{t:'n'+(i+2)}),...(i<4?[P('q',{x:xs(i+3)-4}),P('aq',{t:'n'+(i+3)})]:[X('q','aq')])])]),
 S(5,P('n6',{t:'ok'}),'2 1 4 3 6 5 7')]})}

/* 11 */{const xs=i=>30+i*96;
DLN.push({title:'PYQ 2010: move_to_front()',H:270,code:['q = NULL; p = head;','while (p->next != NULL) { q = p; p = p->next; }','q->next = NULL;','p->next = head;','head = p;'],steps:[
 S(0,[ch('hd',26,20,'head'),...[1,2,3,4,5].map((v,i)=>nd('n'+i,xs(i),110,v)),...[0,1,2,3].map(i=>nx('e'+i,'n'+i,'n'+(i+1))),A('ah','hd','n0',{v:1})]),
 S(1,[ch('q',xs(3)-4,200,'q'),A('aq','q','n3',{v:1,c:'mu'}),ch('p',xs(4)-4,200,'p'),A('ap','p','n4',{v:1,c:'y'})]),
 S(2,[X('e3'),P('n3',{t:'hi'})]),
 S(3,A('e4','n4','n0',{arc:40,c:'y'})),
 S(4,[P('ah',{t:'n4',c:'y',pl:1}),P('hd',{x:xs(4)-4}),P('n4',{t:'ok'}),P('n3',{t:''})],'5 1 2 3 4')]})}

/* ===== Stack ===== */
/* 12 */{const sb=(k,i,v,t)=>B(k,200,230-i*46,v,{w:90,h:40,t:t||''});
DLN.push({title:'Stack: push / pop (GATE 2021 part 1)',H:300,code:['push(54); push(52);','pop();','push(55); push(62);','s = pop();'],steps:[
 S(0,[G('stk',180,20,130,262,'stack',{lt:1}),sb('s0',0,54),sb('s1',1,52,'hi'),L('tp',330,184,'top = 1',{an:'start',t:'y'})]),
 S(1,[X('s1'),P('tp',{y:230,s:'top = 0'})],'52'),
 S(2,[sb('s1',1,55),sb('s2',2,62,'hi'),P('tp',{y:138,s:'top = 2'})]),
 S(3,[X('s2'),P('tp',{y:184,s:'top = 1'}),L('sv',420,60,'s = 62',{fs:20,t:'y'})],'62')]})}

/* 13 */{const toks=['a','+','b','×','c','−','d','^','e','^','f'];const sx=i=>30+i*44;
const st=(k,i,v,t)=>B(k,30,240-i*42,v,{w:60,h:36,t:t||''});
const out=s=>L('out',200,262,s,{an:'start',fs:18});
DLN.push({title:'Infix → postfix: a + b × c − d ^ e ^ f',H:300,code:['operand → output','operator: pop while top has higher precedence,','  or equal precedence and left-associative','^ is right-associative: equal ^ is NOT popped','end: pop everything'],steps:[
 S(0,[...toks.map((t,i)=>B('t'+i,sx(i),20,t,{w:38,h:34,t:'chip'})),G('sg',20,90,80,200,'stack',{lt:1}),L('ol',200,240,'output',{an:'start',t:'mu'}),out('')]),
 S(0,[P('t0',{t:'hi'}),out('a')]),
 S(1,[P('t0',{t:'chip'}),P('t1',{t:'hi'}),st('s0',0,'+')]),
 S(0,[P('t1',{t:'chip'}),P('t2',{t:'hi'}),out('a b')]),
 S(1,[P('t2',{t:'chip'}),P('t3',{t:'hi'}),st('s1',1,'×')]),
 S(0,[P('t3',{t:'chip'}),P('t4',{t:'hi'}),out('a b c')]),
 S(1,[P('t4',{t:'chip'}),P('t5',{t:'hi'}),P('s1',{t:'bad'}),P('s0',{t:'bad'})]),
 S(2,[X('s1'),P('s0',{v:'−',t:''}),out('a b c × +')]),
 S(0,[P('t5',{t:'chip'}),P('t6',{t:'hi'}),out('a b c × + d')]),
 S(1,[P('t6',{t:'chip'}),P('t7',{t:'hi'}),st('s1',1,'^')]),
 S(0,[P('t7',{t:'chip'}),P('t8',{t:'hi'}),out('a b c × + d e')]),
 S(3,[P('t8',{t:'chip'}),P('t9',{t:'hi'}),st('s2',2,'^','hi')]),
 S(0,[P('t9',{t:'chip'}),P('t10',{t:'hi'}),P('s2',{t:''}),out('a b c × + d e f')]),
 S(4,[P('t10',{t:'chip'}),X('s0','s1','s2'),out('a b c × + d e f ^ ^ −')],'abc×+def^^−')]})}

/* 14 */{const toks=['10','5','+','60','6','/','*','8','−'];const sx=i=>20+i*54;
const st=(k,i,v,t)=>B(k,200,236-i*44,v,{w:80,h:38,t:t||''});
const tk=(i,on)=>P('t'+i,{t:on?'hi':'chip'});
DLN.push({title:'Postfix evaluation (GATE 2015)',H:300,code:['operand → push','operator → b = pop(), a = pop(), push(a op b)','answer = the last value on the stack'],steps:[
 S(0,[...toks.map((t,i)=>B('t'+i,sx(i),16,t,{w:48,h:34,t:'chip'})),G('sg',180,74,120,212,'stack',{lt:1})]),
 S(0,[tk(0,1),st('s0',0,10)]),
 S(0,[tk(0),tk(1,1),st('s1',1,5)]),
 S(1,[tk(1),tk(2,1),X('s1'),P('s0',{v:15,t:'hi'})],'10 + 5 = 15'),
 S(0,[tk(2),tk(3,1),P('s0',{t:''}),st('s1',1,60)]),
 S(0,[tk(3),tk(4,1),st('s2',2,6)]),
 S(1,[tk(4),tk(5,1),X('s2'),P('s1',{v:10,t:'hi'})],'60 / 6 = 10'),
 S(1,[tk(5),tk(6,1),X('s1'),P('s0',{v:150,t:'hi'})],'15 × 10 = 150'),
 S(0,[tk(6),tk(7,1),P('s0',{t:''}),st('s1',1,8)]),
 S(2,[tk(7),tk(8,1),X('s1'),P('s0',{v:142,t:'ok',m:'ok'})],'142')]})}

/* 15 */{const toks=['8','2','3','^','/','2','3','*','+','5','1','*','−'];const sx=i=>12+i*38;
const st=(k,i,v,t)=>B(k,200,236-i*44,v,{w:80,h:38,t:t||''});const tk=(i,on)=>P('t'+i,{t:on?'hi':'chip'});
DLN.push({title:'PYQ 2007: top two after the first *',H:300,code:['8 2 3 ^ / 2 3 * + 5 1 * −','stop right after the first * is evaluated'],steps:[
 S(0,[...toks.map((t,i)=>B('t'+i,sx(i),16,t,{w:34,h:32,t:'chip'})),G('sg',180,74,120,212,'stack',{lt:1})]),
 S(0,[tk(0,1),tk(1,1),tk(2,1),st('s0',0,8),st('s1',1,2),st('s2',2,3)]),
 S(0,[tk(0),tk(1),tk(2),tk(3,1),X('s2'),P('s1',{v:8,t:'hi'})],'2 ^ 3 = 8'),
 S(0,[tk(3),tk(4,1),X('s1'),P('s0',{v:1,t:'hi'})],'8 / 8 = 1'),
 S(0,[tk(4),tk(5,1),tk(6,1),P('s0',{t:''}),st('s1',1,2),st('s2',2,3)]),
 S(1,[tk(5),tk(6),tk(7,1),X('s2'),P('s1',{v:6,t:'ok',m:'ok'}),P('s0',{t:'ok'})],'top 6, then 1')]})}

/* 16 */{const st=(k,i,v,t)=>B(k,60,236-i*44,v,{w:70,h:38,t:t||''});
DLN.push({title:'Is 3 1 4 2 a valid stack output?',H:300,code:['push 1, 2, 3 in order (pop any time)','pop → 3','next output wants 1 … but 2 is on top','so 3 1 4 2 is impossible (Catalan(4) = 14 valid)'],steps:[
 S(0,[G('sg',40,74,110,212,'stack',{lt:1}),st('s0',0,1),st('s1',1,2),st('s2',2,3,'hi'),L('ol',200,60,'output:',{an:'start',t:'mu'})]),
 S(1,[X('s2'),B('o0',270,40,3,{w:44,h:34,t:'ok'})],'3'),
 S(2,[P('s1',{t:'bad',sh:1}),B('o1',320,40,'1?',{w:44,h:34,t:'bad'})],'2 is on top'),
 S(3,[P('o1',{m:'x'})],'impossible')]})}

/* ===== Queue ===== */
/* 17 */{const cx=i=>50+i*86;const cell=(i,v,t)=>P('c'+i,{v,t:t||''});
const fr=i=>[P('F',{x:cx(i)-4}),P('aF',{t:'c'+i})],re=i=>[P('R',{x:cx(i)-4}),P('aR',{t:'c'+i})];
DLN.push({title:'Circular queue, n = 5 (one slot stays empty)',H:300,code:['front = rear = 0','enqueue: rear = (rear + 1) % n; A[rear] = x','dequeue: front = (front + 1) % n','full: (rear + 1) % n == front   empty: front == rear','count = (rear − front + n) % n'],steps:[
 S(0,[...[0,1,2,3,4].map(i=>B('c'+i,cx(i),110,'',{w:62,h:44,a:'['+i+']'})),ch('F',cx(0)-4,24,'front'),A('aF','F','c0',{v:1,c:'y'}),ch('R',cx(0)-4,230,'rear'),A('aR','R','c0',{v:1,c:'mu'})],'empty'),
 S(1,[cell(1,'A','hi'),...re(1)]),
 S(1,[cell(1,'A'),cell(2,'B'),cell(3,'C'),cell(4,'D','hi'),...re(4)]),
 S(3,[cell(4,'D'),P('c0',{t:'bad',sh:1})],'full: (4+1)%5 == 0'),
 S(2,[P('c0',{t:''}),cell(1,'',''),...fr(1)]),
 S(2,[cell(2,'',''),...fr(2)]),
 S(1,[cell(0,'E','hi'),...re(0)],'rear wraps to 0'),
 S(1,[cell(0,'E'),cell(1,'F','hi'),...re(1)]),
 S(4,[cell(1,'F'),[3,4,0,1].map(i=>P('c'+i,{t:'ok'}))],'(1 − 2 + 5) % 5 = 4')]})}

/* 18 */{const s1=(k,i,v,t)=>B(k,90,236-i*44,v,{w:70,h:38,t:t||''}),s2=(k,i,v,t)=>B(k,340,236-i*44,v,{w:70,h:38,t:t||''});
DLN.push({title:'Queue using two stacks',H:300,code:['enqueue(x): push on S1','dequeue(): if S2 empty, move all of S1 to S2','           then pop S2','each element moves at most twice → amortized O(1)'],steps:[
 S(0,[G('g1',70,74,110,212,'S1 (in)',{lt:1}),G('g2',320,74,110,212,'S2 (out)',{lt:1}),s1('a',0,1),s1('b',1,2),s1('c',2,3,'hi')]),
 S(1,[P('c',{x:340,y:236,t:'hi'}),P('b',{x:340,y:192}),P('a',{x:340,y:148})]),
 S(2,[X('a'),P('c',{t:''})],'1'),
 S(0,s1('d',0,4,'hi')),
 S(2,[X('b'),P('d',{t:''})],'2 (S2 not empty, no move)')]})}

/* 19 */{const qx=i=>40+i*80;const qb=(k,i,v,t)=>B(k,qx(i),110,v,{w:64,h:42,t:t||''});
DLN.push({title:'GATE 2021: s + q',H:270,code:['enqueue(21); enqueue(24);','dequeue();','enqueue(28); enqueue(32);','q = dequeue();','stack part gave s = 62  →  s + q'],steps:[
 S(0,[L('fl',70,96,'front',{t:'y'}),qb('a',0,21),qb('b',1,24,'hi')]),
 S(1,[X('a'),P('b',{x:qx(0),t:''})],'21 out'),
 S(2,[qb('c',1,28),qb('d',2,32,'hi')]),
 S(3,[X('b'),P('c',{x:qx(0)}),P('d',{x:qx(1),t:''}),L('qv',380,60,'q = 24',{fs:20,t:'y'})],'24'),
 S(4,L('sum',380,200,'62 + 24 = 86',{fs:22,t:'y'}),'86')]})}

BVD.add("pds-lin",[["Array address", 0, 3], ["Linked lists", 3, 11], ["Stack", 11, 16], ["Queue", 16, 19]],DLN);
})(BVD.h);
