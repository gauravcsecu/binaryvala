/* demos for ga-spatial */
(function({S,B,A,L,G,K,P,X,row,TT,VALID,tf}){
/* groups: [["Paper folding",0,4],["Cube net & dice",4,7],["Rotation & mirror",7,11],["2D → 3D, cubes",11,17],["Patterns & counting",17,22],["Day 7 revisit",22,37]] */
/* Day 3 · GA Spatial demos */
const DGS=[];
const cel=(k,x,y,v,o)=>B(k,x,y,v,Object.assign({w:44,h:44},o||{}));
const chp=(k,x,y,s,o)=>B(k,x,y,s,Object.assign({t:'chip',w:64,h:30,fs:14},o||{}));
/* triangle brick grid: n rows of small triangles, row i has 2i+1 cells (▲ ▼ ▲ ...) */
const triG=(pre,n,cx,y0,sz)=>{const out=[];for(let i=0;i<n;i++)for(let j=0;j<=2*i;j++)out.push(B(pre+i+'_'+j,cx+(j-i)*sz*0.6-sz*0.3,y0+i*sz*1.05,j%2?'▼':'▲',{w:sz*0.6,h:sz,t:'hd',fs:sz*0.95}));return out};
const tk=(pre,i,j)=>pre+i+'_'+j;

/* ===== Paper folding ===== */
/* 1 */{const W=50,x0=60,y0=70,pos=[0,1,2,3,4,5,6,7],lay=[0,0,0,0,0,0,0,0];
const fold=(w)=>{const st=pos.map((p,i)=>[p,i]).filter(([p])=>p>=w/2).sort((a,b)=>b[0]-a[0]);let top={};pos.forEach((p,i)=>{if(p<w/2)top[p]=Math.max(top[p]??-1,lay[i])});
 st.forEach(([p,i])=>{const np=w-1-p;lay[i]=(top[np]??-1)+1;top[np]=lay[i];pos[i]=np});
 return pos.map((p,i)=>P('s'+i,{x:x0+p*W+lay[i]*5,y:y0-lay[i]*5,t:lay[i]?'fr':''}))};
const f1=fold(8),f2=fold(4),f3=fold(2);
DGS.push({title:'GATE 2024: 20 × 8 sheet, 3 folds → perimeter',H:300,code:['Fold line ⊥ long edge (20 cm) → har fold 20 wali side aadhi','20 → 10','10 → 5','5 → 2.5   (8 cm side same)','Perimeter = 2(2.5 + 8) = 21'],steps:[
 S(0,[...[0,1,2,3,4,5,6,7].map(i=>B('s'+i,x0+i*W,y0,'',{w:W,h:160})),K('kw',x0,x0+400,y0+176,'20 cm',{up:1,t:'y'}),L('h8',x0-10,y0+85,'8',{an:'end',fs:15}),B('dim',380,250,'20 × 8',{t:'chip',w:120,h:32})]),
 S(1,[...f1,P('kw',{x2:x0+200,s:'10'}),P('dim',{v:'10 × 8'})],'2 layers'),
 S(2,[...f2,P('kw',{x2:x0+100,s:'5'}),P('dim',{v:'5 × 8'})],'4 layers'),
 S(3,[...f3,P('kw',{x2:x0+50,s:'2.5'}),P('dim',{v:'2.5 × 8',t:'chip'})],'8 layers'),
 S(4,[P('dim',{v:'P = 21',t:'ok'}),L('ans',300,150,'2 × (2.5 + 8) = 21 cm',{fs:18,t:'b'})],'21')]})}

/* 2 */{const s=15,bx=(k,x,y,w,h,o)=>B(k,x,y,'',Object.assign({w:w*s,h:h*s,a:w+' × '+h},o||{}));
DGS.push({title:'GATE 2021 CE: Sheet M vs Sheet N (current shape dekho)',H:330,code:['Op 1 (M): short edges jodo → lambi side aadhi','Op 2 (N): long edges jodo → chhoti side aadhi','M: 6×4 → 3×4 → 3×2 → 1.5×2 → P = 7','N: 6×4 → 6×2 → 6×1 → 6×0.5 → P = 13','N : M = 13 : 7'],steps:[
 S(0,[L('lm',14,40,'M',{an:'start',fs:16,t:'b'}),bx('m0',40,30,6,4)]),
 S(0,[bx('m1',160,30,3,4,{t:'hi'})],'short edges = 4 wale → 6 aadha'),
 S(0,[P('m1',{t:''}),bx('m2',240,30,3,2,{t:'hi'})],'ab short edges = 3 wale → 4 aadha'),
 S(2,[P('m2',{t:''}),bx('m3',320,30,1.5,2,{t:'ok'}),L('pm',260,128,'P = 2(1.5 + 2) = 7',{fs:15,t:'b'})],'M = 7'),
 S(1,[L('ln',14,180,'N',{an:'start',fs:16,t:'b'}),bx('n0',40,170,6,4)]),
 S(1,[bx('n1',160,170,6,2,{t:'hi'})],'long edges = 6 wale → 4 aadha'),
 S(3,[P('n1',{t:''}),bx('n2',260,170,6,1),bx('n3',360,170,6,0.5,{t:'ok'}),L('pn',260,268,'P = 2(6 + 0.5) = 13',{fs:15,t:'b'})],'N = 13'),
 S(4,L('r',260,310,'N : M = 13 : 7',{fs:20,t:'ok'}),'13 : 7')]})}

/* 3 */{const C=50,x0=160,y0=30,cx=c=>x0+c*C,cy=r=>y0+r*C,cells=[];for(let r=0;r<4;r++)for(let c=0;c<4;c++)cells.push([r,c]);
const hole=(k,r,c,t)=>B(k,cx(c)+16,cy(r)+16,'',{w:18,h:18,t:t||'bad'});
DGS.push({title:'Fold + punch → unfold: 2 folds = 4 holes',H:290,code:['Fold 1: right half → left (vertical line)','Fold 2: bottom half → top (horizontal line)','Punch 1 hole (4 layers se guzra)','Unfold ulte order me: pehle fold 2 kholo','phir fold 1 kholo → 2² = 4 holes, mirror positions'],steps:[
 S(0,cells.map(([r,c])=>B('c'+r+c,cx(c),cy(r),'',{w:C,h:C}))),
 S(0,cells.filter(([r,c])=>c>=2).map(([r,c])=>P('c'+r+c,{x:cx(3-c)+4,y:cy(r)-4,t:'fr'}))),
 S(1,cells.filter(([r,c])=>r>=2).map(([r,c])=>P('c'+r+c,{x:(c>=2?cx(3-c)+4:cx(c))+4,y:cy(3-r)-(c>=2?8:4),t:'fr'})),'4 layers'),
 S(2,hole('h0',0,0),'punch'),
 S(3,[...cells.filter(([r,c])=>r>=2).map(([r,c])=>P('c'+r+c,{x:c>=2?cx(3-c)+4:cx(c),y:cy(r)-(c>=2?4:0)})),hole('h1',3,0,'hi')],'2 holes'),
 S(4,[...cells.map(([r,c])=>P('c'+r+c,{x:cx(c),y:cy(r),t:''})),hole('h2',0,3,'hi'),hole('h3',3,3,'hi')],'4 holes'),
 S(4,[P('h1',{t:'bad'}),P('h2',{t:'bad'}),P('h3',{t:'bad'})],'4 holes')]})}

/* 4 */{const x0=60,W=50;
DGS.push({title:'GATE 2021 ME: diagonal fold, phir 2 symmetry folds',H:230,code:['Square, area 1 (8 barabar hisse dikhaye)','Fold 1 (diagonal): triangle, area 1/2','Fold 2 (symmetry line): area 1/4','Fold 3: area 1/8'],steps:[
 S(0,[...[0,1,2,3,4,5,6,7].map(i=>B('p'+i,x0+i*W,70,'1/8',{w:W-4,h:50,fs:13,t:'hi'})),K('k',x0,x0+8*W-4,56,'area 1',{t:'y'})]),
 S(1,[[4,5,6,7].map(i=>P('p'+i,{dm:1,t:''})),P('k',{x2:x0+4*W-4,s:'1/2'})],'1/2'),
 S(2,[[2,3].map(i=>P('p'+i,{dm:1,t:''})),P('k',{x2:x0+2*W-4,s:'1/4'})],'1/4'),
 S(3,[P('p1',{dm:1,t:''}),P('p0',{t:'ok',m:'ok'}),P('k',{x2:x0+W-4,s:'1/8'}),L('n',260,170,'har fold: area ÷ 2  →  1/2³ = 1/8',{fs:16,t:'b'})],'1/8')]})}

/* ===== Cube net & dice ===== */
/* 5 */{const C=56,at=(c,r)=>[30+c*(C+4),40+r*(C+4)];const sq=(k,c,r,v)=>{const [x,y]=at(c,r);return B(k,x,y,v,{w:C,h:C,fs:20})};
DGS.push({title:'Cube net: opposite faces kaise pakdein',H:300,code:['Net: 1 2 3 4 ek row me, 5 upar 2 ke, 6 neeche 2 ke','Rule 1: seedhi line me ek chhod ke → opposite','1 – 3  aur  2 – 4','5 aur 6 dono 2 se jude, aapas me nahi → 5 – 6','Edge share karne wale kabhi opposite nahi'],steps:[
 S(0,[sq('f1',0,1,1),sq('f2',1,1,2),sq('f3',2,1,3),sq('f4',3,1,4),sq('f5',1,0,5),sq('f6',1,2,6)]),
 S(1,[P('f1',{t:'hi'}),P('f2',{dm:1}),P('f3',{t:'hi'}),K('k13',at(0,1)[0]+C/2,at(2,1)[0]+C/2,at(0,1)[1]+C+14,'opposite',{t:'y'})],'1 ↔ 3'),
 S(2,[P('f1',{t:'ok'}),P('f3',{t:'ok'}),P('f2',{dm:0,t:'hi'}),P('f4',{t:'hi'}),X('k13'),K('k24',at(1,1)[0]+C/2,at(3,1)[0]+C/2,at(0,1)[1]+C+14,'opposite',{t:'y'})],'2 ↔ 4'),
 S(3,[P('f2',{t:'ok'}),P('f4',{t:'ok'}),X('k24'),P('f5',{t:'hi'}),P('f6',{t:'hi'})],'5 ↔ 6'),
 S(4,[P('f5',{t:'ok'}),P('f6',{t:'ok'}),L('t1',330,90,'1 ↔ 3',{an:'start',fs:18,t:'b'}),L('t2',330,130,'2 ↔ 4',{an:'start',fs:18,t:'b'}),L('t3',330,170,'5 ↔ 6',{an:'start',fs:18,t:'b'})],'1-3, 2-4, 5-6')]})}

/* 6 */{const C=56,at=(c,r)=>[20+c*(C+4),60+r*(C+4)];const sq=(k,c,r,v)=>{const [x,y]=at(c,r);return B(k,x,y,v,{w:C,h:C,fs:20})};
DGS.push({title:'Z / staircase net: dono end opposite',H:250,code:['Net: row 1 me 1 2 3, row 2 me 4 5 6 (3 ke neeche 4)','Line 1-2-3 → 1 ↔ 3','Line 4-5-6 → 4 ↔ 6','Z shape 2-3-4-5 ke ends → 2 ↔ 5'],steps:[
 S(0,[sq('a',0,0,1),sq('b',1,0,2),sq('c',2,0,3),sq('d',2,1,4),sq('e',3,1,5),sq('f',4,1,6)]),
 S(1,[P('a',{t:'ok'}),P('c',{t:'ok'})],'1 ↔ 3'),
 S(2,[P('d',{t:'hi'}),P('f',{t:'hi'})],'4 ↔ 6'),
 S(3,[P('a',{t:'',dm:1}),P('c',{t:'',dm:0}),P('d',{t:''}),P('f',{t:'',dm:1}),P('b',{t:'bad'}),P('e',{t:'bad'}),L('z',400,60,'2 ↔ 5',{fs:18,t:'bad'}),L('z1',400,190,'1 ↔ 3',{fs:16,t:'b'}),L('z2',400,220,'4 ↔ 6',{fs:16,t:'b'})],'1-3, 4-6, 2-5')]})}

/* 7 */{const C=46,v=(p,x,y,t,f,r)=>[B(p+'t',x,y,t,{w:C,h:C,n:'top'}),B(p+'f',x,y+C+4,f,{w:C,h:C,a:'front'}),B(p+'r',x+C+4,y+C+4,r,{w:C,h:C,n:'right'})];
const ring=[['front',2,215,176,{a:'front'}],['right',3,275,120,{a:'right'}],['back',5,215,64,{n:'back'}],['left',4,155,120,{a:'left'}]];
DGS.push({title:'Dice: do views se opposite face',H:320,code:['View 1: top 1, front 2, right 3','View 2: top 1, front 5, right 4','1 dono me top → 2, 3, 4, 5 sab 1 ke neighbours → 1 ↔ 6','Top ke around ek hi disha me: front → right → back → left','View 1: 2 → 3,  View 2: 5 → 4  ⇒  cycle 2, 3, 5, 4','Cycle me aamne-saamne: 2 ↔ 5, 3 ↔ 4'],steps:[
 S(0,[...v('a',30,36,1,2,3),L('va',78,180,'View 1',{fs:13,t:'b'})]),
 S(1,[...v('b',370,36,1,5,4),L('vb',418,180,'View 2',{fs:13,t:'b'})]),
 S(2,[P('at',{t:'hi'}),P('bt',{t:'hi'}),L('o16',260,280,'1 ↔ 6',{fs:18,t:'b'})],'1 ↔ 6'),
 S(3,[B('c1',215,120,1,{w:C,h:C,t:'hi'}),...ring.map(([n,val,x,y,o])=>B('r'+val,x,y,'',Object.assign({w:C,h:C,t:'gh'},o)))]),
 S(4,[P('r2',{v:2,t:''}),P('r3',{v:3,t:''}),P('r5',{v:5,t:''}),P('r4',{v:4,t:''})],'2, 3, 5, 4'),
 S(5,[P('r2',{t:'ok'}),P('r5',{t:'ok'}),P('r3',{t:'hi'}),P('r4',{t:'hi'}),L('o25',260,305,'2 ↔ 5   ·   3 ↔ 4',{fs:15,t:'b'})],'2-5, 3-4, 1-6')]})}

/* ===== Rotation & mirror ===== */
/* 8 */{const C=56,x0=180,y0=30,cx=c=>x0+c*C,cy=r=>y0+r*C;let sh=[['A',0,0],['B',1,0],['C',2,0],['D',2,1]];
const rot=()=>{sh=sh.map(([v,r,c])=>[v,c,2-r]);return sh.map(([v,r,c])=>P('s'+v,{x:cx(c)+3,y:cy(r)+3}))};
const g=[];for(let r=0;r<3;r++)for(let c=0;c<3;c++)g.push(B('g'+r+c,cx(c),cy(r),'',{w:C,h:C,t:'gh'}));
const r1=rot(),r2=rot(),r3=rot();
DGS.push({title:'90° clockwise rotation: (r, c) → (c, n−1−r)',H:250,code:['3 × 3 grid, L shape: A(0,0) B(1,0) C(2,0) D(2,1)','90° cw: A → (0,2), B → (0,1), C → (0,0), D → (1,0)','Phir 90° → total 180°: (r, c) → (2−r, 2−c)','Phir 90° → 270° cw = 90° anticlockwise'],steps:[
 S(0,[...g,...sh.map(([v,r,c])=>B('s'+v,cx(c)+3,cy(r)+3,v,{w:C-6,h:C-6,t:v==='A'?'hi':'ok'}))]),
 S(1,r1,'90°'),
 S(2,r2,'180°'),
 S(3,r3,'270°')]})}

/* 9 */{const C=40,Lx=40,Rx=300,y0=40;const fig=[['A',0,0],['B',0,1],['C',1,0],['D',2,0]];
const grid=(p,x)=>{const o=[];for(let r=0;r<3;r++)for(let c=0;c<3;c++)o.push(B(p+r+c,x+c*C,y0+r*C,'',{w:C,h:C,t:'gh'}));return o};
const put=(p,x,f,t)=>f.map(([v,r,c])=>B(p+v,x+c*C+2,y0+r*C+2,v,{w:C-4,h:C-4,t:t||'ok',fs:14}));
DGS.push({title:'Mirror image, water image = 180° rotation',H:290,code:['Vertical mirror: (r, c) → (r, 2−c)  left-right ulta','Horizontal mirror (water image): (r, c) → (2−r, c)','Dono ek ke baad ek = (2−r, 2−c) = 180° rotation','Ek mirror figure ka handedness ulta karta hai, rotation nahi'],steps:[
 S(0,[...grid('l',Lx),...put('f',Lx,fig),L('t0',Lx+60,y0-14,'original',{fs:13,t:'b'}),B('mir',230,y0,'',{w:4,h:120,t:'ro'}),L('tm',232,y0+140,'mirror',{fs:12})]),
 S(0,[...grid('r',Rx),...fig.map(([v,r,c])=>P('f'+v,{x:Rx+(2-c)*C+2,y:y0+r*C+2,t:'hi'})),L('t1',Rx+60,y0-14,'mirror image',{fs:13,t:'b'}),...put('o',Lx,fig,'fr')],'left-right ulta'),
 S(1,[...fig.map(([v,r,c])=>P('f'+v,{x:Rx+(2-c)*C+2,y:y0+(2-r)*C+2,t:'ok'})),P('t1',{s:'mirror + water image'})],'upar-neeche ulta'),
 S(2,[L('eq',260,215,'= original ka 180° rotation',{fs:14,t:'b'}),L('eq2',260,240,'(A upar-left se neeche-right gaya)',{fs:13})],'180°')]})}

/* 10 */DGS.push({title:'Clock ki mirror image',H:200,code:['Mirror time = 11:60 − actual time','3:40  →  11:60 − 3:40 = 8:20','Agar actual 12:xx ho toh 23:60 se ghatao'],steps:[
 S(0,[chp('a',40,80,'11:60',{w:90,h:40,fs:18}),L('mn',150,106,'−',{fs:22}),chp('b',170,80,'3:40',{w:90,h:40,fs:18,t:'hi'}),L('eq',280,106,'=',{fs:22})]),
 S(1,[chp('c',300,80,'8:20',{w:90,h:40,fs:18,t:'ok'})],'8:20'),
 S(1,[L('ck',260,170,'check: 3:40 + 8:20 = 12:00  (hamesha 12 banta hai)',{fs:14,t:'b'})],'8:20')]});

/* 11 */{const C=44,x0=150,y0=30;const sh=[[0,0],[1,1],[2,1],[3,3],[0,3]];const key=(r,c)=>'c'+r+c;
const has=new Set(sh.map(([r,c])=>r+','+c));const need=sh.map(([r,c])=>[r,3-c]).filter(([r,c])=>!has.has(r+','+c));
const g=[];for(let r=0;r<4;r++)for(let c=0;c<4;c++)g.push(B(key(r,c),x0+c*C,y0+r*C,'',{w:C,h:C,t:has.has(r+','+c)?'ro':''}));
DGS.push({title:'Line of symmetry ke liye kitne squares add karein',H:280,code:['Shaded: (0,0) (1,1) (2,1) (3,3) (0,3), line AB = beech ki vertical line','Har shaded (r, c) ka mirror (r, 3−c) bhi shaded hona chahiye','(0,0) ↔ (0,3) dono hain ✓','(1,1) → (1,2) chahiye, (2,1) → (2,2), (3,3) → (3,0)','Add = 3'],steps:[
 S(0,[...g.map(b=>has.has(b.k.slice(1,2)+','+b.k.slice(2))?Object.assign(b,{t:'hi'}):b),B('ab',x0+2*C-2,y0-12,'',{w:4,h:4*C+24,t:'ro'}),L('A',x0+2*C,y0-16,'A',{fs:13,t:'b'}),L('Bl',x0+2*C,y0+4*C+28,'B',{fs:13,t:'b'})]),
 S(1),
 S(2,[P(key(0,0),{t:'ok',m:'ok'}),P(key(0,3),{t:'ok',m:'ok'})]),
 S(3,need.map(([r,c])=>P(key(r,c),{t:'bad',m:'x'}))),
 S(4,need.map(([r,c])=>P(key(r,c),{t:'ok',m:null})),'3')]})}

/* ===== 2D → 3D, cubes ===== */
/* 12 */DGS.push({title:'GATE 2024: 54 × 4 sheet → cylinder vs cube',H:300,code:['Longer edges (54) jode → height h = 54','Circumference 2πr = 4 → r = 2/π','V_cyl = πr²h = π · 4/π² · 54 = 216/π','Cube area = sheet area: 6a² = 216 → a = 6, V = 216','Ratio = (216/π) / 216 = 1/π'],steps:[
 S(0,[B('sh',44,60,'',{w:432,h:32,t:'hi'}),K('k54',44,476,46,'54 cm',{t:'y'}),L('k4',36,81,'4',{an:'end',fs:14})]),
 S(0,[L('j1',260,118,'↑ ye do lambi edges jud ke tube ki seam banengi',{fs:13})]),
 S(1,[chp('r',40,160,'r = 2/π',{w:120,h:36})],'r = 2/π'),
 S(2,[chp('vc',180,160,'216/π',{w:120,h:36,t:'hi',n:'V cylinder'})],'216/π'),
 S(3,[chp('vq',320,160,'216',{w:120,h:36,t:'hi',n:'V cube'})],'216'),
 S(4,[L('ans',260,250,'ratio = 1/π',{fs:20,t:'ok'})],'1/π')]});

/* 13 */DGS.push({title:'GATE 2021: triangle ko ghumao → cone',H:290,code:['Square side 1 → diagonal se kaato → right triangle, legs 1, 1','Short edge (leg) ke around ghumao','Axis wala leg = height h = 1','Doosra leg = radius r = 1','V = ⅓ π r² h = π/3'],steps:[
 S(0,[...[0,1,2,3].flatMap(r=>[0,1,2,3].filter(c=>c<=r).map(c=>B('t'+r+c,140+c*40,40+r*40,'',{w:40,h:40,t:'fr'}))),L('lg',120,124,'1',{an:'end',fs:15}),L('lb',220,220,'1',{fs:15})]),
 S(1,[B('ax',136,30,'',{w:4,h:176,t:'bad'}),L('axl',130,24,'axis',{fs:12,t:'bad'})]),
 S(2,[chp('h',330,60,'h = 1',{w:110,h:36,t:'hi'})]),
 S(3,[chp('r',330,110,'r = 1',{w:110,h:36,t:'hi'})]),
 S(4,[chp('v',330,170,'V = π/3',{w:110,h:36,t:'ok'})],'π/3')]});

/* 14 */{const C=40,x0=40,y0=40;const g=[];for(let r=0;r<4;r++)for(let c=0;c<4;c++)g.push(B('g'+r+c,x0+c*C,y0+r*C,'',{w:C,h:C,t:r===0&&c===3?'hi':''}));
DGS.push({title:'GATE 2016: 4×4×4 cube ke corners nikaalo → area?',H:300,code:['Shuru: 6 faces × 16 = 96','Corner block: 3 faces bahar the → hatte hi −3','Uske peeche 3 naye faces khul gaye → +3','Har corner pe change 0 → area 96 hi'],steps:[
 S(0,[...g,L('f',x0+80,y0+186,'ek face (4 × 4)',{fs:13}),chp('A',320,60,'A = 96',{w:130,h:40,fs:17})]),
 S(1,[P('g03',{t:'bad',sh:1}),chp('m',300,130,'−3',{w:70,h:36,t:'bad'})],'−3'),
 S(2,[P('g03',{t:'gh'}),chp('p',390,130,'+3',{w:70,h:36,t:'ok'})],'+3'),
 S(3,[P('A',{t:'ok',v:'A = 96'}),L('x8',385,210,'8 corners × 0 = 0 change',{fs:14,t:'b'})],'96')]})}

/* 15 */{const q=(k,x,y)=>B(k,x,y,'',{w:90,h:90,t:'fr'});const pos=[[140,40],[230,40],[140,130],[230,130]];
DGS.push({title:'GATE 2024: 8 equal pieces, minimum straight cuts',H:320,code:['8 = 2 × 2 × 2','Cut 1 (vertical, left-right beech se) → 2','Cut 2 (vertical, aage-peeche beech se) → 4','Cut 3 (horizontal, upar-neeche beech se) → 8','Cuts = (2−1)+(2−1)+(2−1) = 3'],steps:[
 S(0,[...pos.map(([x,y],i)=>q('a'+i,x,y)),L('tv',230,26,'upar se (top view)',{fs:12})]),
 S(1,[P('a0',{x:130}),P('a2',{x:130}),P('a1',{x:240}),P('a3',{x:240}),chp('n',410,60,'2',{w:60,h:36})],'2'),
 S(2,[P('a0',{y:30}),P('a1',{y:30}),P('a2',{y:140}),P('a3',{y:140}),P('n',{v:'4'})],'4'),
 S(3,[...pos.map(([x,y],i)=>B('b'+i,(x<200?130:240)+10,(y<100?30:140)+10,'',{w:90,h:90,t:'hi'})),P('n',{v:'8',t:'ok'}),L('lay',230,300,'har piece ke neeche ek aur layer (horizontal cut)',{fs:13})],'8'),
 S(4,L('c3',440,130,'3 cuts',{fs:18,t:'ok'}),'3')]})}

/* 16 */{const c=22;const face=(p,ox,oy)=>{const o=[];for(let r=0;r<3;r++)for(let k=0;k<3;k++)o.push(B(p+r+k,ox+k*c,oy+r*c,'',{w:c,h:c,t:'hi'}));return o};
const F=[[1,0],[0,1],[1,1],[2,1],[3,1],[1,2]],W=3*c+4;const CX=335;
DGS.push({title:'GATE 2015: 3×3×3 cube, visible : hidden faces',H:260,code:['27 chhote cubes × 6 = 162 faces','Bahar dikhne wale = 6 faces × 9 = 54 (cube ka net)','Hidden = 162 − 54 = 108','54 : 108 = 1 : 2'],steps:[
 S(0,[chp('t',CX,40,'27 × 6 = 162',{w:140,h:36})]),
 S(1,[...F.flatMap(([a,b],i)=>face('f'+i+'_',20+a*W,24+b*W)),chp('v',CX,90,'visible 54',{w:140,h:36,t:'hi'})],'54'),
 S(2,[chp('h',CX,140,'hidden 108',{w:140,h:36,t:'fr'})],'108'),
 S(3,[L('r',405,215,'1 : 2',{fs:22,t:'ok'})],'1 : 2')]})}

/* 17 */{const c=24,G=30,ox=l=>20+l*(4*c+G),T=['gh','ok','hi','bad'],cnt=[0,0,0,0],els=[];
for(let l=0;l<4;l++)for(let r=0;r<4;r++)for(let k=0;k<4;k++){const f=[l,r,k].filter(v=>v===0||v===3).length;cnt[f]++;els.push(B(`p${l}${r}${k}`,ox(l)+k*c,60+r*c,f,{w:c,h:c,t:T[f],fs:12}))}
const sel=f=>els.map(e=>P(e.k,{dm:+e.v!==f}));
DGS.push({title:'Painted 4×4×4 cube: 3 / 2 / 1 / 0 faces',H:270,code:['4 layers (upar se neeche), har cell = kitne faces painted','3 faces: corners = 8','2 faces: edges = 12(n−2) = 24','1 face: face centres = 6(n−2)² = 24','0 faces: andar = (n−2)³ = 8   · total 64'],steps:[
 S(0,[...els,...[0,1,2,3].map(l=>L('l'+l,ox(l)+2*c,48,'layer '+(l+1),{fs:12}))]),
 S(1,sel(3),String(cnt[3])),
 S(2,sel(2),String(cnt[2])),
 S(3,sel(1),String(cnt[1])),
 S(4,sel(0),String(cnt[0])),
 S(4,els.map(e=>P(e.k,{dm:0})),'8 + 24 + 24 + 8 = 64')]})}

/* ===== Patterns & counting ===== */
/* 18 */{const C=46,x0=40,y0=30,key=(r,c)=>'q'+r+c;const g=[];for(let r=0;r<4;r++)for(let c=0;c<4;c++)g.push(B(key(r,c),x0+c*C,y0+r*C,'',{w:C,h:C}));
const blk=(k,r0,c0)=>{const o=[];for(let r=0;r<4;r++)for(let c=0;c<4;c++)o.push(P(key(r,c),{t:r>=r0&&r<r0+k&&c>=c0&&c<c0+k?'hi':''}));return o};
const tally=(k,n)=>chp('t'+k,300,30+(k-1)*44,k+'×'+k+' : '+n,{w:130,h:34});
DGS.push({title:'4 × 4 grid me kitne squares?',H:270,code:['1×1: 16','2×2: har direction me 3 positions → 3 × 3 = 9','3×3: 2 × 2 = 4','4×4: 1','Total = 1² + 2² + 3² + 4² = 30'],steps:[
 S(0,[...g,tally(1,16)]),
 S(1,[...blk(2,0,0)]),S(1,blk(2,0,1)),S(1,blk(2,0,2)),S(1,[...blk(2,2,2),tally(2,9)],'9'),
 S(2,[...blk(3,0,0),tally(3,4)],'4'),
 S(3,[...blk(4,0,0),tally(4,1)],'1'),
 S(4,[...blk(0,0,0),L('tot',365,225,'= 30',{fs:22,t:'ok'})],'30')]})}

/* 19 */{const n=3,cx=180,sz=56,pre='t';const all=triG(pre,n,cx,40,sz);
const up1=[],dn1=[];for(let i=0;i<n;i++)for(let j=0;j<=2*i;j++)(j%2?dn1:up1).push(tk(pre,i,j));
const big2=(i,u)=>[tk(pre,i,2*u),tk(pre,i+1,2*u),tk(pre,i+1,2*u+1),tk(pre,i+1,2*u+2)];
const hl=ks=>all.map(e=>P(e.k,{t:ks.includes(e.k)?'hd hi':'hd',dm:!ks.includes(e.k)}));
DGS.push({title:'Triangle 3 rows me: kitne triangles?',H:270,code:['Size 1, seedhe ▲: 1 + 2 + 3 = 6','Size 1, ulte ▼: 1 + 2 = 3','Size 2 (4 chhote): 3','Size 3 (poora): 1','Total = 13   (n = 1, 2, 3, 4 → 1, 5, 13, 27)'],steps:[
 S(0,all),
 S(0,hl(up1),'6'),
 S(1,hl(dn1),'3'),
 S(2,hl(big2(0,0)),'size 2: 1'),S(2,hl(big2(1,0)),'size 2: 2'),S(2,hl(big2(1,1)),'size 2: 3'),
 S(3,hl(all.map(e=>e.k)),'1'),
 S(4,[...all.map(e=>P(e.k,{t:'hd',dm:0})),L('tot',300,250,'6 + 3 + 3 + 1 = 13',{fs:17,t:'ok'})],'13')]})}

/* 20 */{const rows=[['triangle 60°',6,'360 ✓','ok'],['square 90°',4,'360 ✓','ok'],['hexagon 120°',3,'360 ✓','ok'],['pentagon 108°',3,'324, gap 36 ✗','bad'],['octagon 135°',2,'270, gap 90 ✗','bad']];
DGS.push({title:'Tiling: vertex pe angles ka sum 360 hona chahiye',H:330,code:['Regular polygon akela tile kare ⇔ interior angle 360 ko divide kare','Triangle, square, hexagon ✓','Pentagon (108), octagon (135) ✗','Rhombus: a + b = 180 → a + b + a + b = 360 ✓ (GATE 2023)','Circle: gaps hamesha ✗'],steps:[
 S(0,[]),
 ...rows.map(([nm,k,s,t],i)=>S(i<3?1:2,[L('n'+i,24,52+i*50,nm,{an:'start',fs:14,t:'b'}),...Array.from({length:k},(_,j)=>B('a'+i+'_'+j,140+j*34,32+i*50,'',{w:30,h:30,t:'fr'})),L('s'+i,360,52+i*50,s,{an:'start',fs:14,t:t})])),
 S(3,[L('rh',24,302,'rhombus: a + b + a + b = 360 ✓',{an:'start',fs:15,t:'ok'})]),
 S(4,[],'triangle, square, hexagon, rhombus')]})}

/* 21 */{const n=3,cx=180,sz=56,pre='h';const all=triG(pre,n,cx,40,sz);const corners=[tk(pre,0,0),tk(pre,2,0),tk(pre,2,4)];
DGS.push({title:'GATE 2021: triangle ke corners kaato → regular hexagon',H:270,code:['Har side 3 barabar hisson me → 9 chhote triangles','Regular hexagon = har corner ka 1 chhota triangle hatao','Bache 9 − 3 = 6','Hexagon : triangle = 6 : 9 = 2 : 3'],steps:[
 S(0,all),
 S(0,L('c9',420,110,'9 chhote',{fs:16,t:'b'})),
 S(1,corners.map(k=>P(k,{t:'bad',dm:1,sh:1}))),
 S(2,[P('c9',{s:'6 bache'})],'6'),
 S(3,L('r',420,170,'2 : 3',{fs:22,t:'ok'}),'2 : 3')]})}

/* 22 */{const n=2,cx=200,sz=80,pre='p';const all=triG(pre,n,cx,40,sz);
DGS.push({title:'GATE 2025: ST ∥ QR, beech ki height → area ratio',H:260,code:['Triangle PQR, S on PQ, T on PR, ST ∥ QR','ST height ke beech me → PST, PQR ka ½ scale','Area scale = (½)² = 1/4  → 4 chhote me 1','Trapezium SQRT = 3 chhote','PST : SQRT = 1 : 3'],steps:[
 S(0,[...all,L('P',cx,32,'P',{fs:14,t:'b'}),L('Q',cx-92,222,'Q',{fs:14,t:'b'}),L('R',cx+92,222,'R',{fs:14,t:'b'})]),
 S(1,[L('S',cx-58,128,'S',{fs:14,t:'b'}),L('T',cx+58,128,'T',{fs:14,t:'b'}),B('st',cx-50,122,'',{w:100,h:3,t:'bad'})]),
 S(2,P(tk(pre,0,0),{t:'hd hi'}),'PST = 1'),
 S(3,[0,1,2].map(j=>P(tk(pre,1,j),{t:'ok'})),'SQRT = 3'),
 S(4,L('r',420,130,'1 : 3',{fs:22,t:'ok'}),'1/3')]})}

/* ===== Day 7 revisit ===== */
const T9=(k,y,s,t,fs,x,an)=>L(k,x||260,y,s,{t:t||'b',fs:fs||14,an:an||'middle'});
const cir=(k,x,y,r,o)=>B(k,x-r,y-r,'',Object.assign({w:2*r,h:2*r,rx:r},o||{}));
/* 23 creases */{const x0=20,W=480,st=[S(0,B('s',x0,60,'',{w:W,h:90}),'32 cm width')];const nm=['','hi','ok','bad','gh','fr'];let tot=0;
 for(let k=1;k<=5;k++){const n=1<<(k-1);tot+=n;st.push(S(k<3?k-1:1,[[...Array(n)].map((_,i)=>B('l'+k+'_'+i,Math.round(x0+W*(2*i+1)/(2*n))-1,60,'',{w:2,h:90,rx:1,t:k===1?'ok':k%2?'ok':'bad'})),T9('m',190,`fold ${k}: ${n} naye creases, total ${tot}`)],`${tot}`))}
 st.push(S(3,[T9('m2',222,'2⁵ − 1 = 31 (32 strips ke beech)','ok',16)],'31'));
 DGS.push({title:'GATE 2023 EC: 5 folds → 31 creases',H:240,code:['fold 1: 1 crease','fold k: 2^(k−1) layers → utne naye creases','1 + 2 + 4 + 8 + 16','total = 2ᵏ − 1'],steps:st})}
/* 24 FO1 FO2 */{const s=8;DGS.push({title:'GATE 2024 EC: FO1 vs FO2 → 14 : 11',H:270,code:['24 × 16 dono sheets','A: axis ∥ long edge → 16 wali side aadhi','B: axis ∥ short edge → 24 wali side aadhi','perimeters 56 : 44 = 14 : 11'],steps:[
 S(0,[B('a',30,40,'',{w:24*s,h:16*s}),B('b',290,40,'',{w:24*s,h:16*s}),L('la',126,28,'A: 24 × 16',{t:'b'}),L('lb',386,28,'B: 24 × 16',{t:'b'})]),
 S(1,[P('a',{h:8*s,t:'hi'}),P('la',{s:'A: 24 × 8'})]),
 S(1,[P('a',{h:4*s}),P('la',{s:'A: 24 × 4'}),L('pa',126,200,'P = 2(24 + 4) = 56',{t:'ok'})],'56'),
 S(2,[P('b',{w:12*s,t:'hi'}),P('lb',{s:'B: 12 × 16'})]),
 S(2,[P('b',{w:6*s}),P('lb',{s:'B: 6 × 16'}),L('pb',386,200,'P = 2(6 + 16) = 44',{t:'ok'})],'44'),
 S(3,T9('r',244,'56 : 44 = 14 : 11 → (A)','ok',17),'14 : 11')]})}
/* 25 body diagonal */{const cx0=150,cy0=130,R=90,pt=(k)=>[cx0+R*Math.sin(Math.PI/3*k),cy0-R*Math.cos(Math.PI/3*k)],st=[];const nodes=o=>[0,1,2,3,4,5].map(k=>{const [x,y]=pt(k+(o||0));return cir('v'+k,Math.round(x),Math.round(y),13,{t:k%2?'fr':'hi',v:k%2?'':'●',fs:11})});
 DGS.push({title:'GATE 2024 CE: cube body diagonal pe → 120°',H:262,code:['body diagonal ke along dekho: hexagon outline','corner se 3 edges, har 120° pe','60°: upar wali edges neeche wali ki jagah ✗','120°: bilkul same ✓'],steps:[
 S(0,[cir('c',cx0,cy0,13,{t:'ok'}),nodes(0),[0,1,2,3,4,5].map(k=>A('h'+k,'v'+k,'v'+(k+1)%6,{st:1,c:'mu nm'}))]),
 S(1,[[0,2,4].map(k=>A('s'+k,'c','v'+k,{st:1,c:'y nm'})),T9('m',70,'3 edges: 0°, 120°, 240°','b',14,390)]),
 S(2,[nodes(1),T9('m1',110,'60°: edges badal gayi ✗','bad',14,390)]),
 S(3,[nodes(2),T9('m2',150,'120°: same view ✓','ok',14,390),T9('m3',200,'face axis 90°, edge axis 180°','b',13,390)],'120°')]})}
/* 26 XYZZ */{const ps=[[60,50],[160,50],[160,150],[60,150]],pl=(o)=>['P','Q','R','S'].map(n=>{const i=o.indexOf(n);return P(n,{x:ps[i][0],y:ps[i][1]})});
 DGS.push({title:'GATE 2022 EC: XYZZ = ZZZZ',H:260,code:['X: S-Q diagonal pe flip → P ↔ R','Y: P-R diagonal line pe flip → baaki do swap','XY = 180° rotation','+ ZZ (180°) = 360° = start'],steps:[
 S(0,[B('sq',82,70,'',{w:100,h:100,t:'gh'}),['P','Q','R','S'].map((n,i)=>B(n,ps[i][0],ps[i][1],n,{w:44,h:40,fs:16}))],'P Q R S'),
 S(0,[pl(['R','Q','P','S']),P('P',{t:'hi'}),P('R',{t:'hi'}),T9('m',70,'X: P ↔ R','b',15,370)]),
 S(1,[pl(['R','S','P','Q']),P('P',{t:''}),P('R',{t:''}),P('Q',{t:'hi'}),P('S',{t:'hi'}),P('m',{s:'Y: Q ↔ S'})]),
 S(2,[P('Q',{t:''}),P('S',{t:''}),P('m',{s:'XY = 180° rotation'})],'(2) XY'),
 S(3,[pl(['Q','R','S','P']),P('m',{s:'Z: 90° clockwise'})]),
 S(3,[pl(['P','Q','R','S']),['P','Q','R','S'].map(n=>P(n,{t:'ok'})),P('m',{s:'Z: phir 90° → start ✓',t:'ok'}),T9('m2',120,'ZZZZ = 360° = start','ok',15,370),T9('m3',220,'(1) aur (3) equivalent → (B)','ok',15)],'(B)')]})}
/* 27 4-fold */{const plus=(pre,x,y,dots)=>{const c=44;return [[0,-1,'t'],[1,0,'r'],[0,1,'b'],[-1,0,'l'],[0,0,'m']].map(([a,b,n])=>B(pre+n,x+a*c,y+b*c,'',{w:c,h:c,rx:2,t:'fr'})).concat(dots.map(([a,b],i)=>cir(pre+'d'+i,x+a*c,y+b*c,7,{t:'ok'})))};
 /* corner coords in cell units from the centre cell's top-left */
 const good=[[.82,-.82],[1.82,.82],[.18,1.82],[-.82,.18]],badd=[[.82,-.82],[1.82,.18],[.18,1.82],[-.82,.18]];
 DGS.push({title:'GATE 2025 CE: 4-fold rotational symmetry',H:270,code:['90° pe figure same dikhni chahiye','top arm ka right corner → right arm ka bottom corner','→ bottom ka left → left ka top','option B ke dots isi chakkar me hain'],steps:[
 S(0,[plus('a',110,100,badd),plus('b',360,100,good),L('la',132,40,'A',{t:'b',fs:16}),L('lb',382,40,'B',{t:'b',fs:16})]),
 S(1,[P('ad0',{t:'hi'}),P('bd0',{t:'hi'}),T9('m',226,'top arm ka dot 90° clockwise ghumao')]),
 S(1,[P('ad1',{t:'bad'}),P('bd1',{t:'hi'}),P('m',{s:'A: right arm pe dot galat corner pe ✗'})]),
 S(3,[[0,1,2,3].map(i=>P('bd'+i,{t:'ok'})),P('m',{s:'B: chaaron dots clockwise side pe ✓',t:'ok'})],'(B)')]})}
/* 28 shadow */DGS.push({title:'GATE 2023 IN: cylinder ki shadow',H:290,code:['axis beam ke along → circle (P)','axis tirchha → seedhi sides + gol ends (Q)','axis screen ke parallel → rectangle (R)','tirche seedhe ends (S): kabhi nahi'],steps:[
 S(0,[cir('p',80,90,42,{t:'ok'}),L('lp',80,160,'P ✓',{t:'ok'})]),
 S(1,[B('q',150,48,'',{w:130,h:84,rx:40,t:'ok'}),L('lq',215,160,'Q ✓',{t:'ok'})]),
 S(2,[B('r',310,48,'',{w:170,h:84,rx:2,t:'ok'}),L('lr',395,160,'R ✓',{t:'ok'})]),
 S(3,[T9('s',206,'S: parallelogram','bad',15),T9('s2',232,'end ka circle side se dekhne pe hi seedhi line dikhta hai,','b',13),T9('s3',252,'aur tab wo axis ke perpendicular hota hai','b',13),T9('s4',278,'S possible nahi → (D)','ok',15)],'(D)')]});
/* 29 tape */{const r=40,c=[[110,80],[190,80],[190,160],[110,160]];
 DGS.push({title:'GATE 2024 EC: 4 chalk-sticks pe tape = 10(4 + π)',H:250,code:['4 circles, r = 0.5','seedhe hisse: 4 × 2r = 4','4 corner arcs = ek poora circle = 2πr = π','length × width = (4 + π) × 10'],steps:[
 S(0,[c.map(([x,y],i)=>cir('c'+i,x,y,r))]),
 S(1,[B('tp',110,36,'',{w:80,h:4,rx:2,t:'hi'}),B('bt',110,200,'',{w:80,h:4,rx:2,t:'hi'}),B('lf',66,80,'',{w:4,h:80,rx:2,t:'hi'}),B('rt',230,80,'',{w:4,h:80,rx:2,t:'hi'}),T9('m',80,'4 seedhe hisse: 4 × 1 = 4','b',14,390)],'4'),
 S(2,[T9('m1',112,'4 arcs × 90° = 2π(0.5) = π','b',14,390)],'4 + π'),
 S(3,[T9('m2',156,'area = 10(4 + π)','ok',16,390),T9('m3',230,'3 rods: 6r + 2πr, 4 rods: 8r + 2πr')],'10(4 + π)')]})}
/* 30 seven rods */{const r=26,X0=130,Y0=120;DGS.push({title:'GATE 2024 CE: 7 rods container me → 7 : 2',H:250,code:['1 beech me, 6 around','diameter pe 3 circles: 2R = 6r','container 9πr², rods 7πr²','bhara : khaali = 7 : 2'],steps:[
 S(0,[cir('R',X0,Y0,78,{t:'gh'}),cir('c',X0,Y0,r,{t:'hi'}),[0,1,2,3,4,5].map(k=>cir('r'+k,Math.round(X0+2*r*Math.cos(Math.PI/3*k)),Math.round(Y0+2*r*Math.sin(Math.PI/3*k)),r))]),
 S(1,[P('r0',{t:'hi'}),P('r3',{t:'hi'}),T9('m',70,'R = 3r','b',16,380)]),
 S(2,[[1,2,4,5].map(k=>P('r'+k,{t:'hi'})),T9('m1',108,'9πr² − 7πr² = 2πr² khaali','b',14,380)]),
 S(3,[T9('m2',156,'7 : 2 → (B)','ok',20,380)],'7/2')]})}
/* 31 wire cube */{const p={0:[50,50],1:[230,50],2:[230,230],3:[50,230],4:[105,105],5:[175,105],6:[175,175],7:[105,175]};const E_=['01','12','23','30','45','56','67','74','04','15','26','37'],nm=e=>'e'+e;
 const t1=['01','12','23','30','04','45','56','67','74'];
 DGS.push({title:'GATE 2025 CE: cube ka wire frame, 3 cuts',H:280,code:['12 edges = 12 m → koi edge do baar nahi','8 corners, har ek pe 3 edges (odd)','odd corner = kisi tukde ka end → ≥ 8/2 = 4 tukde','4 tukde = 3 cuts'],steps:[
 S(0,[Object.keys(p).map(k=>cir('n'+k,p[k][0],p[k][1],11,{v:'3',fs:12})),E_.map(e=>A(nm(e),'n'+e[0],'n'+e[1],{st:1,c:'mu nm'}))],'cube ka graph'),
 S(1,[Object.keys(p).map(k=>P('n'+k,{t:'hi'})),T9('m',60,'sab 8 corners odd','b',14,390)]),
 S(2,[t1.map(e=>P(nm(e),{c:'ok nm'})),T9('m1',96,'tukda 1: 9 edges','ok',14,390)],'1'),
 S(2,[['15','26','37'].map(e=>P(nm(e),{c:'bad nm'})),T9('m2',126,'tukde 2, 3, 4: 1-1 edge','bad',14,390)],'4 tukde'),
 S(3,[T9('m3',180,'4 tukde → 3 cuts (A)','ok',17,390)],'3')]})}
/* 32 dice nets */{const N=[['I',[5,1,4,6,2,3],'1–6, 4–2, 5–3'],['II',[5,1,4,2,6,3],'1–2, 4–6, 5–3'],['III',[5,1,3,2,4,6],'1–2, 3–4, 5–6'],['IV',[5,1,4,6,3,2],'1–6, 4–3, 5–2']],c=30,pos=[[0,0],[1,0],[1,1],[1,2],[1,3],[2,3]];
 DGS.push({title:'GATE 2024 DA: dice ka sahi net',H:312,code:['views: {5,4,1}, {4,6,3}, {2,6,5}','4 ki line: 1st–3rd, 2nd–4th opposite; bache do opposite','opposite pair kisi view me saath → net out','sirf Net I bacha'],steps:[
 S(0,[N.map(([n,v],q)=>[L('l'+n,60+q*125,24,'Net '+n,{t:'b'}),pos.map(([x,y],i)=>B('c'+q+i,15+q*125+x*c,40+y*c,v[i],{w:c,h:c,rx:3,fs:14}))]),T9('v',190,'views: 5-4-1 · 4-6-3 · 2-6-5')]),
 S(1,N.map(([n,v,o],q)=>L('o'+n,60+q*125,222,o,{fs:12,t:'b'}))),
 S(2,[[1,2,3].map(q=>{const bad=[null,[4,6],[3,4],[4,3]][q];return pos.map((_,i)=>bad.includes(N[q][1][i])?P('c'+q+i,{t:'bad'}):null)}),T9('m',256,'II: 4, 6 view 2 me · III, IV: 3, 4 view 2 me ✗','bad',13)]),
 S(3,[pos.map((_,i)=>P('c0'+i,{t:'ok'})),T9('m2',290,'Net I: koi opposite pair saath nahi dikha ✓ (A)','ok',15)],'(A)')]})}
/* 33 net 2025 */{const c=46,q=(k,x,y,v)=>B(k,30+x*c,30+y*c,v,{w:c,h:c,rx:3,fs:18});
 DGS.push({title:'GATE 2025 Set 2: plus net → cube',H:280,code:['row: blank, △, blank, ▲ → △ opp ▲, blank opp blank','column: ● opp ○','△ front: upar ●, side me blank','top aur right dono blank nahi ho sakte'],steps:[
 S(0,[q('t',1,0,'●'),q('a',0,1,''),q('f',1,1,'△'),q('b',2,1,''),q('k',3,1,'▲'),q('o',1,2,'○')]),
 S(0,[P('f',{t:'hi'}),P('k',{t:'hi'}),T9('m',60,'△ ↔ ▲ opposite','b',14,390)]),
 S(1,[P('f',{t:''}),P('k',{t:''}),P('t',{t:'hi'}),P('o',{t:'hi'}),T9('m1',90,'● ↔ ○ opposite','b',14,390)]),
 S(2,[P('o',{t:''}),P('f',{t:'ok'}),P('t',{t:'ok'}),P('b',{t:'ok'}),T9('m2',120,'front △, top ●, right blank','ok',14,390)]),
 S(3,[T9('m3',210,'B, D: ▲ front ke saath ✗  ·  C: do blank saath ✗','bad',13),T9('m4',244,'answer (A)','ok',16)],'(A)')]})}
/* 34 clock */{const hand=(k,cx1,cy1,h,r,t)=>{const a=Math.PI*2*h/12;return cir(k,Math.round(cx1+r*Math.sin(a)),Math.round(cy1-r*Math.cos(a)),t==='h'?10:8,{t:t==='h'?'hi':'ok'})};const clk=(pre,x,h,m)=>[cir(pre+'f',x,120,72,{t:'gh'}),cir(pre+'c',x,120,4,{}),hand(pre+'h',x,120,h+m/60,34,'h'),hand(pre+'m',x,120,m/5,58,'m'),A(pre+'ah',pre+'c',pre+'h',{st:1,c:'y nm'}),A(pre+'am',pre+'c',pre+'m',{st:1,c:'ok nm'})];
 DGS.push({title:'GATE 2016 EC: mirror clock + 2 h 15 min',H:262,code:['mirror me 1:30 dikha','asal = 11:60 − 1:30 = 10:30','2 h 15 min pehle ki baat thi','10:30 + 2:15 = 12:45'],steps:[
 S(0,[clk('a',90,1,30),L('la',90,220,'mirror: 1:30',{t:'b'})]),
 S(1,[clk('b',260,10,30),L('lb',260,220,'asal: 10:30',{t:'b'})],'10:30'),
 S(2,[clk('d',430,12,45),L('ld',430,220,'ab: 12:45',{t:'ok'})],'12:45'),
 S(3,[T9('m',252,'answer (D) 12:45','ok',16)],'(D)')]})}
/* 35 cone */DGS.push({title:'GATE 2015 EC: 90% sector → cone, r/h ≈ 2.06',H:270,code:['sheet ka radius = slant height l = 30','bachi arc 0.9·2π·30 = 2πr → r = 27','h = √(30² − 27²) = √171 ≈ 13.08','r/h = 27/13.08 ≈ 2.06'],steps:[
 S(0,[cir('s',100,110,76,{t:'fr',v:'90%',fs:18}),L('l1',100,212,'R = 30, arc = 54π',{t:'b'})]),
 S(1,[B('A0',250,60,'apex',{w:54,h:26,fs:12,t:'hd'}),B('O',262,170,'O',{w:30,h:26,fs:13,t:'hd'}),B('E',450,170,'edge',{w:50,h:26,fs:12,t:'hd'}),A('r','O','E',{hz:1,c:'y nm'}),L('lr',370,206,'r = 27',{t:'b'})],'r = 27'),
 S(2,[A('hh','A0','O',{v:1,c:'ok nm'}),A('ll','A0','E',{st:1,c:'mu nm'}),L('lh',262,132,'h ≈ 13.08',{an:'end',t:'ok',fs:13}),L('l2',396,108,'l = 30',{t:'b'})],'h ≈ 13.08'),
 S(3,[T9('m',250,'27 / 13.08 ≈ 2.06','ok',17)],'2.06')]});
/* 36 symmetry grid */{const G0=['a##b','#cd#','efgh','#i##','j##k'],c=38,k=(r,q)=>'g'+r+q;
 DGS.push({title:'GATE 2023 CE: do lines of symmetry ke liye c, d, i',H:262,code:['# = pehle se kaala','vertical line: columns 1–4, 2–3 mirror → i','horizontal line: rows 1–5, 2–4 mirror → c, d','minimum 3 boxes'],steps:[
 S(0,[G0.map((r,i)=>[...r].map((z,j)=>B(k(i,j),60+j*c,24+i*c,z==='#'?'':z,{w:c,h:c,rx:2,fs:14,t:z==='#'?'hi':''})))]),
 S(1,[B('vl',60+2*c-1,14,'',{w:2,h:5*c+20,rx:1,t:'ok'}),P(k(3,1),{t:'ok'}),P(k(3,2),{s:1}),T9('m',70,'i ka mirror kaala → i','b',14,380)],'i'),
 S(2,[P(k(3,2),{s:0}),B('hl',50,24+2.5*c-1,'',{w:4*c+20,h:2,rx:1,t:'bad'}),P(k(1,1),{t:'ok'}),P(k(1,2),{t:'ok'}),T9('m1',110,'row 4 full → row 2: c, d','b',14,380)],'c, d, i'),
 S(3,[T9('m2',160,'answer (B) c, d, i','ok',16,380)],'(B)')]})}
/* 37 lattice */{const g=70,p=(i,j)=>[70+i*g,50+j*g];
 DGS.push({title:'GATE 2025 EE: nearest 1, next nearest √2',H:262,code:['centres har integer point pe','nearest: ek coordinate me 1 → x = 1','next: do coordinates me 1 → y = √2','y/x = √2 → option (C)'],steps:[
 S(0,[[0,1,2].flatMap(i=>[0,1,2].map(j=>cir('n'+i+j,...p(i,j),18,{t:i===1&&j===1?'hi':''}))),T9('h',240,'ek layer (n fixed)','b',13,140)]),
 S(1,[['01','21','10','12'].map(k=>P('n'+k,{t:'ok'})),A('a','n11','n21',{st:1,c:'ok'}),T9('m',70,'x = 1 (6 aise, 3-D me)','ok',14,390)]),
 S(2,[['00','20','02','22'].map(k=>P('n'+k,{t:'bad'})),A('b','n11','n20',{st:1,c:'bad'}),T9('m1',106,'y = √(1² + 1²) = √2','bad',14,390)]),
 S(3,[T9('m2',156,'y/x = √2','ok',20,390)],'√2')]})}

BVD.add("ga-spatial",[["Paper folding", 0, 4], ["Cube net & dice", 4, 7], ["Rotation & mirror", 7, 11], ["2D → 3D, cubes", 11, 17], ["Patterns & counting", 17, 22], ["Day 7 revisit", 22, 37]],DGS);
})(BVD.h);
