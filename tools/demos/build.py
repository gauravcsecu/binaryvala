# Builds content/demos/*.js from the sources in this folder.
# New day: write demos-<x>.js (same helpers), add it to `topics` below, run `python3 tools/demos/build.py`,
# then bump that topic's entry in content/index.json -> demos.topics (v and n).
import re, json, pathlib
HERE = pathlib.Path(__file__).resolve().parent
SRC = HERE
OUT = HERE.parent.parent/'content'/'demos'
OUT.mkdir(parents=True, exist_ok=True)
eng = (SRC/'engine.js').read_text()

# 1) every class the engine writes gets a d- prefix so app CSS never touches it
eng = eng.replace("const el=(t,a={})=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);return e};",
 "const pc=s=>String(s||'').split(/\\s+/).filter(Boolean).map(x=>'d-'+x).join(' ');\n"
 "const el=(t,a={})=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,k==='class'?pc(a[k]):a[k]);return e};")
def wrap_setclass(s):
    out, i, key = [], 0, "setAttribute('class',"
    while True:
        j = s.find(key, i)
        if j < 0: out.append(s[i:]); break
        out.append(s[i:j+len(key)]); k = j+len(key); depth = 0; m = k
        while True:
            ch = s[m]
            if ch in '([{': depth += 1
            elif ch in ')]}':
                if depth == 0: break
                depth -= 1
            m += 1
        out.append('pc(' + s[k:m] + ')'); i = m
    return ''.join(out)
eng = wrap_setclass(eng)
for c in ['gone','new','pulse','shake','flash']:
    eng = eng.replace(f"'{c}'", f"'d-{c}'")
eng = eng.replace("classList.remove('d-pulse','d-shake','d-flash')", "classList.remove('d-pulse','d-shake','d-flash')")
# 2) arrow markers live inside each stage svg
markers = ''.join(f'<marker id="m-{n}" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="{c}"/></marker>'
                  for n,c in [('ink','#0b0f19'),('y','#d9a300'),('ok','#11905c'),('bad','#e0115f'),('mu','#c3c8d3')])
old = "mount(host,H){host.innerHTML='';const sv=el('svg',{viewBox:`0 0 520 ${H}`,role:'img'});"
assert old in eng
eng = eng.replace(old, old + "sv.innerHTML='<defs>"+markers+"</defs>';")

# 3) CSS: stage + player rules from the preview, every class prefixed, scoped
shell = (SRC/'shell.html').read_text()
css = shell[shell.index('<style>')+7: shell.index('</style>')]
keep = []
started = False
for line in css.split('\n'):
    if line.startswith('.dg{'): started = True
    if line.startswith('.toast') or line.startswith('@media(max-width'): continue
    if started: keep.append(line)
css = '\n'.join(keep)
css = re.sub(r'\.([A-Za-z][\w-]*)', lambda m: '.d-'+m.group(1), css)
for k in ['in','pop','pls','shk','fl']:
    css = re.sub(r'@keyframes %s\{' % k, '@keyframes d%s{' % k, css)
    css = re.sub(r'animation:%s ' % k, 'animation:d%s ' % k, css)
css = css.replace('svg text{', '.d-root svg text{')
css = css.replace('@media (prefers-reduced-motion:reduce){*,*::before,*::after{', '@media (prefers-reduced-motion:reduce){.d-root *,.d-root *::before,.d-root *::after{')
css = css.replace('.d-gone{', '.d-root .d-gone{')
# preview names the player bits differently; map them to ui.js names
css = css.replace('.d-code', '.d-code').replace('.d-qdots', '.d-dots').replace('.d-dots i.d-d', '.d-dots i.d-d')
extra = """
.d-root{--mono:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}
.d-ttl{margin:4px 0 12px;font-family:var(--mono);font-size:18px;letter-spacing:-.02em}
.d-code div.d-on{background:var(--accs);color:var(--ink);box-shadow:inset 3px 0 var(--y)}
.d-seg{display:inline-flex;background:var(--soft);border-radius:10px;padding:3px;gap:2px;margin-left:auto}
.d-seg button{border:0;background:none;border-radius:8px;padding:6px 12px;font-size:13px;font-weight:500;color:var(--mute);transition:all .25s}
.d-seg button.d-on{background:#fff;color:var(--ink);box-shadow:0 1px 3px #0b0f1922}
@media(max-width:900px){.d-stage{margin:0 -16px;border-radius:0;border-left:0;border-right:0}.d-seg{margin-left:0}}
"""
css = css + extra
css = css.replace('.d-btn:disabled', '.d-btn:disabled')

ui = (HERE/'ui.js').read_text()
bundle = ("/* Binary Vala demo engine + player. Loaded only when a Demo tab opens. Topic files: content/demos/<topic>.js */\n"
 "(function(){\nif(window.BVD)return;\n" + eng + "\n" + ui +
 "\nconst st=document.createElement('style');st.id='bvd-css';st.textContent=" + json.dumps(css) + ";document.head.append(st);\n"
 "window.BVD={T:{},h:{S,B,A,L,G,K,P,X,row,TT,VALID,tf},open,add(id,groups,list){this.T[id]={groups,list}}};\n})();\n")
(OUT/'engine.js').write_text(bundle)

topics = {
 'pds-c': ('demos-c.js','DC',[['Pointers & arrays',0,15],['Recursion, storage, passing',15,23],['PYQ',23,24]]),
 'dm-logic': ('demos-logic.js','DL',[['Truth tables & equivalences',0,9],['Fast method',9,10],['Inference',10,17],['English → logic',17,18],['Day 7 revisit',18,32]]),
 'pds-lin': ('demos-lin.js','DLN',[['Array address',0,3],['Linked lists',3,11],['Stack',11,16],['Queue',16,19]]),
 # Day 3 onwards: groups come from the source's first line: /* groups: [["Name",from,to],...] */
 'pds-tree': ('demos-tree.js','DTR',None),
 'pds-graph': ('demos-graph.js','DGH',None),
 'dm-sets': ('demos-sets.js','DST',None),
 'ga-spatial': ('demos-spatial.js','DGS',None),
 'ga-verbal': ('demos-gav.js','DGV',None),
 'ga-quant': ('demos-gaq.js','DGQ',None),
 'ga-reason': ('demos-gar.js','DGR',None),
 'alg-basics': ('demos-asym.js','DAB',None),
 'alg-sort': ('demos-sort.js','DSO',None),
 'dm-po': ('demos-poset.js','DPO',None),
 'alg-greedy': ('demos-greedy.js','DGY',None),
 'alg-mst': ('demos-mst.js','DMS',None),
 'dm-grp': ('demos-group.js','DGP',None),
 'alg-dp': ('demos-dp.js','DDP',None),
 'dm-count': ('demos-count.js','DCN',None),
}
for tid,(f,var,groups) in topics.items():
    if not (SRC/f).exists():
        print('skip (no source yet):', f); continue
    src = (SRC/f).read_text()
    m = re.match(r'\s*/\*\s*groups:\s*(\[.*?\])\s*\*/', src)
    if m: groups = json.loads(m.group(1))
    assert groups, 'no groups for ' + tid
    (OUT/f'{tid}.js').write_text(f"/* demos for {tid} */\n(function({{S,B,A,L,G,K,P,X,row,TT,VALID,tf}}){{\n{src}\nBVD.add({json.dumps(tid)},{json.dumps(groups, ensure_ascii=False)},{var});\n}})(BVD.h);\n")
print('built')
