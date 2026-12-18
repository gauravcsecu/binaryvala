/* Binary Vala demo engine + player. Loaded only when a Demo tab opens. Topic files: content/demos/<topic>.js */
(function(){
if(window.BVD)return;
/* Binary Vala demo engine: steps -> keyed SVG scene with transitions */
const NS='http://www.w3.org/2000/svg';
const pc=s=>String(s||'').split(/\s+/).filter(Boolean).map(x=>'d-'+x).join(' ');
const el=(t,a={})=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,k==='class'?pc(a[k]):a[k]);return e};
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
 mount(host,H){host.innerHTML='';const sv=el('svg',{viewBox:`0 0 520 ${H}`,role:'img'});sv.innerHTML='<defs><marker id="m-ink" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#0b0f19"/></marker><marker id="m-y" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#d9a300"/></marker><marker id="m-ok" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#11905c"/></marker><marker id="m-bad" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#e0115f"/></marker><marker id="m-mu" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#c3c8d3"/></marker></defs>';
  ['g','k','a','b','l'].forEach(id=>{const g=el('g');sv.append(g);this.L[id]=g});host.append(sv);this.sv=sv;this.nodes=new Map()},
 render(sc){const E=sc.els,N=this.nodes;
  for(const [k,n] of N)if(!E[k]){N.delete(k);const g=n.g;g.classList.add('d-gone');setTimeout(()=>g.remove(),360)}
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
function retrig(n,c){n.classList.remove('d-pulse','d-shake','d-flash');void n.getBoundingClientRect();n.classList.add(c);n.addEventListener('animationend',()=>n.classList.remove(c),{once:true})}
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
  const val=e.v==null?'':String(e.v);if(!N.fresh&&N.v._s!==val)retrig(N.i,'d-pulse');tx(N.v,val);
  if(e.ns==='l'){N.n.setAttribute('x',-9);N.n.setAttribute('y',h/2+4);N.n.setAttribute('text-anchor','end')}else{N.n.setAttribute('x',w/2);N.n.setAttribute('y',-9);N.n.setAttribute('text-anchor','middle')}
  tx(N.n,e.n||'');N.a.setAttribute('x',w/2);N.a.setAttribute('y',h+15);tx(N.a,e.a||'');
  N.g.setAttribute('class',pc('bx '+(e.t||'')+(e.s?' sel':'')+(e.dm?' dim':'')+(N.fresh?' new':'')));
  if(N.fresh)setTimeout(()=>N.g.classList.remove('d-new'),550);
  N.lk.style.display=e.lk?'':'none';N.lk.setAttribute('transform',`translate(${e.lkx??-2},-2)`);
  if(e.m){N.mk.style.display='';N.mk.setAttribute('class',pc('mk '+e.m));N.mk.setAttribute('transform',`translate(${w+1},-1)`);N.mk.lastChild.setAttribute('d',e.m==='ok'?'M-4 0.5l2.8 2.8 5-5.6':'M-3.4 -3.4l6.8 6.8M3.4 -3.4l-6.8 6.8')}else N.mk.style.display='none';
  if(e.sh)retrig(N.i,'d-shake')},
 a(N,e,E){const a=E[e.f],b=E[e.t];if(!a||!b){N.g.style.display='none';N.d='';return}N.g.style.display='';
  const d=apath(a,b,e);N.g.setAttribute('class',pc('ar '+(e.c||'')));N.p.setAttribute('marker-end',`url(#m-${e.c||'ink'})`);
  if(d!==N.d){N.d=d;N.p.setAttribute('d',d);draw(N.p,e.ds)}else N.p.style.strokeDasharray=e.ds?'5 5':'';
  if(e.lk){const L=N.p.getTotalLength(),pt=N.p.getPointAtLength(L*(e.lkp||.5));N.lk.style.display='';N.lk.setAttribute('transform',`translate(${pt.x},${pt.y})`)}else N.lk.style.display='none';
  if(e.pl)retrig(N.g,'d-flash')},
 g(N,e){N.g.style.transform=`translate(${e.x}px,${e.y}px)`;N.r.setAttribute('width',e.w);N.r.setAttribute('height',e.h);N.t.setAttribute('x',12);N.t.setAttribute('y',e.lt?16:e.h-10);tx(N.t,e.s||'');N.g.setAttribute('class',pc('rg '+(e.t||'')))},
 k(N,e){const dir=e.up?-1:1,y=e.y;const d=`M${e.x1} ${y+6*dir}V${y}H${e.x2}V${y+6*dir}`;if(N.d&&N.d!==d)retrig(N.g,'d-pulse');N.d=d;N.p.setAttribute('d',d);
  N.t.setAttribute('x',(e.x1+e.x2)/2);N.t.setAttribute('y',dir>0?y-7:y+17);tx(N.t,e.s||'');N.g.setAttribute('class',pc('bk2 '+(e.t||'')))},
 l(N,e){const g=N.g;g.setAttribute('x',e.x);g.setAttribute('y',e.y);g.setAttribute('text-anchor',e.an||'middle');g.setAttribute('class',pc('lb '+(e.t||'')));if(e.fs)g.style.fontSize=e.fs+'px';tx(g,e.s)}};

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

/* player UI (runs inside the BVD closure) */
const pw=s=>window.BVpw?window.BVpw(s):s;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let seen={};try{seen=JSON.parse(localStorage.getItem('bv.demoseen')||'{}')}catch(e){}
const markSeen=(t,i)=>{seen[t+'#'+i]=1;try{localStorage.setItem('bv.demoseen',JSON.stringify(seen))}catch(e){}};
const ico={back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',next:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>',
 play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l12.5-7.5z"/></svg>',pause:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4.5" width="4" height="15" rx="1"/><rect x="14" y="4.5" width="4" height="15" rx="1"/></svg>',
 reset:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>'};
const D={host:null,id:null,i:-1,k:0,sc:[],timer:null,speed:1};
const q=s=>D.host&&D.host.querySelector(s);

function listView(){stop();D.i=-1;const T=BVD.T[D.id];
 D.host.innerHTML=`<div class="d-root">${T.groups.map(([g,a,b])=>`<div class="d-grp">${esc(g)}</div><div class="d-dg">${T.list.slice(a,b).map((d,j)=>{const i=a+j;return `<button class="d-dt ${seen[D.id+'#'+i]?'d-seen':''}" data-dopen="${i}"><b>${i+1}</b><span>${pw(esc(d.title))}</span></button>`}).join('')}</div>`).join('')}</div>`}

function playerView(i){stop();const T=BVD.T[D.id],d=T.list[i];D.i=i;D.k=0;D.sc=build(d);markSeen(D.id,i);
 D.host.innerHTML=`<div class="d-root"><div class="d-ph"><button class="d-bk" data-dlist>‹ Sab demos</button><em>${i+1} / ${T.list.length}</em></div>
 <h2 class="d-ttl">${pw(esc(d.title))}</h2>
 <div class="d-code">${d.code.map(l=>`<div>${pw(esc(l))||' '}</div>`).join('')}</div>
 <div class="d-stage"></div>
 <div class="d-op"><small>Output</small><code></code></div>
 <div class="d-dots">${D.sc.map(()=>'<i></i>').join('')}</div>
 <div class="d-ctl"><button class="d-btn d-g" data-dstep="-1" aria-label="Back">${ico.back}</button><button class="d-btn" data-dplay>${ico.play}<span>Play</span></button><button class="d-btn d-g" data-dstep="1" aria-label="Next">${ico.next}</button><button class="d-btn d-g" data-dreset aria-label="Reset">${ico.reset}</button>
 <div class="d-seg">${[.5,1,2].map(s=>`<button class="${s===D.speed?'d-on':''}" data-dspd="${s}">${s}×</button>`).join('')}</div></div>
 <div class="d-nxt"><button class="d-btn d-g" data-dgo="${i-1}" ${i?'':'disabled'}>‹ Pichla</button><button class="d-btn d-g" data-dgo="${i+1}" ${i<T.list.length-1?'':'disabled'}>Agla demo ›</button></div></div>`;
 Stage.mount(q('.d-stage'),d.H||300);show(0);setTimeout(()=>{if(q('.d-stage')&&D.i===i&&D.k===0)play()},450)}

function show(k){D.k=k;const sc=D.sc[k];Stage.render(sc);
 [...q('.d-code').children].forEach((n,j)=>n.classList.toggle('d-on',[].concat(sc.l).includes(j)));
 q('.d-op code').innerHTML=pw(esc(sc.o||''));[...q('.d-dots').children].forEach((n,j)=>n.className=j<k?'d-d':j===k?'d-c':'');
 q('[data-dstep="-1"]').disabled=k===0;q('[data-dstep="1"]').disabled=k===D.sc.length-1;
 if(k===D.sc.length-1)stop()}
function play(){if(D.k>=D.sc.length-1)show(0);clearInterval(D.timer);D.timer=setInterval(()=>{if(!q('.d-stage')||!q('.d-stage').isConnected){stop();return}if(D.k<D.sc.length-1)show(D.k+1);else stop()},1700/D.speed);setPlay(1)}
function stop(){clearInterval(D.timer);D.timer=null;setPlay(0)}
function setPlay(on){const b=q('[data-dplay]');if(b)b.innerHTML=on?ico.pause+'<span>Pause</span>':ico.play+'<span>Play</span>'}

function onClick(e){const b=e.target.closest('button');if(!b||!D.host.contains(b)||b.disabled)return;const d=b.dataset;
 if(d.dopen!==undefined){playerView(+d.dopen);D.host.scrollIntoView({block:'start',behavior:'smooth'});return}
 if(d.dlist!==undefined){listView();return}
 if(d.dgo!==undefined){playerView(+d.dgo);return}
 if(d.dspd){D.speed=+d.dspd;D.host.querySelectorAll('[data-dspd]').forEach(x=>x.classList.toggle('d-on',x===b));if(D.timer){stop();play()}return}
 if(d.dplay!==undefined){D.timer?stop():play();return}
 if(d.dstep){stop();const k=D.k+ +d.dstep;if(k>=0&&k<D.sc.length)show(k);return}
 if(d.dreset!==undefined){stop();Stage.mount(q('.d-stage'),BVD.T[D.id].list[D.i].H||300);show(0);return}}
document.addEventListener('keydown',e=>{if(!D.host||!D.host.isConnected||D.i<0||!q('.d-stage'))return;if(/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||''))return;
 if(e.key==='ArrowRight')q('[data-dstep="1"]').click();else if(e.key==='ArrowLeft')q('[data-dstep="-1"]').click();else if(e.key===' '){e.preventDefault();q('[data-dplay]').click()}});

function open(host,id){if(D.host!==host){D.host=host;host.addEventListener('click',onClick)}stop();D.id=id;if(!BVD.T[id]){host.innerHTML='<div class="empty">Is topic ke demo abhi nahi aaye.</div>';return}listView()}

const st=document.createElement('style');st.id='bvd-css';st.textContent=".d-dg{display:grid;grid-template-columns:repeat(auto-fill,minmax(168px,1fr));gap:10px}\n.d-dt{display:flex;gap:10px;align-items:center;text-align:left;border:1px solid var(--line);background:none;border-radius:14px;padding:12px;transition:transform .25s var(--e),box-shadow .25s,border-color .25s}\n.d-dt:hover{transform:translateY(-2px);border-color:#d9dce4;box-shadow:0 10px 30px -18px #0b0f1940}\n.d-dt b{width:30px;height:30px;border-radius:9px;background:var(--soft);display:grid;place-items:center;font-size:13px;flex:none;font-variant-numeric:tabular-nums}\n.d-dt.d-seen b{background:var(--goods);color:var(--good)}\n.d-dt span{font-size:13.5px;font-weight:500;line-height:1.3;font-family:var(--mono);letter-spacing:-.02em}\n.d-grp{font-size:12px;font-weight:600;color:var(--mute);margin:22px 0 10px;text-transform:uppercase;letter-spacing:.04em}.d-grp:first-child{margin-top:0}\n.d-ph{display:flex;align-items:center;gap:10px;margin-bottom:12px}\n.d-ph .d-bk{border:0;background:var(--soft);border-radius:9px;padding:6px 12px;font-size:13px;font-weight:500}\n.d-ph em{font-style:normal;font-size:13px;color:var(--mute);margin-left:auto;font-variant-numeric:tabular-nums}\n.d-ph h2{font-size:17px;font-family:var(--mono);letter-spacing:-.02em}\n.d-code{font:500 13px/1.55 var(--mono);background:var(--soft);border-radius:12px;padding:8px 0;overflow-x:auto;margin-bottom:12px}\n.d-code div{padding:1px 14px;white-space:pre;color:#8a90a0;transition:background .3s,color .3s,box-shadow .3s}\n.d-code div.d-on{background:var(--accs);color:var(--ink);box-shadow:inset 3px 0 var(--y)}\n.d-stage{border:1px solid var(--line);border-radius:16px;background:#fff;overflow:hidden}\n.d-stage svg{display:block;width:100%;height:auto}\n.d-op{display:flex;gap:10px;align-items:center;margin-top:10px;min-height:34px}\n.d-op small{font-size:11px;font-weight:600;color:var(--mute);text-transform:uppercase;letter-spacing:.05em}\n.d-op code{font:600 15px var(--mono);background:var(--ink);color:#fff;padding:4px 12px;border-radius:8px;transition:all .3s}\n.d-op code:empty{display:none}\n.d-dots{display:flex;gap:4px;margin:14px 0 12px}.d-dots i{height:4px;flex:1;border-radius:4px;background:#eceef2;transition:background .3s}.d-dots i.d-d{background:var(--ink)}.d-dots i.d-c{background:var(--y)}\n.d-ctl{display:flex;gap:8px;align-items:center;flex-wrap:wrap}\n.d-btn{border:0;border-radius:10px;padding:9px 16px;min-height:42px;font-weight:600;background:var(--ink);color:#fff;transition:transform .15s,background .2s;display:inline-flex;align-items:center;gap:8px}\n.d-btn:active{transform:scale(.97)}.d-btn.d-g{background:var(--soft);color:var(--ink)}.d-btn:disabled{opacity:.35;cursor:default}\n.d-btn svg{width:16px;height:16px}.d-ctl .d-seg{margin-left:auto}\n.d-nxt{margin-top:18px;display:flex;justify-content:space-between;gap:10px}\n/* stage */\n.d-root svg text{font-family:var(--mono)}\n.d-bx{transition:transform .6s var(--e),opacity .4s}\n.d-bx .d-in{transform-box:fill-box;transform-origin:center}\n.d-bx rect{fill:#fff;stroke:#cfd4de;stroke-width:1.5;transition:fill .35s,stroke .35s,stroke-width .2s}\n.d-bx .d-v{font-size:16px;font-weight:600;fill:var(--ink);text-anchor:middle;dominant-baseline:central;transition:fill .35s}\n.d-bx .d-n{font-size:12.5px;fill:var(--mute);font-weight:500}\n.d-bx .d-ad{font-size:11.5px;fill:#9aa0ae;text-anchor:middle}\n.d-bx.d-hi rect{fill:var(--accs);stroke:var(--y)}\n.d-bx.d-ok rect{fill:var(--goods);stroke:var(--good)}.d-bx.d-ok .d-v{fill:var(--good)}\n.d-bx.d-bad rect{fill:var(--weaks);stroke:var(--weak)}.d-bx.d-bad .d-v{fill:var(--weak)}\n.d-bx.d-gh rect{fill:none;stroke-dasharray:5 4;stroke:#aeb4c2}.d-bx.d-gh .d-v{font-size:14px;fill:#2c3240}\n.d-bx.d-fr rect{fill:var(--soft);stroke:var(--line)}.d-bx.d-fr .d-v{font-size:14px}\n.d-bx.d-fr.d-hi rect{fill:var(--accs);stroke:var(--y)}.d-bx.d-fr.d-ok rect{fill:var(--goods);stroke:var(--good)}\n.d-bx.d-ro rect{fill:var(--soft)}\n.d-bx.d-hd rect{fill:none;stroke:none}.d-bx.d-hd .d-v{font:600 14px Inter;fill:var(--mute)}\n.d-bx.d-hd.d-hi rect{fill:var(--accs);stroke:none}.d-bx.d-hd.d-hi .d-v{fill:var(--ink)}\n.d-bx.d-T rect{fill:#eaf7f0;stroke:#eaf7f0}.d-bx.d-T .d-v{fill:var(--good)}\n.d-bx.d-F rect{fill:#fdeef3;stroke:#fdeef3}.d-bx.d-F .d-v{fill:var(--weak)}\n.d-bx.d-chip rect{fill:#fff;stroke:var(--ink)}.d-bx.d-chip .d-v{font-size:15px}\n.d-bx.d-sel rect{stroke:var(--ink);stroke-width:2.5}\n.d-bx.d-dim{opacity:.22}\n.d-bx.d-new .d-in{animation:dpop .5s var(--e)}@keyframes dpop{from{opacity:0;transform:scale(.8)}}\n.d-in.d-pulse{animation:dpls .55s var(--e)}@keyframes dpls{40%{transform:scale(1.14)}}\n.d-in.d-shake{animation:dshk .5s}@keyframes dshk{15%,55%{transform:translateX(-6px)}35%,75%{transform:translateX(6px)}}\n.d-mk circle{stroke:#fff;stroke-width:2}.d-mk.d-ok circle{fill:var(--good)}.d-mk.d-x circle{fill:var(--weak)}.d-mk path{stroke:#fff;stroke-width:2.2;fill:none;stroke-linecap:round;stroke-linejoin:round}\n.d-lk circle{fill:#fff;stroke:var(--y);stroke-width:2}.d-lk rect{fill:var(--ink)}.d-lk path{fill:none;stroke:var(--ink);stroke-width:1.7}\n.d-ar path{fill:none;stroke:var(--ink);stroke-width:1.8;transition:stroke .3s}\n.d-ar.d-y path{stroke:#d9a300}.d-ar.d-ok path{stroke:var(--good)}.d-ar.d-bad path{stroke:var(--weak)}.d-ar.d-mu path{stroke:#c3c8d3}\n.d-ar.d-flash path{animation:dfl .7s}@keyframes dfl{50%{stroke-width:4.5}}\n.d-ar,.d-bk2,.d-rg,.d-lb{transition:opacity .35s}\n.d-rg rect{fill:var(--side);stroke:var(--line);stroke-width:1.5}.d-rg text{font:600 11px Inter;fill:#9aa0ae;letter-spacing:.06em;text-transform:uppercase}\n.d-rg.d-bad rect{fill:var(--weaks);stroke:var(--weak)}\n.d-rg{transition:transform .6s var(--e),opacity .35s}\n.d-bk2 path{fill:none;stroke:#9aa0ae;stroke-width:1.5}.d-bk2 text{font-size:12.5px;font-weight:600;fill:#2c3240;text-anchor:middle}\n.d-bk2.d-y path{stroke:#d9a300}.d-bk2.d-y text{fill:#8a6400}\n.d-lb{font-size:13px;fill:var(--mute)}.d-lb.d-bad{fill:var(--weak);font-weight:600}.d-lb.d-ok{fill:var(--good);font-weight:600}.d-lb.d-b{fill:var(--ink);font-weight:600}\n.d-root .d-gone{opacity:0!important}\n@media (prefers-reduced-motion:reduce){.d-root *,.d-root *::before,.d-root *::after{animation:none!important;transition:none!important}}\n\n.d-root{--mono:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}\n.d-ttl{margin:4px 0 12px;font-family:var(--mono);font-size:18px;letter-spacing:-.02em}\n.d-code div.d-on{background:var(--accs);color:var(--ink);box-shadow:inset 3px 0 var(--y)}\n.d-seg{display:inline-flex;background:var(--soft);border-radius:10px;padding:3px;gap:2px;margin-left:auto}\n.d-seg button{border:0;background:none;border-radius:8px;padding:6px 12px;font-size:13px;font-weight:500;color:var(--mute);transition:all .25s}\n.d-seg button.d-on{background:#fff;color:var(--ink);box-shadow:0 1px 3px #0b0f1922}\n@media(max-width:900px){.d-stage{margin:0 -16px;border-radius:0;border-left:0;border-right:0}.d-seg{margin-left:0}}\n";document.head.append(st);
window.BVD={T:{},h:{S,B,A,L,G,K,P,X,row,TT,VALID,tf},open,add(id,groups,list){this.T[id]={groups,list}}};
})();
