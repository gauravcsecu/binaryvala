"""Existing PYQs: graph wale sawaalon me figure (question) + highlighted answer figure (solution)."""
import json, re, sys, os
sys.path.insert(0, os.path.dirname(__file__)); import figs
P = os.path.join(os.path.dirname(__file__), '../../content/pyqs.json')
D = json.load(open(P, encoding='utf-8')); Q = {q['id']: q for q in D['qs']}
EDGE = re.compile(r'(\b\S{1,4}\s*(?:-|→|–)\s*\S{1,4}\b[^,]{0,8},\s*){2,}')
def num(w):
    try: return float(str(w).replace('−', '-'))
    except: return None
def kruskal(nodes, edges):
    par = {v: v for v in nodes}
    def f(x):
        while par[x] != x: x = par[x]
        return x
    out = []
    for e in sorted(edges, key=lambda e: num(e[2])):
        a, b = f(e[0]), f(e[1])
        if a != b: par[a] = b; out.append((e[0], e[1]))
    return out
def insert_after_edges(q, svg, cap):
    L = q['q'].split('\n'); last = max(i for i, l in enumerate(L) if EDGE.search(l) and ('`' in l))
    L = [l for i, l in enumerate(L) if not (i > last and re.match(r'^\((Figure|Original question me tree|Original me trees).*\)$', l.strip()))]
    L.insert(last + 1, figs.fence(svg, cap)); q['q'] = '\n'.join(L)
def insert_sol(q, svg, cap):
    L = q['e'].split('\n'); k = max([i for i, l in enumerate(L) if l.startswith('Answer')] or [len(L)])
    L.insert(k, figs.fence(svg, cap)); q['e'] = '\n'.join(L)
def edges_of(q):
    N, E, d = [], [], False
    for l in q['q'].split('\n'):
        if '`' in l and EDGE.search(l):
            n, e, dd = figs.parse_edges(l.split(';')[0]); d = d or dd
            for v in n:
                if v not in N: N.append(v)
            E += e
    return N, E, d
done = []
def go(qid, sol=None, pos=None, scap=None, qcap=None, seed=7, cols=None, rows=None, **kw):
    q = Q[qid]
    if '```svg' in q['q']: return
    N, E, d = edges_of(q)
    if pos is None: pos, c = figs.autolayout(N, E, seed=seed, cols=cols, rows=rows)
    insert_after_edges(q, figs.graph(N, E, pos=pos, directed=d, **kw), qcap)
    if sol:
        s = sol(N, E, d)
        insert_sol(q, figs.graph(N, E, pos=pos, directed=d, **s[0]), s[1] if scap is None else scap)
    done.append(qid)
grid = lambda N: {v: (int(v[1]), int(v[0])) for v in N}
# --- MST questions
def mst_sol(N, E, d):
    T = kruskal(N, E); w = sum(num(e[2]) for e in E if (e[0], e[1]) in T)
    return dict(hl=T), f'Gold edges = ek MST, weight {w:g}'
for i in ['ms03a', 'ms09a', 'ms06c']: go(i, mst_sol)
go('msi04a', lambda N, E, d: (dict(hl=[('A','D'),('A','B'),('D','F'),('F','C'),('F','G'),('G','E')], hln={'A'}), 'Prim A se: option D ki edges (gold)'))
go('msi08a', lambda N, E, d: (dict(hl=[('d','f'),('f','c'),('d','a'),('a','b'),('c','e'),('f','h'),('g','h'),('g','i')], hln={'d'}), 'Prim d se: option C ki edges (gold)'))
go('ms11a', lambda N, E, d: (dict(hl=[('v₁','v₂'),('v₁','v₃'),('v₂','v₄')]), 'n = 4: MST = 3 + 4 + 6 = 13 = n² − n + 1'))
go('ms11b'); go('ms25s1b'); go('ms24s2b'); go('ms18a'); go('ms14s2a'); go('ms95a')
go('ms21s1a', pos=grid(edges_of(Q['ms21s1a'])[0]), scale=110)
# --- shortest paths
def dij(src):
    def f(N, E, d):
        import heapq
        adj = {}; [adj.setdefault(a, []).append((b, num(w))) for a, b, w in E]
        dist = {src: 0}; par = {}; seen = set(); h = [(0, src)]
        while h:
            dd, u = heapq.heappop(h)
            if u in seen: continue
            seen.add(u)
            for v, w in adj.get(u, []):
                if v not in dist or dd + w < dist[v]: dist[v] = dd + w; par[v] = u; heapq.heappush(h, (dist[v], v))
        return dict(hl=[(p, v) for v, p in par.items()], hln={src}, ns={v: f'd={dist[v]:g}' for v in dist}), f'Dijkstra {src} se: gold = shortest path tree, har node ke neeche distance'
    return f
go('ms04a', dij('P'))
go('ms12a', lambda N, E, d: (dict(hl=[('S','A'),('A','C'),('C','E'),('E','T')], hln={'S','T'}), 'Report hua path: S → A → C → E → T (length 10)'))
go('ms08a')
go('gy21s2c', lambda N, E, d: (dict(hl=[('s','a'),('a','d'),('d','e'),('e','t')], hln={'t'}), 't ka best path: s → a → d → e → t = 9·1·9·9 = 729'))
go('gr20b', lambda N, E, d: (dict(hl=[('1','f'),('f','b'),('b','2')], hln={'1','2'}), 'Sabse sasta: 1 → f → b → 2 = 500'))
# --- traversal / order
go('gy07d'); go('gy16s1a'); go('gy14s1a'); go('gy03b'); go('gy17s2b'); go('gy08a', lambda N, E, d: (dict(hln={'Q'}, gn={'M','N','P'}, ns={'Q':'0','M':'1','N':'1','P':'1','R':'2','O':'2'}), 'Q se BFS levels: Q | M, N, P | R, O'))
go('gy99b', lambda N, E, d: (dict(wn={'2','3','5'}), 'Red = articulation points (2, 3, 5)'))
go('gy21s2b', pos=grid(edges_of(Q['gy21s2b'])[0]), scale=80)
# tree (diameter)
N, E, _ = edges_of(Q['gy25s2b'])
def build(v, p):
    return (v, [build(c, v) for a, b in E for c in ([b] if a == v else [a] if b == v else []) if c != p])
if '```svg' not in Q['gy25s2b']['q']:
    t = build('a', None)
    insert_after_edges(Q['gy25s2b'], figs.tree(t), None)
    insert_sol(Q['gy25s2b'], figs.tree(t, hl=['n','m','k','d','b','c','f']), 'Diameter: n – m – k – d – b – c – f = 6 edges')
    done.append('gy25s2b')
json.dump(D, open(P, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(len(done), done)
