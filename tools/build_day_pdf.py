"""Build a Binary Vala day PDF from topic JSONs (and optionally a test).
Usage: python3 tools/build_day_pdf.py config.json [config2.json ...]
One PDF per topic per day (Gaurav, 12 Dec 2026): never merge subjects into one PDF.
config: {day, date_label, out, meta:[[label,value],...], order, topics:[{id, label}], test?: id}
"""
import json, sys, html, re, subprocess, os, base64
from powers import pw, pwpre
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
cfg = json.load(open(sys.argv[1]))
esc = html.escape
def inl(s):
    s = pw(esc(s))
    s = re.sub(r'`([^`]+)`', r'<code>\1</code>', s)
    return re.sub(r'\*\*([^*]+)\*\*', r'<b>\1</b>', s)
def md(src):
    out, ul, cb = [], False, None
    for x in src.split('\n'):
        if x.startswith('```'):
            if cb is None:
                if ul: out.append('</ul>'); ul = False
                cb = []
            else:
                out.append('<pre>' + '\n'.join(pwpre(esc(z)) for z in cb) + '</pre>'); cb = None
            continue
        if cb is not None: cb.append(x); continue
        if x.startswith('- '):
            if not ul: out.append('<ul>'); ul = True
            out.append('<li>' + inl(x[2:]) + '</li>'); continue
        if ul: out.append('</ul>'); ul = False
        if x.startswith('## '): out.append('<h3>' + inl(x[3:]) + '</h3>')
        elif x.startswith('DEF:'): out.append('<div class="def"><span>Definition</span>' + inl(x[4:].strip()) + '</div>')
        elif x.startswith('TIP:'): out.append('<div class="tip"><b>Tip · </b>' + inl(x[4:].strip()) + '</div>')
        elif x.strip(): out.append('<p>' + inl(x) + '</p>')
    if ul: out.append('</ul>')
    return '\n'.join(out)
def rx(src):
    """Test text markup (same as the app): each line its own line, | a | b | rows = table
    (header only when a |---| row follows the first row), ``` = code, DEF: = definition box."""
    out, tb, sep, cb = [], None, False, None
    def ft():
        nonlocal tb, sep
        if tb is None: return
        hd = tb.pop(0) if sep else None
        h = '<table class="tq">' + ('<tr>' + ''.join('<th>' + inl(c) + '</th>' for c in hd) + '</tr>' if hd else '')
        h += ''.join('<tr>' + ''.join('<td>' + inl(c) + '</td>' for c in r) + '</tr>' for r in tb) + '</table>'
        out.append(h); tb, sep = None, False
    for l in (src or '').split('\n'):
        x = l.strip()
        if x.startswith('```'):
            if cb is None: ft(); cb = []
            else: out.append('<pre>' + esc('\n'.join(cb)) + '</pre>'); cb = None
            continue
        if cb is not None: cb.append(l); continue
        if len(x) > 1 and x[0] == '|' and x[-1] == '|':
            cells = [c.strip() for c in x[1:-1].split('|')]
            if all(re.fullmatch(r':?-+:?', c) for c in cells):
                if tb is not None and len(tb) == 1: sep = True
                continue
            tb = (tb or []) + [cells]; continue
        ft()
        if not x: continue
        if x.upper().startswith('DEF:'): out.append('<div class="def">' + inl(x[4:].strip()) + '</div>')
        else: out.append('<div>' + inl(x) + '</div>')
    ft()
    if cb is not None: out.append('<pre>' + esc('\n'.join(cb)) + '</pre>')
    return ''.join(out)
def qtype(q): return 'NAT' if 'n' in q else 'MSQ' if isinstance(q.get('a'), list) else 'MCQ'
def ans(q):
    t = qtype(q)
    if t == 'NAT': return str(q['n']) + (f" (±{q['tol']})" if q.get('tol') else '')
    if t == 'MSQ': return ', '.join('ABCD'[k] for k in q['a'])
    return 'ABCD'[q['a']]
def qhtml(i, q, extra=''):
    h = f'<div class="q"><div class="qh"><b>Q{i}</b> <span class="tg">{qtype(q)}</span>'
    if q.get('src'): h += f'<span class="tg y">{esc(q["src"])}</span>'
    if extra: h += f'<span class="tg">{extra}</span>'
    h += '</div><div class="qt">' + rx(q['q']) + '</div>'
    if q.get('code'): h += '<pre>' + esc(q['code']) + '</pre>'
    if q.get('o'): h += '<ol class="op">' + ''.join(f'<li><b>{"ABCD"[k]})</b> {pw(esc(o))}</li>' for k, o in enumerate(q['o'])) + '</ol>'
    h += f'<div class="an"><b>Answer: {esc(ans(q))}</b>{rx(q.get("e", ""))}</div></div>'
    return h
icon = base64.b64encode(open(os.path.join(ROOT, 'icon-192.png'), 'rb').read()).decode()
parts = []
for t in cfg['topics']:
    d = json.load(open(t.get('json') or os.path.join(ROOT, 'content/topics', t['id'] + '.json')))
    body = d['body']
    if t.get('formulas') is not None: d['formulas'] = t['formulas']
    if t.get('traps') is not None: d['traps'] = t['traps']
    if t.get('body_from'): body = body[body.index(t['body_from']):]
    if t.get('body_until'): body = body[:body.index(t['body_until'])]
    s = f'<section><div class="kick">{esc(t["label"])}</div><h2>{esc(t.get("heading") or d["title"])}</h2>'
    s += md(body)
    s += '<div class="box f"><h4>Formulas</h4><ul>' + ''.join('<li>' + inl(x) + '</li>' for x in d['formulas']) + '</ul></div>'
    s += '<div class="box t"><h4>Traps</h4><ul>' + ''.join('<li>' + inl(x) + '</li>' for x in d['traps']) + '</ul></div>'
    qs = d['mcqs'][t.get('q_from', 0):t.get('q_to')]
    pyq = [q for q in qs if q.get('src')]; pr = [q for q in qs if not q.get('src')]
    if pyq: s += f'<h3 class="qs">Previous year questions ({len(pyq)})</h3>' + ''.join(qhtml(i + 1, q) for i, q in enumerate(pyq))
    if pr: s += f'<h3 class="qs">Practice questions ({len(pr)})</h3>' + ''.join(qhtml(i + 1, q) for i, q in enumerate(pr))
    parts.append(s + '</section>')
if cfg.get('test'):
    T = json.load(open(os.path.join(ROOT, 'content/tests', cfg['test'] + '.json')))
    s = f'<section><div class="kick">Test · {T["minutes"]} min · {sum(q["marks"] for q in T["questions"])} marks</div><h2>{esc(T["title"])}: answers aur solutions</h2>'
    s += '<p class="mute">Pehle app me test timed do, phir yahan solutions dekho. MCQ me negative: 1 mark → −1/3, 2 marks → −2/3. NAT/MSQ me negative nahi.</p>'
    s += ''.join(qhtml(i + 1, q, f'{q["marks"]} mark · {q["sub"].upper()}') for i, q in enumerate(T['questions']))
    parts.append(s + '</section>')
meta = ''.join(f'<span>{esc(a)}: <b>{esc(b)}</b></span>' for a, b in cfg['meta'])
doc = f'''<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@page{{size:A4;margin:16mm 14mm}}*{{box-sizing:border-box}}body{{font-family:Inter,sans-serif;color:#15171c;font-size:10.5pt;line-height:1.5;margin:0}}
.hd{{display:flex;gap:14px;align-items:center}}.hd img{{width:46px;height:46px;border-radius:11px}}.hd h1{{margin:0;font-size:22pt;letter-spacing:-.5px}}.hd h1 i{{font-style:normal;color:#f2b705}}.hd p{{margin:0;color:#6b7080}}
.meta{{display:flex;flex-wrap:wrap;gap:6px 18px;margin:12px 0;padding:8px 0;border-top:1px solid #e6e7eb;border-bottom:1px solid #e6e7eb;font-size:9.5pt;color:#6b7080}}.meta b{{color:#15171c}}
.order{{background:#fff8e0;border-radius:10px;padding:10px 14px;margin-bottom:8px}}
section{{page-break-before:always}}section:first-of-type{{page-break-before:auto}}.kick{{color:#b58500;font-size:9pt;font-weight:600;margin-top:16px}}h2{{font-size:17pt;margin:2px 0 8px}}
h3{{font-size:12.5pt;margin:16px 0 6px;padding-top:8px;border-top:1px solid #eceef1;break-after:avoid}}h3.qs{{border-top:2px solid #f2b705}}
ul{{margin:4px 0;padding-left:18px}}li{{margin:2px 0}}code,pre{{font-family:"DejaVu Sans Mono",monospace;font-size:8.8pt}}code{{background:#f4f5f7;padding:0 3px;border-radius:3px}}
pre{{background:#f7f8fa;border:1px solid #eceef1;border-radius:8px;padding:8px 10px;white-space:pre-wrap;break-inside:avoid}}
.def{{border-left:3px solid #f2b705;background:#fffbea;padding:6px 10px;margin:6px 0;border-radius:0 6px 6px 0;break-inside:avoid}}.def span{{display:block;font-size:8pt;font-weight:600;color:#b58500}}
.tip{{background:#f4f5f7;padding:6px 10px;border-radius:6px;margin:6px 0}}
.box{{border:1px solid #e6e7eb;border-radius:10px;padding:8px 14px;margin:10px 0;break-inside:avoid}}.box h4{{margin:0 0 4px}}.box.f{{background:#fffbea}}.box.t{{background:#fff3f1}}
.q{{border:1px solid #e6e7eb;border-radius:10px;padding:8px 12px;margin:8px 0;break-inside:avoid}}.qh{{font-size:9pt;margin-bottom:4px}}.tg{{background:#f1f2f4;border-radius:5px;padding:1px 6px;margin-left:5px;font-size:8pt}}.tg.y{{background:#fff1bf;color:#8a5d00}}
.tq{{border-collapse:collapse;margin:4px 0;font-size:9pt}}.tq th,.tq td{{border:1px solid #d9dce2;padding:2px 7px;text-align:left}}.tq th{{background:#f4f5f7}}.op{{list-style:none;padding:0;margin:4px 0;display:grid;grid-template-columns:1fr 1fr;gap:2px 14px}}.an{{margin-top:6px;padding-top:6px;border-top:1px dashed #e0e2e6;font-size:9.5pt;color:#333}}.mute{{color:#6b7080}}
sup{{font-size:.74em;line-height:0;vertical-align:baseline;position:relative;top:-.5em}}</style></head><body><div class="hd"><img src="data:image/png;base64,{icon}"><div><h1>Binary<i>Vala</i> · Day {cfg["day"]}{(' · ' + esc(cfg["subtitle"])) if cfg.get("subtitle") else ''}</h1><p>GATE CSE 2027 revision · {esc(cfg["date_label"])}</p></div></div>
<div class="meta">{meta}</div>{('<div class="order"><b>Aaj ka order · </b>' + esc(cfg["order"]) + '</div>') if cfg.get("order") else ''}{"".join(parts)}</body></html>'''
tmp = os.path.join(ROOT, 'tools', '_day.html'); open(tmp, 'w').write(doc)
out = os.path.join(ROOT, cfg['out'])
js = f"const {{chromium}}=require('playwright');(async()=>{{const b=await chromium.launch();const p=await b.newPage();await p.goto('file://{tmp}');await p.waitForTimeout(300);await p.pdf({{path:'{out}',format:'A4',printBackground:true,preferCSSPageSize:true}});await b.close()}})();"
subprocess.run(['node', '-e', js], check=True)
os.remove(tmp)
print('wrote', out)
