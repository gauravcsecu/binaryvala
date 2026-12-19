"""SVG figures for PYQ questions/solutions (Binary Vala).
Output goes inside a ```svg fence in q / e. Colours come from app CSS classes (.fig ...),
so the same SVG works in light and dark mode. Classes:
 text: t (normal), tm (muted), tb (bold), ts (small), th (gold bold), tgo (green bold), twe (red bold)
 shapes: n (node), ns (soft box), h (gold highlight), g (green), w (red)
 lines: e (edge), em (muted), ed (dashed), he (gold thick), ge (green), we (red); arrow heads: ar, arh
"""
import math, html
F = lambda v: ('%.1f' % v).rstrip('0').rstrip('.')
X = lambda s: html.escape(str(s), quote=True)

def _svg(w, h, body, defs=''):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {F(w)} {F(h)}" width="{F(w)}">'
            + (f'<defs>{defs}</defs>' if defs else '') + body + '</svg>')

def _txt(x, y, s, c='t', a='middle', extra=''):
    return f'<text x="{F(x)}" y="{F(y)}" class="{c}" text-anchor="{a}" dominant-baseline="central"{extra}>{X(s)}</text>'

def _arrow(x1, y1, x2, y2, c='e', head='ar', r2=0, r1=0, size=8, curve=0):
    """line from (x1,y1) to (x2,y2) shortened by r1/r2 (node radii); arrow head at end if head."""
    dx, dy = x2 - x1, y2 - y1; L = math.hypot(dx, dy) or 1; ux, uy = dx / L, dy / L
    sx, sy = x1 + ux * r1, y1 + uy * r1; ex, ey = x2 - ux * r2, y2 - uy * r2
    out = ''
    if curve:
        mx, my = (sx + ex) / 2 - uy * curve, (sy + ey) / 2 + ux * curve
        out += f'<path d="M{F(sx)} {F(sy)}Q{F(mx)} {F(my)} {F(ex)} {F(ey)}" class="{c}"/>'
        tx, ty = ex - mx, ey - my; tl = math.hypot(tx, ty) or 1; ux, uy = tx / tl, ty / tl
        lab = ((sx + ex) / 2 - uy * curve * .5 * 0 + (mx - (sx + ex) / 2) * .5, (sy + ey) / 2 + (my - (sy + ey) / 2) * .5)
    else:
        out += f'<line x1="{F(sx)}" y1="{F(sy)}" x2="{F(ex)}" y2="{F(ey)}" class="{c}"/>'
    if head:
        bx, by = ex - ux * size, ey - uy * size; px, py = -uy * size * .45, ux * size * .45
        out += f'<path d="M{F(ex)} {F(ey)}L{F(bx+px)} {F(by+py)}L{F(bx-px)} {F(by-py)}Z" class="{head}"/>'
    return out

# ---------------- graphs ----------------
def graph(nodes, edges, pos=None, directed=False, hl=(), hln=(), gn=(), wn=(), r=17, scale=90, pad=34, wlab=True, title=None, ns=None):
    """nodes: list of names. edges: (u,v) or (u,v,w). pos: {node:(x,y)} in grid units; default circle.
    hl: set of (u,v) edges to highlight gold. hln/gn/wn: node sets gold/green/red."""
    n = len(nodes)
    if pos is None:
        pos = {v: (math.cos(2 * math.pi * i / n - math.pi / 2) * 1.5 + 1.5, math.sin(2 * math.pi * i / n - math.pi / 2) * 1.5 + 1.5) for i, v in enumerate(nodes)}
    xs = [p[0] for p in pos.values()]; ys = [p[1] for p in pos.values()]
    mnx, mny = min(xs), min(ys)
    P = {v: (pad + (pos[v][0] - mnx) * scale, pad + (pos[v][1] - mny) * scale + (22 if title else 0)) for v in nodes}
    W = pad * 2 + (max(xs) - mnx) * scale; H = pad * 2 + (max(ys) - mny) * scale + (22 if title else 0)
    hl = {tuple(e) for e in hl} | ({(b, a) for a, b in hl} if not directed else set())
    body = _txt(W / 2, 14, title, 'tb') if title else ''
    pairs = {(e[0], e[1]) for e in edges}
    for e in edges:
        u, v = e[0], e[1]; w = e[2] if len(e) > 2 else None
        on = (u, v) in hl
        x1, y1 = P[u]; x2, y2 = P[v]
        if u == v:  # self loop
            body += f'<path d="M{F(x1-8)} {F(y1-r+3)}C{F(x1-26)} {F(y1-r-34)} {F(x1+26)} {F(y1-r-34)} {F(x1+8)} {F(y1-r+3)}" class="{"he" if on else "e"}"/>'
            if directed: body += _arrow(x1 + 20, y1 - r - 22, x1 + 8, y1 - r + 3, 'he' if on else 'e', 'arh' if on else 'ar', 0, 0, 7)[0:0] + f'<path d="M{F(x1+8)} {F(y1-r+2)}l1 -10l6 7z" class="{"arh" if on else "ar"}"/>'
            if w is not None and wlab: body += _txt(x1, y1 - r - 34, w, 'th' if on else 'tm')
            continue
        curve = 18 if directed and (v, u) in pairs else 0
        body += _arrow(x1, y1, x2, y2, 'he' if on else 'e', ('arh' if on else 'ar') if directed else '', r + 1, r, 9, curve)
        if w is not None and wlab:
            dx, dy = x2 - x1, y2 - y1; L = math.hypot(dx, dy) or 1
            ox, oy = -dy / L * (11 + curve * .55), dx / L * (11 + curve * .55)
            mx, my = (x1 + x2) / 2 + ox, (y1 + y2) / 2 + oy
            body += f'<rect x="{F(mx-10)}" y="{F(my-9)}" width="20" height="18" rx="5" class="ns"/>' + _txt(mx, my, w, 'th ts' if on else 't ts')
    for v in nodes:
        x, y = P[v]; c = 'h' if v in hln else 'g' if v in gn else 'w' if v in wn else 'n'
        body += f'<circle cx="{F(x)}" cy="{F(y)}" r="{r}" class="{c}"/>' + _txt(x, y, v, 'tb')
        if ns and v in ns: body += _txt(x, y + r + 11, ns[v], 'tm ts')
    return _svg(W, H, body)

# ---------------- trees ----------------
def tree(t, hl=(), gn=(), wn=(), r=16, dx=38, dy=58, title=None, labels=None):
    """t: (val, left, right) binary (None for empty) or (val, [children]) general. Inorder x for binary."""
    pos = {}; order = [0]; edges = []
    def isbin(n): return n is not None and len(n) == 3 and not isinstance(n[1], list)
    def walk(n, d, key):
        if n is None: return None
        if isbin(n):
            l = walk(n[1], d + 1, key + 'L'); me = order[0]; order[0] += 1; rr = walk(n[2], d + 1, key + 'R')
            pos[key] = (me, d, n[0])
            for c in (l, rr):
                if c: edges.append((key, c))
        else:
            kids = n[1] if len(n) > 1 else []
            if not kids:
                me = order[0]; order[0] += 1; pos[key] = (me, d, n[0])
            else:
                ks = [walk(c, d + 1, key + str(i)) for i, c in enumerate(kids)]
                xs = [pos[k][0] for k in ks]; pos[key] = ((min(xs) + max(xs)) / 2, d, n[0])
                for k in ks: edges.append((key, k))
        return key
    walk(t, 0, 'r')
    top = 24 if title else 0
    P = {k: (24 + v[0] * dx + r, top + 22 + v[1] * dy, v[2]) for k, v in pos.items()}
    W = max(p[0] for p in P.values()) + r + 24; H = max(p[1] for p in P.values()) + r + 20
    body = _txt(W / 2, 13, title, 'tb') if title else ''
    for a, b in edges:
        on = P[a][2] in hl and P[b][2] in hl
        body += _arrow(P[a][0], P[a][1], P[b][0], P[b][1], 'he' if on else 'e', '', r, r)
    for k, (x, y, v) in P.items():
        c = 'h' if v in hl else 'g' if v in gn else 'w' if v in wn else 'n'
        body += f'<circle cx="{F(x)}" cy="{F(y)}" r="{r}" class="{c}"/>' + _txt(x, y, v, 'tb ts' if len(str(v)) > 2 else 'tb')
        if labels and v in labels: body += _txt(x, y + r + 10, labels[v], 'tm ts')
    return _svg(W, H, body)

def bst(keys):
    """build BST tuple by inserting keys in order"""
    root = None
    def ins(n, k):
        if n is None: return (k, None, None)
        return (n[0], ins(n[1], k), n[2]) if k < n[0] else (n[0], n[1], ins(n[2], k))
    for k in keys: root = ins(root, k)
    return root

def heap(arr):
    """array (level order, 0-based) -> binary tuple"""
    def b(i): return None if i >= len(arr) or arr[i] is None else (arr[i], b(2 * i + 1), b(2 * i + 2))
    return b(0)

# ---------------- Hasse ----------------
def hasse(levels, covers, hl=(), gn=(), wn=(), r=16, gx=70, gy=62, title=None):
    """levels: list of lists bottom->top. covers: (lower, upper) pairs."""
    top = 24 if title else 0; mw = max(len(l) for l in levels)
    P = {}
    for i, l in enumerate(levels):
        for j, v in enumerate(l):
            if v is None: continue
            P[v] = (30 + (j + (mw - len(l)) / 2) * gx + r, top + 26 + (len(levels) - 1 - i) * gy)
    W = 60 + (mw - 1) * gx + 2 * r; H = top + 26 + (len(levels) - 1) * gy + r + 18
    body = _txt(W / 2, 13, title, 'tb') if title else ''
    for a, b in covers: body += _arrow(*P[a], *P[b], 'e', '', r, r)
    for v, (x, y) in P.items():
        c = 'h' if v in hl else 'g' if v in gn else 'w' if v in wn else 'n'
        body += f'<circle cx="{F(x)}" cy="{F(y)}" r="{r}" class="{c}"/>' + _txt(x, y, v, 'tb ts' if len(str(v)) > 2 else 'tb')
    return _svg(W, H, body)

# ---------------- boxes: arrays, linked lists, memory ----------------
def array(cells, idx=None, hl=(), gn=(), wn=(), cw=46, ch=38, title=None, arrows=None, vertical=False, iw=None):
    """cells: list of values. idx: list of index labels (default 0..). arrows: list of (label, cellindex) pointers drawn above."""
    idx = list(range(len(cells))) if idx is None else idx
    cells = ['' if v is None else v for v in cells]
    top = (22 if title else 0) + (30 if arrows else 0); body = ''
    if vertical:
        iw = iw or 44
        W = iw + cw + 30; H = top + len(cells) * ch + 12
        for i, v in enumerate(cells):
            y = top + 6 + i * ch; c = 'h' if i in hl else 'g' if i in gn else 'w' if i in wn else 'n'
            body += f'<rect x="{iw}" y="{F(y)}" width="{cw}" height="{ch}" class="{c}"/>' + _txt(iw + cw / 2, y + ch / 2, v, 'tb ts' if len(str(v)) > 4 else 'tb') + _txt(iw - 8, y + ch / 2, idx[i], 'tm ts', 'end')
    else:
        W = 24 + len(cells) * cw; H = top + ch + 26
        for i, v in enumerate(cells):
            x = 12 + i * cw; c = 'h' if i in hl else 'g' if i in gn else 'w' if i in wn else 'n'
            body += f'<rect x="{F(x)}" y="{top}" width="{cw}" height="{ch}" class="{c}"/>' + _txt(x + cw / 2, top + ch / 2, v, 'tb ts' if len(str(v)) > 3 else 'tb') + _txt(x + cw / 2, top + ch + 13, idx[i], 'tm ts')
        for lab, i in (arrows or []):
            x = 12 + i * cw + cw / 2
            body += _txt(x, top - 24, lab, 'th ts') + _arrow(x, top - 16, x, top - 1, 'he', 'arh', 0, 0, 7)
    if title: body = _txt(W / 2, 12, title, 'tb') + body
    return _svg(W, H, body)

def llist(vals, hl=(), gn=(), wn=(), head='head', null=True, title=None, circ=False):
    bw, bh, gap = 58, 34, 34; top = 26 if title else 0; top += 22
    W = 20 + len(vals) * (bw + gap) + (50 if null else 0); H = top + bh + (40 if circ else 14)
    body = _txt(W / 2, 12, title, 'tb') if title else ''
    for i, v in enumerate(vals):
        x = 14 + i * (bw + gap); c = 'h' if i in hl else 'g' if i in gn else 'w' if i in wn else 'n'
        body += f'<rect x="{F(x)}" y="{top}" width="{bw}" height="{bh}" rx="6" class="{c}"/><line x1="{F(x+bw-18)}" y1="{top}" x2="{F(x+bw-18)}" y2="{top+bh}" class="em"/>'
        body += _txt(x + (bw - 18) / 2, top + bh / 2, v, 'tb') + f'<circle cx="{F(x+bw-9)}" cy="{top+bh/2}" r="2.6" class="hf"/>'
        if i < len(vals) - 1: body += _arrow(x + bw - 9, top + bh / 2, x + bw + gap, top + bh / 2, 'e', 'ar', 0, 0, 8)
    if head: body += _txt(14 + (bw - 18) / 2, top - 12, head, 'th ts')
    lx = 14 + (len(vals) - 1) * (bw + gap)
    if circ:
        body += f'<path d="M{F(lx+bw-9)} {top+bh/2}v{bh/2+18}H{F(14+(bw-18)/2)}V{top+bh+2}" class="e"/>' + f'<path d="M{F(14+(bw-18)/2)} {top+bh+1}l-4 9h8z" class="ar"/>'
    elif null:
        body += _arrow(lx + bw - 9, top + bh / 2, lx + bw + 26, top + bh / 2, 'e', 'ar', 0, 0, 8) + _txt(lx + bw + 30, top + bh / 2, 'NULL', 'tm ts', 'start')
    return _svg(W, H, body)

# ---------------- time charts ----------------
def gantt(segs, unit=34, title=None, ticks=None):
    """segs: list of (label, start, end) in time order; label None = idle."""
    end = max(s[2] for s in segs); start = min(s[1] for s in segs)
    top = 24 if title else 4; W = 28 + (end - start) * unit; H = top + 64
    body = _txt(W / 2, 12, title, 'tb') if title else ''
    for lab, s, e in segs:
        x = 14 + (s - start) * unit; w = (e - s) * unit
        c = 'ns' if lab is None else 'h' if str(lab).startswith('*') else 'n'
        body += f'<rect x="{F(x)}" y="{top}" width="{F(w)}" height="34" rx="4" class="{c}"/>' + _txt(x + w / 2, top + 17, 'idle' if lab is None else str(lab).lstrip('*'), 'tm ts' if lab is None else 'tb ts')
    tk = sorted({s[1] for s in segs} | {s[2] for s in segs}) if ticks is None else ticks
    for t in tk: body += _txt(14 + (t - start) * unit, top + 47, t, 'tm ts')
    return _svg(W, H, body)

def pipeline(rows, ncycles=None, title=None, cw=40, lw=64, stall='–'):
    """rows: list of (instr_label, {cycle(int from 1): stage}) . stall cells labelled with stall char shown red."""
    nc = ncycles or max(max(r[1]) for r in rows)
    top = 24 if title else 0; ch = 30
    W = lw + nc * cw + 10; H = top + 22 + len(rows) * ch + 6
    body = _txt(W / 2, 12, title, 'tb') if title else ''
    for c in range(1, nc + 1): body += _txt(lw + (c - .5) * cw, top + 10, c, 'tm ts')
    for i, (lab, m) in enumerate(rows):
        y = top + 22 + i * ch
        body += _txt(lw - 8, y + ch / 2, lab, 'tb ts', 'end')
        for c in range(1, nc + 1):
            x = lw + (c - 1) * cw; v = m.get(c)
            if v is None: body += f'<rect x="{F(x)}" y="{F(y)}" width="{cw}" height="{ch}" class="ed" style="stroke-opacity:.35"/>'; continue
            cl = 'w' if v in (stall, 'S', 'stall') else 'h' if str(v).startswith('*') else 'g' if str(v).startswith('+') else 'n'
            body += f'<rect x="{F(x)}" y="{F(y)}" width="{cw}" height="{ch}" class="{cl}"/>' + _txt(x + cw / 2, y + ch / 2, str(v).lstrip('*+'), 'tb ts')
    return _svg(W, H, body)

# ---------------- K-map ----------------
GRAY = {1: ['0', '1'], 2: ['00', '01', '11', '10']}
def kmap(nv, ones, dc=(), groups=(), names=None, title=None, cs=44):
    """nv in 2..4. ones/dc: minterm numbers. groups: list of lists of minterms to ring (colour cycles)."""
    rb, cb = {2: (1, 1), 3: (1, 2), 4: (2, 2)}[nv]
    names = names or 'ABCD'[:nv]; rows, cols = GRAY[rb], GRAY[cb]
    top = (24 if title else 0) + 30; left = 54
    W = left + len(cols) * cs + 14; H = top + len(rows) * cs + 14
    body = _txt(W / 2, 12, title, 'tb') if title else ''
    body += _txt(left - 6, top - 10, names[:rb] + '\\' + names[rb:], 'tm ts', 'end')
    def mt(r, c): return int(rows[r] + cols[c], 2)
    for c, cv in enumerate(cols): body += _txt(left + (c + .5) * cs, top - 10, cv, 'tb ts')
    for r, rv in enumerate(rows): body += _txt(left - 10, top + (r + .5) * cs, rv, 'tb ts', 'end')
    cells = {}
    for r in range(len(rows)):
        for c in range(len(cols)):
            m = mt(r, c); x, y = left + c * cs, top + r * cs; cells[m] = (r, c)
            v = '1' if m in ones else 'X' if m in dc else ''
            body += f'<rect x="{x}" y="{y}" width="{cs}" height="{cs}" class="n"/>' + _txt(x + cs / 2, y + cs / 2, v, 'tb' if v == '1' else 'tm') + _txt(x + cs - 7, y + 8, m, 'tm', extra=' style="font-size:8px"')
    cl = ['he', 'ge', 'we', 'ed']
    for gi, g in enumerate(groups):
        rr = sorted({cells[m][0] for m in g}); cc = sorted({cells[m][1] for m in g}); k = cl[gi % 4]; ins = 4 + 3 * (gi % 3)
        def spans(v, n):  # contiguous or wrap
            if v == list(range(v[0], v[-1] + 1)): return [(v[0], v[-1])]
            return [(v[-1], n - 1), (0, v[0])] if len(v) == 2 else [(0, n - 1)]
        for r0, r1 in spans(rr, len(rows)):
            for c0, c1 in spans(cc, len(cols)):
                body += f'<rect x="{left+c0*cs+ins}" y="{top+r0*cs+ins}" width="{(c1-c0+1)*cs-2*ins}" height="{(r1-r0+1)*cs-2*ins}" rx="12" class="{k}"/>'
    return _svg(W, H, body)

# ---------------- automata ----------------
def fsm(states, trans, start, finals=(), pos=None, r=20, scale=110, hl=(), title=None):
    """trans: list of (p, label, q). pos default: row."""
    if pos is None: pos = {s: (i, 0) for i, s in enumerate(states)}
    xs = [p[0] for p in pos.values()]; ys = [p[1] for p in pos.values()]
    top = (24 if title else 0) + 52; left = 56
    P = {s: (left + (pos[s][0] - min(xs)) * scale, top + (pos[s][1] - min(ys)) * scale) for s in states}
    W = left + (max(xs) - min(xs)) * scale + 50; H = top + (max(ys) - min(ys)) * scale + 54
    body = _txt(W / 2, 12, title, 'tb') if title else ''
    agg = {}
    for p, l, q in trans: agg.setdefault((p, q), []).append(str(l))
    for (p, q), ls in agg.items():
        lab = ','.join(ls); on = (p, q) in hl; x1, y1 = P[p]; x2, y2 = P[q]
        if p == q:
            body += f'<path d="M{F(x1-9)} {F(y1-r+2)}C{F(x1-28)} {F(y1-r-38)} {F(x1+28)} {F(y1-r-38)} {F(x1+9)} {F(y1-r+2)}" class="{"he" if on else "e"}"/><path d="M{F(x1+9)} {F(y1-r+1)}l0.5 -10l7 6z" class="{"arh" if on else "ar"}"/>' + _txt(x1, y1 - r - 38, lab, 'th ts' if on else 't ts')
            continue
        curve = 22 if (q, p) in agg else 0
        body += _arrow(x1, y1, x2, y2, 'he' if on else 'e', 'arh' if on else 'ar', r + 1, r, 9, curve)
        dx, dy = x2 - x1, y2 - y1; L = math.hypot(dx, dy) or 1
        off = 11 + curve * .55; mx, my = (x1 + x2) / 2 - dy / L * off, (y1 + y2) / 2 + dx / L * off
        body += _txt(mx, my, lab, 'th ts' if on else 't ts')
    for s in states:
        x, y = P[s]
        body += f'<circle cx="{F(x)}" cy="{F(y)}" r="{r}" class="{"h" if s in finals else "n"}"/>'
        if s in finals: body += f'<circle cx="{F(x)}" cy="{F(y)}" r="{r-4}" class="e"/>'
        body += _txt(x, y, s, 'tb ts' if len(str(s)) > 2 else 'tb')
    sx, sy = P[start]; body += _arrow(sx - r - 34, sy, sx, sy, 'e', 'ar', r, 0, 9)
    return _svg(W, H, body)

# ---------------- flowchart ----------------
def flow(steps, w=230, title=None):
    """steps: list of strings; prefix '?' = decision diamond (yes goes down, no label on right), '(' = start/end pill."""
    top = 24 if title else 6; y = top; body = _txt(w / 2 + 40, 12, title, 'tb') if title else ''; cx = w / 2 + 40
    for i, s in enumerate(steps):
        if s.startswith('?'):
            t = s[1:]; h = 54
            body += f'<path d="M{F(cx)} {F(y)}L{F(cx+w/2)} {F(y+h/2)}L{F(cx)} {F(y+h)}L{F(cx-w/2)} {F(y+h/2)}Z" class="h"/>' + _txt(cx, y + h / 2, t, 'tb ts')
        elif s.startswith('('):
            t = s[1:]; h = 34
            body += f'<rect x="{F(cx-w/2+30)}" y="{F(y)}" width="{w-60}" height="{h}" rx="17" class="g"/>' + _txt(cx, y + h / 2, t, 'tb ts')
        else:
            h = 38; body += f'<rect x="{F(cx-w/2)}" y="{F(y)}" width="{w}" height="{h}" rx="8" class="n"/>' + _txt(cx, y + h / 2, s, 't ts')
        y += h
        if i < len(steps) - 1: body += _arrow(cx, y, cx, y + 22, 'e', 'ar', 0, 0, 8) + (_txt(cx + 8, y + 11, 'Yes', 'tgo ts', 'start') if s.startswith('?') else ''); y += 22
    return _svg(w + 80, y + 8, body)

# ---------------- plots ----------------
def plot(funcs, x0, x1, y0=None, y1=None, n=200, W=320, H=200, title=None, marks=(), xlabel='x', ylabel='y', ticks=None):
    """funcs: list of (callable, cls) cls in he/ge/we/e. marks: list of (x, y, label)."""
    pts = []
    for f, _ in funcs:
        pts.append([(x0 + (x1 - x0) * i / n, f(x0 + (x1 - x0) * i / n)) for i in range(n + 1)])
    ally = [p[1] for ps in pts for p in ps if p[1] is not None and math.isfinite(p[1])]
    y0 = min(ally) if y0 is None else y0; y1 = max(ally) if y1 is None else y1
    top = 24 if title else 8; L, R, B = 40, 14, 28
    sx = lambda x: L + (x - x0) / (x1 - x0) * (W - L - R); sy = lambda y: top + (y1 - y) / (y1 - y0) * (H - top - B)
    body = _txt(W / 2, 12, title, 'tb') if title else ''
    ax = sy(0) if y0 <= 0 <= y1 else sy(y0); ay = sx(0) if x0 <= 0 <= x1 else sx(x0)
    body += _arrow(L - 4, ax, W - R + 6, ax, 'em', 'ar', 0, 0, 6) + _arrow(ay, H - B + 4, ay, top - 4, 'em', 'ar', 0, 0, 6)
    body += _txt(W - R + 4, ax + 12, xlabel, 'tm ts', 'end') + _txt(ay + 8, top + 2, ylabel, 'tm ts', 'start')
    for (f, cl), ps in zip(funcs, pts):
        d = ''; pen = False
        for x, y in ps:
            if y is None or not math.isfinite(y) or y < y0 - (y1 - y0) or y > y1 + (y1 - y0): pen = False; continue
            yy = min(max(y, y0), y1)
            d += ('L' if pen else 'M') + F(sx(x)) + ' ' + F(sy(yy)); pen = True
        body += f'<path d="{d}" class="{cl}"/>'
    for x, y, lab in marks:
        body += f'<circle cx="{F(sx(x))}" cy="{F(sy(y))}" r="4" class="hf"/>' + _txt(sx(x) + 6, sy(y) - 10, lab, 'th ts', 'start')
    for t in (ticks or []): body += _txt(sx(t), ax + 12, t, 'tm ts')
    return _svg(W, H, body)

# ---------------- generic boxes-and-arrows (block diagrams) ----------------
def blocks(boxes, links=(), W=None, H=None, title=None):
    """boxes: {key: (x, y, w, h, text, cls)}; links: (a, b, label) arrows centre-to-centre edges."""
    top = 24 if title else 0
    W = W or max(b[0] + b[2] for b in boxes.values()) + 12; H = H or max(b[1] + b[3] for b in boxes.values()) + 12 + top
    body = _txt(W / 2, 12, title, 'tb') if title else ''
    def edge(b, tx, ty):
        x, y, w, h = b[0], b[1] + top, b[2], b[3]; cx, cy = x + w / 2, y + h / 2; dx, dy = tx - cx, ty - cy
        if dx == 0 and dy == 0: return cx, cy
        s = min(w / 2 / abs(dx) if dx else 1e9, h / 2 / abs(dy) if dy else 1e9); return cx + dx * s, cy + dy * s
    for a, b2, lab in links:
        A, B = boxes[a], boxes[b2]
        ac = (A[0] + A[2] / 2, A[1] + top + A[3] / 2); bc = (B[0] + B[2] / 2, B[1] + top + B[3] / 2)
        p1 = edge(A, *bc); p2 = edge(B, *ac)
        body += _arrow(*p1, *p2, 'e', 'ar', 0, 0, 8)
        if lab: body += _txt((p1[0] + p2[0]) / 2 + 6, (p1[1] + p2[1]) / 2 - 8, lab, 'tm ts', 'start')
    for k, (x, y, w, h, t, c) in boxes.items():
        body += f'<rect x="{x}" y="{y+top}" width="{w}" height="{h}" rx="8" class="{c or "n"}"/>'
        lines = str(t).split('\n')
        for i, ln in enumerate(lines): body += _txt(x + w / 2, y + top + h / 2 + (i - (len(lines) - 1) / 2) * 15, ln, 'tb ts' if i == 0 else 'tm ts')
    return _svg(W, H, body)

def fence(svg, cap=None):
    return '```svg\n' + svg + '\n```' + (f'\nFIG: {cap}' if cap else '')

# ---------------- automatic neat layout on a lattice (small graphs) ----------------
def _cross(p1, p2, p3, p4):
    def o(a, b, c): return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    d1, d2, d3, d4 = o(p3, p4, p1), o(p3, p4, p2), o(p1, p2, p3), o(p1, p2, p4)
    return (d1 * d2 < 0) and (d3 * d4 < 0)

def _segdist(p, a, b):
    ax, ay = a; bx, by = b; px, py = p; dx, dy = bx - ax, by - ay; L = dx * dx + dy * dy or 1
    t = max(0, min(1, ((px - ax) * dx + (py - ay) * dy) / L)); qx, qy = ax + t * dx, ay + t * dy
    return math.hypot(px - qx, py - qy), t

def autolayout(nodes, edges, cols=None, rows=None, seed=7, iters=6000):
    """place nodes on lattice points minimising crossings, node-on-edge hits and edge length."""
    import random
    n = len(nodes); cols = cols or max(3, math.ceil(math.sqrt(n * 1.6))); rows = rows or max(2, math.ceil(n / cols) + 1)
    pts = [(c, r) for r in range(rows) for c in range(cols)]
    E = [(e[0], e[1]) for e in edges if e[0] != e[1]]
    def cost(P):
        s = 0
        for i in range(len(E)):
            a, b = P[E[i][0]], P[E[i][1]]
            s += math.hypot(a[0] - b[0], a[1] - b[1]) * 1.0
            for v in nodes:
                if v in E[i]: continue
                d, t = _segdist(P[v], a, b)
                if d < .25 and 0 < t < 1: s += 40
            for j in range(i + 1, len(E)):
                if set(E[i]) & set(E[j]): continue
                if _cross(a, b, P[E[j][0]], P[E[j][1]]): s += 12
        return s
    best = None
    for k in range(4):
        rnd = random.Random(seed + k); order = pts[:]; rnd.shuffle(order)
        P = {v: order[i] for i, v in enumerate(nodes)}; free = order[n:]; c = cost(P); T = 3.0
        for it in range(iters // 4):
            v = rnd.choice(nodes)
            if free and rnd.random() < .5:
                j = rnd.randrange(len(free)); old = P[v]; P[v] = free[j]; nc = cost(P)
                if nc <= c or rnd.random() < math.exp((c - nc) / T): c = nc; free[j] = old
                else: P[v] = old
            else:
                u = rnd.choice(nodes); P[u], P[v] = P[v], P[u]; nc = cost(P)
                if nc <= c or rnd.random() < math.exp((c - nc) / T): c = nc
                else: P[u], P[v] = P[v], P[u]
            T = max(.02, T * .999)
        if best is None or c < best[0]: best = (c, dict(P))
    return best[1], best[0]

def parse_edges(line):
    """'a-b 5, b→c −3, d-e' -> (nodes, edges, directed)"""
    import re
    line = line.strip().strip('`'); line = re.sub(r'^[A-Za-z ]+:\s*', '', line)
    directed = '→' in line; out = []; nodes = []
    for part in re.split(r',\s*', line):
        m = re.match(r'\s*(\S+?)\s*(?:-|→|–)\s*(\S+?)(?:\s+([−\-]?[\w.]+))?\s*$', part)
        if not m: continue
        a, b, w = m.group(1), m.group(2), m.group(3)
        for x in (a, b):
            if x not in nodes: nodes.append(x)
        out.append((a, b, w.replace('-', '−')) if w else (a, b))
    return nodes, out, directed

def fields(parts, total=None, unit=None, title=None, hl=()):
    """instruction-format style bar: parts = [(label, bits), ...]; width proportional to bits."""
    total = total or sum(b for _, b in parts); W = 560; unit = unit or (W - 24) / total
    top = 22 if title else 4; h = 40
    body = _txt(W / 2, 12, title, 'tb') if title else ''
    x = 12
    for i, (lab, b) in enumerate(parts):
        w = b * unit; c = 'h' if lab in hl or i in hl else 'n'
        body += f'<rect x="{F(x)}" y="{top}" width="{F(w)}" height="{h}" class="{c}"/>' + _txt(x + w / 2, top + h / 2, lab, 'tb ts')
        body += _txt(x + w / 2, top + h + 13, f'{b} bit' + ('s' if b != 1 else ''), 'tm ts')
        x += w
    return _svg(W, top + h + 24, body)

def membytes(rows, title=None, cw=64):
    """rows: list of (label, [byte strings]) e.g. ('Little endian', ['65','66'])"""
    n = max(len(r[1]) for r in rows); lw = 110; top = 22 if title else 4; rh = 44
    W = lw + n * cw + 16; H = top + 18 + len(rows) * rh
    body = _txt(W / 2, 12, title, 'tb') if title else ''
    for j in range(n): body += _txt(lw + j * cw + cw / 2, top + 8, f'addr {j}', 'tm ts')
    for i, (lab, bs) in enumerate(rows):
        y = top + 18 + i * rh
        body += _txt(lw - 8, y + 18, lab, 'tb ts', 'end')
        for j, b in enumerate(bs):
            body += f'<rect x="{lw + j * cw}" y="{y}" width="{cw}" height="36" class="{"h" if str(b).startswith("*") else "n"}"/>' + _txt(lw + j * cw + cw / 2, y + 18, str(b).lstrip('*'), 'tb')
    return _svg(W, H, body)
