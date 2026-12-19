"""Existing PYQs: trees, heaps, Hasse diagrams ke figure (question + solution)."""
import json, re, sys, os
sys.path.insert(0, os.path.dirname(__file__)); import figs
P = os.path.join(os.path.dirname(__file__), '../../content/pyqs.json')
D = json.load(open(P, encoding='utf-8')); Q = {q['id']: q for q in D['qs']}
done = []
def qfig(qid, svg, after, cap=None):
    q = Q[qid]
    if '```svg' in q['q']: return
    L = q['q'].split('\n'); k = max(i for i, l in enumerate(L) if after in l)
    L.insert(k + 1, figs.fence(svg, cap)); q['q'] = '\n'.join(L); done.append(qid + ':q')
def sfig(qid, svg, cap=None):
    q = Q[qid]
    if '```svg' in q['e']: return
    L = q['e'].split('\n'); ks = [i for i, l in enumerate(L) if re.match(r'^\**Answer', l)]
    L.insert(ks[-1] if ks else len(L), figs.fence(svg, cap)); q['e'] = '\n'.join(L); done.append(qid + ':e')
B = figs.bst; T = figs.tree; H = figs.heap
def depth_path(t, k, path=()):
    if t is None: return None
    if t[0] == k: return path + (k,)
    return depth_path(t[1] if k < t[0] else t[2], k, path + (t[0],))
def post(t): return [] if t is None else post(t[1]) + post(t[2]) + [t[0]]
def from_in_pre(ino, pre):
    if not ino: return None
    r = pre[0]; i = ino.index(r)
    return (r, from_in_pre(ino[:i], pre[1:1 + i]), from_in_pre(ino[i + 1:], pre[1 + i:]))
def from_in_post(ino, po):
    if not ino: return None
    r = po[-1]; i = ino.index(r)
    return (r, from_in_post(ino[:i], po[:i]), from_in_post(ino[i + 1:], po[i:-1]))
def height(t): return -1 if t is None else 1 + max(height(t[1]), height(t[2]))
# --- BSTs from insert order / preorder
t = B([50, 25, 13, 40, 30, 47, 75, 60, 70, 80, 77]); po = post(t)
sfig('t26s1d', T(t, hl=[60]), f'Postorder: {", ".join(map(str, po))} → 60 ki position {po.index(60) + 1}')
t = B([10, -4, 15, 30, 20, 5, 60, 19]); p = depth_path(t, 19)
sfig('t25s2b', T(t, hl=list(p)), f'19 se root tak path: {" → ".join(map(str, reversed(p)))} = {len(p) - 1} edges')
t = B([15, 10, 12, 11, 20, 18, 16, 19]); sfig('t20a', T(t), 'Postorder: ' + ', '.join(map(str, post(t))))
t = B([30, 20, 10, 15, 25, 23, 39, 35, 42]); sfig('t13a', T(t), 'Postorder: ' + ', '.join(map(str, post(t))))
t = B([71, 65, 84, 69, 67, 83]); sfig('t15s3a', T(t, hl=[67]), 'Sabse neeche wala level: 67')
t = B([10, 1, 3, 5, 15, 12, 16]); sfig('tx04a', T(t, hl=[10, 1, 3, 5]), f'Height = {height(t)} (10 → 1 → 3 → 5)')
t = B([7, 5, 1, 8, 3, 6, 0, 9, 4, 2]); sfig('tx03b', T(t), 'In-order hamesha sorted: 0 1 2 3 4 5 6 7 8 9')
t = B([50, 15, 62, 5, 20, 58, 91, 3, 8, 37, 60, 24]); sfig('tx96b', T(t, hl=[50]), 'Root 50: left subtree 7 nodes, right subtree 4 nodes')
t = B(list(reversed([10, 9, 23, 22, 27, 25, 15, 50, 95, 60, 40, 29]))); sfig('tx05b', T(t), 'Postorder se bana BST (root = aakhri key 29)')
# --- trees from traversals
t = from_in_post([8, 6, 9, 4, 7, 2, 5, 1, 3], [8, 9, 6, 7, 4, 5, 2, 3, 1]); sfig('t18a', T(t, hl=[1, 2, 4, 6, 8]), f'Longest path 1 → 2 → 4 → 6 → 8: height {height(t)}')
t = from_in_pre(list('dbeafcg'), list('abdecfg')); sfig('t07a', T(t), 'Postorder: ' + ' '.join(post(t)))
# --- heaps
sfig('t24s1b', T(H([131, 111, 90, 101, 93, 75, 33, 11, 44, 82]), hl=[131, 111, 90]), 'Heapify ke baad max-heap; pehle teen: 131, 111, 90')
sfig('t15s1b', T(H([40, 35, 20, 10, 30, 16, 17, 8, 4, 15]), hl=[35, 30, 15]), '35 neeche se upar aaya: 15 aur 30 ki jagah li')
sfig('t14s2a', T(H([10, 8, 7, 3, 2, 1, 5]), hl=[7, 5]), '7 ne 5 se jagah badli; level order 10, 8, 7, 3, 2, 1, 5')
sfig('tx04e', T(H([32, 30, 25, 15, 12, 20, 16])), 'Final max-heap: 32 | 30, 25 | 15, 12, 20, 16')
# --- trees described in question text
qfig('tx23a', T((10, (5, (3, None, None), (8, None, None)), (11, None, (13, None, None)))), '11 has only a right child')
E = lambda o, l, r: (o, [l, r]); L = lambda x: (x, [])
qfig('tx14b', T(E('+', E('−', E('+', L('a'), L('b')), E('−', L('c'), L('d'))), E('+', E('−', L('e'), L('f')), E('+', L('g'), L('h'))))), 'Right child of root is +')
# --- Hasse
qfig('po17s2a', figs.hasse([['a'], ['b', 'd'], ['c'], ['e']], [('a','b'),('b','c'),('c','e'),('a','d'),('d','e')]), 'Hasse diagram of the partial order')
qfig('po15s1a', figs.hasse([['p'], ['q', 'r', 's'], ['t']], [('p','q'),('p','r'),('p','s'),('q','t'),('r','t'),('s','t')]), 'Hasse diagram:')
qfig('po05a', figs.hasse([['e'], ['b', 'c', 'd'], ['a']], [('e','b'),('e','c'),('e','d'),('b','a'),('c','a'),('d','a')]), 'Hasse diagram of the poset')
qfig('po88a', figs.hasse([['0'], ['a', 'd', 'e', 'c'], [None, None, None, 'b'], ['1']], [('0','a'),('0','d'),('0','e'),('0','c'),('c','b'),('a','1'),('d','1'),('e','1'),('b','1')], hl=['a']), 'Hasse diagram:')
sfig('po96a', figs.hasse([['2', '3'], ['6'], ['12'], ['24']], [('2','6'),('3','6'),('6','12'),('12','24')]), 'Hasse diagram: sirf 4 edges')
json.dump(D, open(P, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(len(done), done)
