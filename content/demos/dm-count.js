/* demos for dm-count */
(function({S,B,A,L,G,K,P,X,row,TT,VALID,tf}){
/* groups: [["Permutations, combinations",0,12],["Pigeonhole",12,15],["Inclusion-exclusion",15,19],["Derangements",19,23]] */
/* Day 8 · Combinatorics demos */
const DCN=[];
const T_=(k,y,s,t,fs,x,an)=>L(k,x||260,y,s,{t:t||'b',fs:fs||14,an:an||'middle'});
const c_=(k,x,y,v,w,t,o)=>B(k,x,y,v,Object.assign({w:w||44,h:32,rx:7,fs:14,t:t||''},o||{}));
const rw=(p,y,vals,xs,ws,t,o)=>vals.map((v,i)=>c_(p+i,xs[i],y,v,ws[i],Array.isArray(t)?t[i]:t,Object.assign({h:30,fs:13},o||{})));

/* 1 four cases */{const xs=[14,180,350],ws=[158,162,156];const R=[['2 ke arrangements','12 21 13 31 23 32','3!/1! = 6'],['2 ke selections','12, 13, 23','C(3, 2) = 3'],['Order + repetition','+ 11, 22, 33','3² = 9'],['Bina order, repeat','12 13 23 11 22 33','C(4, 2) = 6']];
 DCN.push({title:'4 cases: order? repetition?',H:270,code:['{1, 2, 3} me se 2 chuno','order matter: P(n, r) = n!/(n − r)!','order nahi: C(n, r) = P(n, r)/r!','repetition + order: n^r','repetition, order nahi: C(n + r − 1, r)'],steps:[
  S(0,[rw('h',14,['case','list','ginti'],xs,ws,'hd')]),
  ...R.map((r,i)=>S(i+1,[i?[0,1,2].map(j=>P('r'+(i-1)+j,{t:''})):null,rw('r'+i,54+i*44,r,xs,ws,['fr','hi','ok'])],r[2])),
  S(0,[[0,1,2].map(j=>P('r3'+j,{t:j?'':'fr'})),T_('m',250,'pehle 2 sawaal poocho: order? repetition?','ok',15)],'')]})}

/* 2 balls-boxes */{const xs=[10,150,330],ws=[134,174,180];const R=[['alag, alag','n^r = 3⁴ = 81','3!·S(4, 3) = 36'],['same, alag','C(n+r−1, r) = 15','C(r−1, n−1) = 3'],['alag, same','1 + 7 + 6 = 14','S(4, 3) = 6'],['same, same','4, 31, 22, 211 = 4','211 → 1']];
 DCN.push({title:'Balls aur boxes: 4 balls, 3 boxes',H:280,code:['pehle dekho: balls same? boxes same?','phir dekho: khaali box allowed?','distinct-distinct sabse bada, same-same sabse chhota'],steps:[
  S(0,[rw('h',14,['balls, boxes','khaali chalega','har box ≥ 1'],xs,ws,'hd')]),
  ...R.map((r,i)=>S([0,1],[rw('r'+i,54+i*46,r,xs,ws,['fr','hi','ok'],{h:34})],r[0])),
  S(2,[R.map((_,i)=>P('r'+i+'1',{t:''})),T_('m',262,'81 > 15 > 14 > 4','ok',16)],'81, 15, 14, 4')]})}

/* 3 stars and bars */{const seq=s=>[...s].map((ch,i)=>c_('s'+i,50+i*54,40,ch==='*'?'●':'|',46,ch==='*'?'':'hi',{h:44,fs:ch==='*'?16:20}));
 const V=[['**|*|*',2,1,1],['****||',4,0,0],['|*|***',0,1,3]];
 DCN.push({title:'GATE 2015 Set 3: stars and bars → 15',H:260,code:['4 digit, non-decreasing, digits {1, 2, 3}','x₁ + x₂ + x₃ = 4  (kitne 1, 2, 3)','4 stars + 2 bars = 6 jagah','bars ki jagah chuno: C(6, 2) = 15'],steps:[
  ...V.map(([s,a,b,c],i)=>S(i?[1,2]:[0,1,2],[seq(s),T_('m',130,`x = (${a}, ${b}, ${c})`,'b',17),T_('n',170,'number: '+'1'.repeat(a)+'2'.repeat(b)+'3'.repeat(c),'ok',18)],'1'.repeat(a)+'2'.repeat(b)+'3'.repeat(c))),
  S(3,[T_('m',130,'bars ki 2 jagah, 6 me se','b',16),T_('n',170,'C(6, 2) = 15','ok',20)],'15')]})}

/* 4 at least k each */{const x=i=>60+i*140;
 DCN.push({title:'GATE 2003: har bag me kam se kam k balls',H:280,code:['m = 8 identical balls, n = 3 bags, k = 2','pehle har bag ko k de do: kn = 6','bache m − kn = 2 balls, koi rok nahi','C(m − kn + n − 1, n − 1) = C(4, 2) = 6'],steps:[
  S(0,[[0,1,2].map(i=>B('b'+i,x(i),40,'',{w:120,h:60,n:'bag '+(i+1)})),T_('p',140,'● ● ● ● ● ● ● ●','b',20)],'8 balls'),
  S(1,[[0,1,2].map(i=>P('b'+i,{v:'● ●',t:'fr'})),T_('p',140,'● ●','b',20)],'bache 2'),
  S(2,[T_('m',180,'2 balls, 3 bags: 200, 020, 002, 110, 101, 011','b',15)],'6 tareeke'),
  S(2,[P('b0',{v:'● ● ●',t:'hi'}),P('b2',{v:'● ● ●',t:'hi'}),T_('p',140,'jaise 101 → (3, 2, 3)','b',16)],'(3, 2, 3)'),
  S(3,[T_('r',232,'C(8 − 6 + 2, 2) = C(4, 2) = 6','ok',18)],'6')]})}

/* 5 gap method */{const g=i=>28+i*92,z=i=>72+i*92;
 DCN.push({title:'GATE 1999: koi do 1 saath nahi → C(n + 1, k)',H:250,code:['n = 4 zeros, k = 2 ones','zeros pehle rakho: n + 1 = 5 gaps','har gap me zyada se zyada ek 1','gaps chuno: C(5, 2) = 10'],steps:[
  S(0,[0,1,2,3].map(i=>c_('z'+i,z(i)+2,60,'0',36,'fr',{h:44}))),
  S(1,[0,1,2,3,4].map(i=>c_('g'+i,g(i),64,'',36,'gh',{h:36}))),
  S(2,[P('g1',{v:'1',t:'ok'}),P('g3',{v:'1',t:'ok'}),T_('m',150,'0 1 0 0 1 0','b',18)],'010010'),
  S(2,[P('g1',{v:'',t:'gh'}),P('g3',{v:'',t:'gh'}),P('g0',{v:'1',t:'ok'}),P('g4',{v:'1',t:'ok'}),P('m',{s:'1 0 0 0 0 1'})],'100001'),
  S(3,[T_('r',200,'C(n + 1, k) = C(5, 2) = 10','ok',18)],'10')]})}

/* 6 LILAC-free: MISSISSIPPI */DCN.push({title:'MISSISSIPPI: repeated letters ka bhaag',H:250,code:['11 letters, sab alag maano: 11!','I 4 baar: 4! orders ek jaise dikhte hain','S 4 baar: 4!,  P 2 baar: 2!','11! / (4! · 4! · 2!) = 34650'],steps:[
 S(0,[[...'MISSISSIPPI'].map((ch,i)=>c_('m'+i,12+i*46,40,ch,40,'',{h:44,fs:17})),T_('a',130,'11! = 39916800','b',17)],'39916800'),
 S(1,[[1,4,7,10].map(i=>P('m'+i,{t:'hi'})),T_('a',130,'÷ 4! (I)','b',17)],'1663200'),
 S(2,[[1,4,7,10].map(i=>P('m'+i,{t:''})),[2,3,5,6].map(i=>P('m'+i,{t:'ok'})),[8,9].map(i=>P('m'+i,{t:'bad'})),T_('a',130,'÷ 4! (S)  ÷ 2! (P)','b',17)],'34650'),
 S(3,[T_('r',190,'39916800 / (24 · 24 · 2) = 34650','ok',18)],'34650')]});

/* 7 circular */{const R=78,cx=150,cy=120,pos=(i,n)=>[Math.round(cx+R*Math.sin(2*Math.PI*i/n))-17,Math.round(cy-R*Math.cos(2*Math.PI*i/n))-17];
 const men=off=>['A','B','C','D'].map((v,i)=>{const[x,y]=pos((i+off)%4,4);return B('p'+v,x,y,v,{w:34,h:34,rx:17,t:'fr'})});
 const wp=i=>[Math.round(cx+R*Math.sin(2*Math.PI*(i+.5)/4))-17,Math.round(cy-R*Math.cos(2*Math.PI*(i+.5)/4))-17];
 DCN.push({title:'Round table: (n − 1)! aur alag bithana',H:250,code:['4 log round table: ek ghumao same','n!/n = (n − 1)! = 6','4 men + 4 women, women saath nahi','3! × 4! = 144'],steps:[
  S(0,[men(0),T_('a',60,'A upar','b',15,390)]),
  S(0,[men(1),T_('a',60,'ghuma diya: same arrangement','b',15,390)]),
  S(1,[men(0),T_('a',60,'A ko fix karo','b',15,390),T_('b',90,'baaki 3! = 6','ok',17,390)],'6'),
  S(2,[[0,1,2,3].map(i=>{const[x,y]=wp(i);return B('g'+i,x,y,'',{w:34,h:34,rx:17,t:'gh'})}),T_('b',90,'men: 3! = 6','b',15,390),T_('a',60,'4 gaps bane','b',15,390)],'4 gaps'),
  S(3,[['w','x','y','z'].map((v,i)=>P('g'+i,{v,t:'ok'})),T_('c',120,'women gaps me: 4! = 24','b',15,390),T_('d',160,'6 × 24 = 144','ok',18,390)],'144')]})}

/* 8 2001 even */DCN.push({title:'GATE 2001: 4 digit even, sab digits alag → 2296',H:300,code:['rok: pehla digit ≠ 0, last even','case 1: last = 0','case 2: last = 2, 4, 6, 8','504 + 1792 = 2296'],steps:[
 S(0,[0,1,2,3].map(i=>B('d'+i,60+i*104,40,'?',{w:88,h:50,n:['1st','2nd','3rd','last'][i],t:'gh'}))),
 S(1,[P('d3',{v:'0',t:'hi',a:'1 choice'})],'last = 0'),
 S(1,[P('d0',{v:'1-9',t:'ok',a:'9'}),P('d1',{v:'bache',t:'ok',a:'8'}),P('d2',{v:'bache',t:'ok',a:'7'}),T_('c1',150,'9 × 8 × 7 × 1 = 504','b',17)],'504'),
 S(2,[P('d3',{v:'2 4 6 8',t:'hi',a:'4'}),P('d0',{v:'0 bhi ✗',t:'bad',a:'8'}),P('d1',{v:'0 bhi ✓',a:'8'}),P('d2',{a:'7'}),T_('c2',185,'8 × 8 × 7 × 4 = 1792','b',17)],'1792'),
 S(3,[T_('r',235,'504 + 1792 = 2296','ok',20)],'2296')]});

/* 9 robot grid */{const N=4,x=i=>70+i*70,y=j=>250-j*56;const nodes=[],ed=[];for(let i=0;i<=N;i++)for(let j=0;j<=N-1;j++)nodes.push([i,j]);
 const val=(blk)=>{const D={};for(let j=0;j<=3;j++)for(let i=0;i<=N;i++){if(!i&&!j){D['0_0']=1;continue}let v=0;if(i&&!(blk&&i===2&&j===1))v+=D[(i-1)+'_'+j];if(j)v+=D[i+'_'+(j-1)];D[i+'_'+j]=v}return D};
 const D0=val(0),D1=val(1);const nd=(D,i,j,t)=>B('n'+i+'_'+j,x(i),y(j)-30,D[i+'_'+j],{w:46,h:30,fs:13,t:t||''});
 const st=[S(0,[nodes.map(([i,j])=>B('n'+i+'_'+j,x(i),y(j)-30,'',{w:46,h:30,fs:13,t:'gh'})),nd(D0,0,0,'ok')],'(0, 0)')];
 for(let s=1;s<=7;s++)st.push(S(1,nodes.filter(([i,j])=>i+j===s).map(([i,j])=>nd(D0,i,j,'hi')).concat(nodes.filter(([i,j])=>i+j===s-1).map(([i,j])=>P('n'+i+'_'+j,{t:''})))));
 st.push(S(2,[P('n4_3',{t:'ok'}),T_('m',290,'C(7, 4) = 35 ✓','ok',17)],'35'));
 st.push(S(3,[nodes.map(([i,j])=>nd(D1,i,j,D0[i+'_'+j]!==D1[i+'_'+j]?'bad':'')),A('bl','n1_1','n2_1',{hz:1,c:'bad',lk:1}),T_('m',290,`segment (1,1)→(2,1) band: ${D1['4_3']} = 35 − C(2, 1)·C(4, 2)`,'b',15)],String(D1['4_3'])));
 DCN.push({title:'GATE 2007: robot ke grid paths',H:310,code:['sirf right ya up','har cell = left + neeche','total C(m + n, m)','band segment: total − (wahan tak) × (wahan se aage)'],steps:st})}

/* 10 2026 matrix */{const M=[[1,0,1],[0,1,1],[1,1,0]],x=j=>120+j*62,y=i=>24+i*50;const c=(i,j,v,t)=>c_('c'+i+j,x(j),y(i),v,52,t,{h:40,fs:17});
 const rp=M.map(r=>(r[0]+r[1]+r[2])%2),cp=[0,1,2].map(j=>(M[0][j]+M[1][j]+M[2][j])%2),co=(rp[0]+rp[1]+rp[2])%2;
 DCN.push({title:'GATE 2026: har row aur column me even 1s → 2⁹',H:270,code:['3 × 3 block free: 2⁹ tareeke','4th column: row parity se forced','4th row: column parity se forced','corner: dono taraf se same value','n × n: 2^((n−1)²)'],steps:[
  S(0,[0,1,2].flatMap(i=>[0,1,2].map(j=>c(i,j,M[i][j],'')).concat([c(i,3,'','gh')])).concat([0,1,2,3].map(j=>c(3,j,'','gh'))),'2⁹ choices'),
  S(1,[0,1,2].map(i=>c(i,3,rp[i],'hi'))),
  S(2,[[0,1,2].map(i=>P('c'+i+'3',{t:'fr'})),[0,1,2].map(j=>c(3,j,cp[j],'hi'))]),
  S(3,[[0,1,2].map(j=>P('c3'+j,{t:'fr'})),c(3,3,co,'ok'),T_('m',60,'corner =','b',14,440),T_('m2',84,'block ki parity','b',14,440)]),
  S(4,[T_('r',250,'2⁹ = 512','ok',20)],'512')]})}

/* 11 partitions 6 in 3 */{const P6=[[6,0,0],[5,1,0],[4,2,0],[3,3,0],[4,1,1],[3,2,1],[2,2,2]];
 DCN.push({title:'GATE 2022: 6 same balls, 3 same bins → 7',H:280,code:['bins same: (5, 1, 0) aur (1, 5, 0) ek hi','toh bade se chhota likho','1 bin, 2 bins, 3 bins','total 7'],steps:[
  S(0,[0,1,2].map(i=>B('b'+i,100+i*112,30,'',{w:96,h:50,n:'bin'}))),
  ...P6.map((p,k)=>S(k?2:1,[p.map((v,i)=>P('b'+i,{v:v||'–',t:v?'hi':'gh'})),c_('q'+k,16+k*71,130,p.filter(Boolean).join('+'),66,k<1?'fr':k<4?'':'ok',{h:34,fs:13})],(k+1)+' mile')),
  S(3,[T_('m',205,'1 + 3 + 3 = 7','ok',20),T_('m2',240,'bins distinct hote toh C(8, 2) = 28','b',14)],'7')]})}

/* 12 ternary complement */DCN.push({title:'GATE 2025: kam se kam ek pair same → 195',H:260,code:['ternary strings, length 5, aa / bb / cc aaye','total 3⁵ = 243','koi padosi same nahi: 3 · 2 · 2 · 2 · 2','243 − 48 = 195'],steps:[
 S(0,[...'abbca'].map((v,i)=>B('s'+i,50+i*86,40,v,{w:70,h:46}))),
 S(0,[P('s1',{t:'ok'}),P('s2',{t:'ok'}),T_('m',130,'bb mila → gino','ok',15)],'abbca ✓'),
 S(1,[[0,1,2,3,4].map(i=>P('s'+i,{v:'3',t:'fr',a:'choices'})),T_('m',140,'3 × 3 × 3 × 3 × 3 = 243','b',17)],'243'),
 S(2,[[1,2,3,4].map(i=>P('s'+i,{v:'2',t:'bad'})),T_('m',140,'pichhle se alag: 3 × 2⁴ = 48','bad',17)],'48'),
 S(3,[T_('r',200,'243 − 48 = 195','ok',20)],'195')]});

/* 13 pigeonhole suits */{const su=['♠','♥','♦','♣'],x=i=>40+i*114;const st=[S(0,[su.map((s,i)=>G('g'+i,x(i),50,96,170,'',{})),su.map((s,i)=>L('l'+i,x(i)+48,38,s,{t:'b',fs:20}))],'0 cards')];let n=0;
 for(let r=0;r<2;r++)for(let q=0;q<2;q++)st.push(S(1,[0,1].map(i=>{const s=q*2+i;n++;return B('k'+s+r,x(s)+14,166-r*48,'card '+n,{w:68,h:38,fs:13,t:'fr'})}),n+' cards'));
 st.push(S(2,[B('k12',x(1)+14,70,'card 9',{w:68,h:38,fs:13,t:'ok',m:'ok'}),T_('m',250,'9th card: kisi na kisi suit ka teesra','ok',16)],'9'));
 st.push(S(3,[P('m',{s:'k(r − 1) + 1 = 4 × 2 + 1 = 9'})],'9'));
 DCN.push({title:'GATE 2000: 3 cards same suit pakka → 9',H:270,code:['boxes = 4 suits','sabse buri kismat: har suit me 2','ek aur → kisi me 3','formula k(r − 1) + 1'],steps:st})}

/* 14 mod pairs */{const X=j=>120+j*66,Y=i=>50+i*56;const ord=[];for(let i=0;i<3;i++)for(let j=0;j<5;j++)ord.push([i,j]);
 const st=[S(0,[[0,1,2].map(i=>c_('r'+i,20,Y(i),'a mod 3 = '+i,94,'hd',{fs:12})),[0,1,2,3,4].map(j=>c_('c'+j,X(j),14,'b: '+j,58,'hd',{fs:12})),ord.map(([i,j])=>c_('x'+i+j,X(j),Y(i),'',58,'gh',{h:44}))],'15 boxes')];
 for(let i=0;i<3;i++)st.push(S(1,[0,1,2,3,4].map(j=>P('x'+i+j,{v:`(${i},${j})`,t:'fr',fs:13})),(i+1)*5+' pairs, sab alag'));
 st.push(S(2,[P('x12',{t:'ok',v:'+ (4,7)'}),T_('m',240,'16th pair (4, 7): 4 ≡ 1 mod 3, 7 ≡ 2 mod 5 → box bhara hua','ok',14)],'16'));
 DCN.push({title:'GATE 2005: a ≡ c (mod 3), b ≡ d (mod 5) → 16',H:256,code:['box = (a mod 3, b mod 5)','15 pairs alag boxes me ho sakte hain','16th pair kisi se takrayega'],steps:st})}

/* 15 n+1 numbers */{const prs=[[1,2],[3,4],[5,6],[7,8]],odd=[[1,2,4,8],[3,6],[5],[7]];
 DCN.push({title:'{1..8} me se 5 numbers: teen guarantees',H:300,code:['n + 1 = 5 numbers, n = 4 boxes','boxes {1,2} {3,4} ... → do consecutive','boxes odd part → ek doosre ko divide kare','boxes {1,8} {2,7} ... → sum 9'],steps:[
  S(0,[[2,3,5,7,8].map((v,i)=>c_('n'+i,100+i*66,16,v,54,'hi',{h:38})),T_('t',76,'example: 2, 3, 5, 7, 8','b',14)],'5 numbers'),
  S(1,[prs.map((p,i)=>c_('p'+i,40+i*114,96,p.join(', '),100,i===3?'ok':'fr',{h:38})),T_('a',152,'7, 8 ek box me → consecutive ✓','ok')]),
  S(2,[odd.map((p,i)=>c_('o'+i,40+i*114,170,p.join(', '),100,i===0?'ok':'fr',{h:38})),T_('b',226,'2, 8 ek box me → 2 divides 8 ✓','ok')]),
  S(3,[[[1,8],[2,7],[3,6],[4,5]].map((p,i)=>c_('s'+i,40+i*114,242,p.join(' + '),100,i===1?'ok':'fr',{h:34})),T_('c',292,'2 + 7 = 9 ✓','ok')],'sab pakka')]})}

/* 16 IE 271 */DCN.push({title:'GATE 2017: 3 ya 5 ya 7 se divisible (1..500) → 271',H:300,code:['singles jodo: 166 + 100 + 71','pairs ghatao: ⌊500/15⌋, ⌊500/21⌋, ⌊500/35⌋','triple jodo: ⌊500/105⌋ = 4','337 − 70 + 4'],steps:[
 S(0,[['3','5','7'].map((v,i)=>c_('a'+i,60+i*140,20,'÷ '+v+' → '+[166,100,71][i],126,'ok',{h:38})),T_('m',84,'+ 337','ok',17)],'337'),
 S(1,[['15','21','35'].map((v,i)=>c_('b'+i,60+i*140,104,'÷ '+v+' → '+[33,23,14][i],126,'bad',{h:38})),T_('n',168,'− 70  (do baar gine gaye)','bad',17)],'267'),
 S(2,[c_('c0',200,188,'÷ 105 → 4',126,'ok',{h:38}),T_('o',250,'+ 4  (poore hat gaye the)','ok',17)],'271'),
 S(3,[T_('r',286,'337 − 70 + 4 = 271','ok',19)],'271')]});

/* 17 4B5B */{const W=[];for(let i=0;i<32;i++)W.push(i.toString(2).padStart(5,'0'));const xy=i=>[14+(i%8)*62,14+Math.floor(i/8)*44];
 DCN.push({title:'GATE IT 2006: 4B/5B codewords → 18',H:250,code:['5-bit ke 32 codewords','A: 00 se shuru → 8 galat','B: 00 pe khatam → 8 galat, 2 dono me','32 − (8 + 8 − 2) = 18'],steps:[
  S(0,W.map((w,i)=>c_('w'+i,xy(i)[0],xy(i)[1],w,56,'',{fs:13})),'32'),
  S(1,W.map((w,i)=>w.startsWith('00')?P('w'+i,{t:'bad'}):null),'A = 8'),
  S(2,W.map((w,i)=>w.endsWith('00')?P('w'+i,{t:w.startsWith('00')?'hi':'bad'}):null),'A ∩ B = 2 (00000, 00100)'),
  S(3,[W.map((w,i)=>w.startsWith('00')||w.endsWith('00')?P('w'+i,{dm:1}):P('w'+i,{t:'ok'})),T_('m',222,'32 − 14 = 18','ok',19)],'18')]})}

/* 18 bounded */{const xs=[20,200,350],ws=[170,140,150];DCN.push({title:'0 ≤ xᵢ ≤ 7, x₁ + x₂ + x₃ = 15 → 28',H:260,code:['bina upper limit: C(17, 2) = 136','ek variable ≥ 8: 8 nikaalo, bacha 7','do variable ≥ 8: 16 > 15, namumkin','136 − 3 · 36 = 28'],steps:[
 S(0,[rw('h',14,['case','bacha sum','solutions'],xs,ws,'hd'),rw('a',54,['koi limit nahi','15','C(17, 2) = 136'],xs,ws,['fr','','ok'])],'136'),
 S(1,[rw('b',100,['x₁ ≥ 8','15 − 8 = 7','C(9, 2) = 36'],xs,ws,['fr','','bad']),rw('c',146,['× 3 variables','','108'],xs,ws,['fr','','bad'])],'108'),
 S(2,[rw('d',192,['do ≥ 8','15 − 16 < 0','0'],xs,ws,['fr','',''])],'0'),
 S(3,[T_('r',246,'136 − 108 = 28','ok',19)],'28')]})}

/* 19 jobs */{const st=[],xs=[60,220,380];st.push(S(0,[['slow','medium','fast'].map((n,i)=>B('m'+i,xs[i],20,n,{w:110,h:40,t:'hd'})),G('g0',xs[0]-6,70,122,120,''),G('g1',xs[1]-6,70,122,120,''),G('g2',xs[2]-6,70,122,120,''),c_('e',xs[0]+6,80,'easiest',98,'ok'),c_('t',xs[2]+6,80,'toughest',98,'ok')],'2 jobs fix'));
 st.push(S(1,[['J2','J3','J4','J5'].map((j,i)=>c_('j'+i,80+i*96,210,j,70,'hi')),T_('m',268,'4 jobs, har ek 3 me se kahin: 3⁴ = 81','b',16)],'81'));
 st.push(S(2,[P('j0',{x:xs[0]+6,y:118}),P('j1',{x:xs[0]+6,y:154}),P('j2',{x:xs[2]+6,y:118}),P('j3',{x:xs[2]+6,y:154}),P('g1',{t:'bad'}),T_('m',268,'medium khaali: 2⁴ = 16 galat','bad',16)],'16'));
 st.push(S(3,[P('g1',{t:''}),P('j1',{x:xs[1]+6,y:80}),T_('m',268,'81 − 16 = 65','ok',20)],'65'));
 DCN.push({title:'GATE 2021: 6 jobs, 3 computers → 65',H:290,code:['toughest → fastest, easiest → slowest','baaki 4 jobs: 3⁴','medium ko kuch na mile: 2⁴','81 − 16 = 65'],steps:st})}

/* 20 derangement list */{const pm=[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]];const xy=i=>[30+(i%2)*250,20+Math.floor(i/2)*62];
 DCN.push({title:'Derangement: 3 letters, D₃ = 2',H:260,code:['6 permutations','jahan i-th jagah pe i → galat','bache: 231, 312','D₃ = 3!(1 − 1 + 1/2 − 1/6) = 2'],steps:[
  S(0,pm.map((p,i)=>p.map((v,j)=>c_(`p${i}${j}`,xy(i)[0]+j*66,xy(i)[1],v,56,'',{h:40}))),'3! = 6'),
  S(1,pm.map((p,i)=>p.map((v,j)=>v===j+1?P(`p${i}${j}`,{t:'bad'}):null)),'fixed points'),
  S(2,pm.map((p,i)=>{const d=p.every((v,j)=>v!==j+1);return p.map((v,j)=>P(`p${i}${j}`,d?{t:'ok'}:{dm:1}))}),'231, 312'),
  S(3,[T_('r',236,'D₃ = 2','ok',19)],'2')]})}

/* 21 recurrence */{const D=[0,0,1,2,9,44,265],x=i=>30+(i-1)*78;const st=[S(0,[[1,2].map(i=>B('d'+i,x(i),70,D[i],{w:66,h:44,a:'D'+'₀₁₂₃₄₅₆'[i],t:'fr'})),[3,4,5,6].map(i=>B('d'+i,x(i),70,'',{w:66,h:44,a:'D'+'₀₁₂₃₄₅₆'[i],t:'gh'}))],'D₁ = 0, D₂ = 1')];
 for(let i=3;i<7;i++)st.push(S(1,[i>3?P('d'+(i-3),{t:''}):null,P('d'+(i-2),{t:'hi'}),P('d'+(i-1),{t:'hi'}),P('d'+i,{v:D[i],t:'ok'}),A('a1','d'+(i-2),'d'+i,{arc:34,c:'y'}),A('a2','d'+(i-1),'d'+i,{arc:16,c:'y'}),T_('m',175,`${i-1} × (${D[i-1]} + ${D[i-2]}) = ${D[i]}`,'b',18)],'D'+'₀₁₂₃₄₅₆'[i]+' = '+D[i]));
 st.push(S(2,[T_('n',215,'check: D₆ = 6 · D₅ + 1 = 264 + 1 = 265 ✓','ok',15)],'265'));
 DCN.push({title:'Dₙ = (n − 1)(Dₙ₋₁ + Dₙ₋₂) → D₅ = 44',H:235,code:['D₁ = 0, D₂ = 1','Dₙ = (n − 1)(Dₙ₋₁ + Dₙ₋₂)','doosra roop: Dₙ = n · Dₙ₋₁ + (−1)ⁿ','GATE IT 2004: D₅ = 44'],steps:st})}

/* 22 LILAC */{const x=i=>70+i*80,base=()=>[...'LILAC'].map((v,i)=>B('o'+i,x(i),20,v,{w:66,h:38,t:'fr'}));const cs=[[[3,4],1,'I'],[[1,4],3,'A'],[[1,3],4,'C']];
 const st=[S(0,[base(),[0,1,2,3,4].map(i=>B('n'+i,x(i),80,'',{w:66,h:38,t:'gh'}))],'original'),S(1,[[0,2].map(i=>P('n'+i,{v:'L ✗',t:'bad'})),T_('m',160,'L sirf 2, 4, 5 pe ja sakta hai → C(3, 2) = 3 cases','b',14)],'3 cases')];
 cs.forEach(([l,free,ch],k)=>st.push(S(2,[[0,1,2,3,4].map(i=>l.includes(i)?P('n'+i,{v:'L',t:'ok'}):P('n'+i,{v:i===free?ch+' ✗':'?',t:i===free?'hi':''})),T_('m',160,`bachi jagah ${free+1} pe ${ch} nahi: 2 choices, baaki 2! → 4`,'b',15),c_('k'+k,110+k*104,190,'4',90,'ok')],'case '+(k+1)+': 4')));
 st.push(S(3,[T_('r',256,'4 + 4 + 4 = 12','ok',20)],'12'));
 DCN.push({title:'GATE 2020: LILAC ka derangement → 12',H:275,code:['do L same dikhte hain','L apni jagah 1 aur 3 pe nahi','bachi ek jagah pe uska apna letter nahi','3 × 4 = 12'],steps:st})}

/* 23 exactly k */{const x=i=>26+i*80;DCN.push({title:'6 letters, exactly 2 sahi → 135',H:250,code:['kaunse 2 sahi: C(6, 2) = 15','baaki 4 sab galat: D₄ = 9','15 × 9 = 135','exactly 5 sahi: D₁ = 0, namumkin'],steps:[
 S(0,[0,1,2,3,4,5].map(i=>B('e'+i,x(i),50,'env '+(i+1),{w:70,h:40,fs:13,t:'fr'}))),
 S(0,[[1,4].map(i=>P('e'+i,{t:'ok',m:'ok'})),T_('m',130,'2 fixed: C(6, 2) = 15','b',16)],'15'),
 S(1,[[0,2,3,5].map(i=>P('e'+i,{t:'bad',m:'x'})),T_('n',160,'4 ka derangement: D₄ = 9','b',16)],'9'),
 S(2,[T_('r',200,'15 × 9 = 135','ok',20)],'135'),
 S(3,[[0,1,2,3,4].map(i=>P('e'+i,{t:'ok',m:'ok'})),P('e5',{t:'bad',m:'x'}),T_('m',130,'5 sahi → 6th apne aap sahi','bad',16),T_('n',160,'exactly 5 = 0 tareeke','bad',16)],'0')]})}

BVD.add("dm-count",[["Permutations, combinations", 0, 12], ["Pigeonhole", 12, 15], ["Inclusion-exclusion", 15, 19], ["Derangements", 19, 23]],DCN);
})(BVD.h);
