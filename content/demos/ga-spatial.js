/* demos for ga-spatial */
(function({S,B,A,L,G,K,P,X,row,TT,VALID,tf}){
/* groups: [["Paper folding",0,4],["Cube net & dice",4,7],["Rotation & mirror",7,11],["2D → 3D, cubes",11,17],["Patterns & counting",17,22]] */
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

BVD.add("ga-spatial",[["Paper folding", 0, 4], ["Cube net & dice", 4, 7], ["Rotation & mirror", 7, 11], ["2D → 3D, cubes", 11, 17], ["Patterns & counting", 17, 22]],DGS);
})(BVD.h);
