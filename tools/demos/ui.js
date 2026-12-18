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
