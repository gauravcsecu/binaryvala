/* Binary Vala demo engine: steps -> keyed SVG scene with transitions */
const NS='http://www.w3.org/2000/svg';
const el=(t,a={})=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);return e};
const B=(k,x,y,v,o)=>Object.assign({T:'b',k,x,y,v,w:56,h:40},o);
const A=(k,f,t,o)=>Object.assign({T:'a',k,f,t},o);
const L=(k,x,y,s,o)=>Object.assign({T:'l',k,x,y,s},o);
const G=(k,x,y,w,h,s,o)=>Object.assign({T:'g',k,x,y,w,h,s},o);
const K=(k,x1,x2,y,s,o)=>Object.assign({T:'k',k,x1,x2,y,s},o);
const P=(k,o)=>Object.assign({k},o);
const X=(...ks)=>ks.map(k=>({k,del:1}));
const S=(l,e,o)=>({l,e:[e].flat(Infinity).filter(Boolean),o});
const row=(pre,x,y,vals,o={})=>vals.map((v,i)=>B(pre+i,x+i*(o.gap||64),y,v,{w:o.w||56,h:o.h||40,a:o.a0!=null?String(o.a0+i*(o.st||4)):'',n:o.nm?o.nm+'['+i+']':(o.names?o.names[i]:''),t:o.t}));

function build(d){let cur={},o='';const out=[];
 for(const s of d.steps){const nx={};
  for(const k in cur){const e={...cur[k]};delete e.sh;delete e.pl;nx[k]=e}
  for(const e of s.e){if(e.del){delete nx[e.k];continue}nx[e.k]=Object.assign({},nx[e.k]||{},e)}
  if(s.o!==undefined)o=s.o;out.push({els:nx,l:s.l,o});cur=nx}
 return out}

const Stage={sv:null,nodes:new Map(),L:{},
 mount(host,H){host.innerHTML='';const sv=el('svg',{viewBox:`0 0 520 ${H}`,role:'img'});
  ['g','k','a','b','l'].forEach(id=>{const g=el('g');sv.append(g);this.L[id]=g});host.append(sv);this.sv=sv;this.nodes=new Map()},
 render(sc){const E=sc.els,N=this.nodes;
  for(const [k,n] of N)if(!E[k]){N.delete(k);const g=n.g;g.classList.add('gone');setTimeout(()=>g.remove(),360)}
  const ord='gkbla';
  Object.values(E).sort((a,b)=>ord.indexOf(a.T)-ord.indexOf(b.T)).forEach(e=>{let n=N.get(e.k);
   if(n&&n.T!==e.T){n.g.remove();n=null}
   if(!n){n=MK[e.T](e,this.L);n.T=e.T;n.fresh=1;N.set(e.k,n)}
   UP[e.T](n,e,E);n.fresh=0})}};

/* text with raised powers (window.BVpw comes from index.html): n^(n−2) → tspans */
function tx(e,s){s=String(s==null?'':s);if(e._s===s)return;e._s=s;const m=window.BVpw&&s.includes('^')?window.BVpw(s,'\u0001','\u0002'):s;if(m===s){e.textContent=s;return}
 e.textContent='';const fs=parseFloat(getComputedStyle(e).fontSize)||14;let d=0,y=0,b='';
 const put=()=>{if(!b)return;const t=el('tspan'),u=d?-fs*.36*(d>1?1.45:1):0;t.textContent=b;t.setAttribute('dy',(u-y).toFixed(1));if(d)t.style.fontSize=(fs*(d>1?.6:.72)).toFixed(1)+'px';e.append(t);y=u;b=''};
 for(const c of m)if(c==='\u0001'){put();d++}else if(c==='\u0002'){put();d--}else b+=c;
 put()}
function retrig(n,c){n.classList.remove('pulse','shake','flash');void n.getBoundingClientRect();n.classList.add(c);n.addEventListener('animationend',()=>n.classList.remove(c),{once:true})}
function lockG(){const g=el('g',{class:'lk'});g.append(el('circle',{r:10}),el('path',{d:'M-3.2 -1.5v-2.6a3.2 3.2 0 0 1 6.4 0v2.6'}),el('rect',{x:-4.8,y:-1.6,width:9.6,height:7,rx:1.6}));g.style.display='none';return g}
const cx=o=>o.x+(o.w||56)/2,cy=o=>o.y+(o.h||40)/2,bw=o=>o.w||56,bh=o=>o.h||40;
const topPad=o=>o.n&&o.ns!=='l'?20:7,botPad=o=>o.a?21:7;

const MK={
 b(e,Ly){const g=el('g',{class:'bx'}),i=el('g',{class:'in'}),r=el('rect',{rx:9}),v=el('text',{class:'v'}),n=el('text',{class:'n'}),a=el('text',{class:'ad'}),lk=lockG(),mk=el('g',{class:'mk'});
  mk.append(el('circle',{r:9.5}),el('path'));mk.style.display='none';i.append(r,v,n,a,lk,mk);g.append(i);g.style.transform=`translate(${e.x}px,${e.y}px)`;Ly.b.append(g);return{g,i,r,v,n,a,lk,mk}},
 a(e,Ly){const g=el('g',{class:'ar'}),p=el('path'),lk=lockG();g.append(p,lk);Ly.a.append(g);return{g,p,lk}},
 g(e,Ly){const g=el('g',{class:'rg'}),r=el('rect',{rx:14}),t=el('text');g.append(r,t);g.style.transform=`translate(${e.x}px,${e.y}px)`;Ly.g.append(g);return{g,r,t}},
 k(e,Ly){const g=el('g',{class:'bk2'}),p=el('path'),t=el('text');g.append(p,t);Ly.k.append(g);return{g,p,t}},
 l(e,Ly){const g=el('text',{class:'lb'});Ly.l.append(g);return{g}}};

const UP={
 b(N,e){const w=bw(e),h=bh(e);N.g.style.transform=`translate(${e.x}px,${e.y}px)`;
  N.r.setAttribute('rx',e.rx||9);N.r.setAttribute('width',w);N.r.setAttribute('height',h);
  N.v.setAttribute('x',w/2);N.v.setAttribute('y',h/2);if(e.fs)N.v.style.fontSize=e.fs+'px';else N.v.style.fontSize='';
  const val=e.v==null?'':String(e.v);if(!N.fresh&&N.v._s!==val)retrig(N.i,'pulse');tx(N.v,val);
  if(e.ns==='l'){N.n.setAttribute('x',-9);N.n.setAttribute('y',h/2+4);N.n.setAttribute('text-anchor','end')}else{N.n.setAttribute('x',w/2);N.n.setAttribute('y',-9);N.n.setAttribute('text-anchor','middle')}
  tx(N.n,e.n||'');N.a.setAttribute('x',w/2);N.a.setAttribute('y',h+15);tx(N.a,e.a||'');
  N.g.setAttribute('class','bx '+(e.t||'')+(e.s?' sel':'')+(e.dm?' dim':'')+(N.fresh?' new':''));
  if(N.fresh)setTimeout(()=>N.g.classList.remove('new'),550);
  N.lk.style.display=e.lk?'':'none';N.lk.setAttribute('transform',`translate(${e.lkx??-2},-2)`);
  if(e.m){N.mk.style.display='';N.mk.setAttribute('class','mk '+e.m);N.mk.setAttribute('transform',`translate(${w+1},-1)`);N.mk.lastChild.setAttribute('d',e.m==='ok'?'M-4 0.5l2.8 2.8 5-5.6':'M-3.4 -3.4l6.8 6.8M3.4 -3.4l-6.8 6.8')}else N.mk.style.display='none';
  if(e.sh)retrig(N.i,'shake')},
 a(N,e,E){const a=E[e.f],b=E[e.t];if(!a||!b){N.g.style.display='none';N.d='';return}N.g.style.display='';
  const d=apath(a,b,e);N.g.setAttribute('class','ar '+(e.c||''));N.p.setAttribute('marker-end',`url(#m-${e.c||'ink'})`);
  if(d!==N.d){N.d=d;N.p.setAttribute('d',d);draw(N.p,e.ds)}else N.p.style.strokeDasharray=e.ds?'5 5':'';
  if(e.lk){const L=N.p.getTotalLength(),pt=N.p.getPointAtLength(L*(e.lkp||.5));N.lk.style.display='';N.lk.setAttribute('transform',`translate(${pt.x},${pt.y})`)}else N.lk.style.display='none';
  if(e.pl)retrig(N.g,'flash')},
 g(N,e){N.g.style.transform=`translate(${e.x}px,${e.y}px)`;N.r.setAttribute('width',e.w);N.r.setAttribute('height',e.h);N.t.setAttribute('x',12);N.t.setAttribute('y',e.lt?16:e.h-10);tx(N.t,e.s||'');N.g.setAttribute('class','rg '+(e.t||''))},
 k(N,e){const dir=e.up?-1:1,y=e.y;const d=`M${e.x1} ${y+6*dir}V${y}H${e.x2}V${y+6*dir}`;if(N.d&&N.d!==d)retrig(N.g,'pulse');N.d=d;N.p.setAttribute('d',d);
  N.t.setAttribute('x',(e.x1+e.x2)/2);N.t.setAttribute('y',dir>0?y-7:y+17);tx(N.t,e.s||'');N.g.setAttribute('class','bk2 '+(e.t||''))},
 l(N,e){const g=N.g;g.setAttribute('x',e.x);g.setAttribute('y',e.y);g.setAttribute('text-anchor',e.an||'middle');g.setAttribute('class','lb '+(e.t||''));if(e.fs)g.style.fontSize=e.fs+'px';tx(g,e.s)}};

function apath(a,b,e){
 /* e.st: straight edge between node centres (graphs); e.bd bends it (px), e.c without marker needs no gap */
 if(e.st){const ax=cx(a),ay=cy(a),bx=cx(b),by=cy(b),D=Math.hypot(bx-ax,by-ay)||1,ux=(bx-ax)/D,uy=(by-ay)/D,bd=e.bd||0,
   ra=bh(a)/2+1,rb=bh(b)/2+(/nm/.test(e.c||'')?1:4),k=bd/D*1.6,x1=ax+(ux-uy*k)*ra,y1=ay+(uy+ux*k)*ra,x2=bx-(ux+uy*k)*rb,y2=by-(uy-ux*k)*rb;
   return `M${x1} ${y1}Q${(ax+bx)/2-uy*bd} ${(ay+by)/2+ux*bd} ${x2} ${y2}`}
 if(e.arc){const x1=cx(a)+(e.ox||0),y1=a.y-(a.n&&a.ns!=='l'?18:0),x2=cx(b)+(e.tx||0),y2=b.y-topPad(b),top=Math.min(y1,y2)-e.arc;return `M${x1} ${y1}C${x1} ${top} ${x2} ${top} ${x2} ${y2}`}
 if(e.arcd){const x1=cx(a)+(e.ox||0),y1=a.y+bh(a)+(a.a?18:0),x2=cx(b)+(e.tx||0),y2=b.y+bh(b)+botPad(b),bot=Math.max(y1,y2)+e.arcd;return `M${x1} ${y1}C${x1} ${bot} ${x2} ${bot} ${x2} ${y2}`}
 const dx=cx(b)-cx(a),dy=cy(b)-cy(a),vert=e.v||(!e.hz&&Math.abs(dy)>Math.abs(dx)*.5);
 if(vert){const s=dy>0?1:-1,x1=cx(a)+(e.ox||0),y1=s>0?a.y+bh(a)+(a.a?18:0):a.y-(a.n&&a.ns!=='l'?18:0),x2=cx(b)+(e.tx||0),y2=s>0?b.y-topPad(b):b.y+bh(b)+botPad(b),m=(y2-y1)/2;return `M${x1} ${y1}C${x1} ${y1+m} ${x2} ${y2-m} ${x2} ${y2}`}
 const s=dx>0?1:-1,x1=s>0?a.x+bw(a):a.x,y1=cy(a)+(e.oy||0),x2=s>0?b.x-7:b.x+bw(b)+7,y2=cy(b)+(e.ty||0),m=(x2-x1)/2;return `M${x1} ${y1}C${x1+m} ${y1} ${x2-m} ${y2} ${x2} ${y2}`}

function draw(p,ds){let L=0;try{L=p.getTotalLength()}catch(x){}if(!L)return;p.style.transition='none';p.style.strokeDasharray=L;p.style.strokeDashoffset=L;p.getBoundingClientRect();
 p.style.transition='stroke-dashoffset .6s cubic-bezier(.2,.8,.2,1)';p.style.strokeDashoffset=0;clearTimeout(p._t);p._t=setTimeout(()=>{p.style.transition='';p.style.strokeDasharray=ds?'5 5':'';p.style.strokeDashoffset=''},650)}

/* truth tables */
const tf=v=>v?'T':'F';
function TT(vars,cols,o={}){const n=vars.length,R=1<<n;
 const rows=[...Array(R)].map((_,r)=>Object.fromEntries(vars.map((v,i)=>[v,!((r>>(n-1-i))&1)])));
 const all=[...vars.map(v=>[v,e=>e[v]]),...cols];
 const cw=all.map(([lab],c)=>c<n?40:Math.max(o.min||48,[...lab].length*9+18)),gap=o.gap||6,tw=cw.reduce((a,b)=>a+b,0)+gap*(all.length-1);
 let x=Math.round((520-tw)/2);const xs=cw.map(w=>{const r=x;x+=w+gap;return r});
 const y0=o.y0||16,rh=o.rh||(R>4?30:36),ch=rh-5;
 const val=(c,r)=>!!all[c][1](rows[r]),k=(c,r)=>`c${c}_${r}`,yr=r=>y0+38+r*rh;
 const cell=(c,r)=>B(k(c,r),xs[c],yr(r),tf(val(c,r)),{w:cw[c],h:ch,t:val(c,r)?'T':'F'});
 const head=c=>B(`h${c}`,xs[c],y0,all[c][0],{w:cw[c],h:30,t:'hd'});
 const R_=[...Array(R).keys()];
 const steps=[S(0,vars.map((_,c)=>[head(c),R_.map(r=>cell(c,r))]))];
 cols.forEach((_,j)=>{const c=n+j;steps.push(S(o.line?o.line(j):0,[head(c),R_.map(r=>cell(c,r))]))});
 const api={n,R,R_,rows,all,xs,cw,val,k,yr,bottom:yr(R),
  col:(c,p)=>R_.map(r=>P(k(c,r),p)),rowp:(r,p)=>all.map((_,c)=>P(k(c,r),p))};
 return {steps,api,H:yr(R)+(o.pad??24)}}

function VALID(title,vars,prem,conc,code){const t=TT(vars,[...prem,conc]),a=t.api,np=prem.length;
 const pc=prem.map((_,i)=>a.n+i),cc=a.n+np;
 const live=a.R_.filter(r=>pc.every(c=>a.val(c,r))),dead=a.R_.filter(r=>!live.includes(r)),bad=live.filter(r=>!a.val(cc,r));
 return {title,code:[code],H:t.H,steps:[...t.steps,
  S(0,[pc.map(c=>P('h'+c,{t:'hd hi'})),dead.map(r=>a.rowp(r,{dm:1}))]),
  S(0,live.map(r=>pc.map(c=>P(a.k(c,r),{s:1})))),
  S(0,[P('h'+cc,{t:'hd hi'}),live.map(r=>P(a.k(cc,r),{s:1,m:a.val(cc,r)?'ok':'x',sh:!a.val(cc,r)}))],bad.length?'invalid':'valid')]}}
