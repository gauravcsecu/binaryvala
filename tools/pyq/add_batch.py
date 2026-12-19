"""python3 tools/pyq/add_batch.py <batch_module> : batch ke QS ko content/pyqs.json me jodta hai.
Duplicate check: same id, ya same paper + sawaal ke pehle aur aakhri 90 akshar (sirf a-z0-9) pehle se ho to skip."""
import json, re, sys, os, importlib
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(H, 'batches'))
P = os.path.join(H, '../../content/pyqs.json')
D = json.load(open(P, encoding='utf-8'))
key = lambda q: (lambda t: (q['paper'].replace('Set ', 'S'), t[:90], t[-90:]))(re.sub(r'[^a-z0-9]', '', q['q'].lower()))
ids = {q['id'] for q in D['qs']}; keys = {key(q) for q in D['qs']}
B = importlib.import_module(sys.argv[1]); add = []; skip = []
for q in B.QS:
    assert q['topic'] and q['sec'] and q['e'] and q['q'], q['id']
    if 'o' in q:
        assert isinstance(q['a'], (int, list)), q['id']
        for a in (q['a'] if isinstance(q['a'], list) else [q['a']]): assert 0 <= a < len(q['o']), q['id']
    else: assert 'n' in q, q['id']
    if q['id'] in ids or key(q) in keys: skip.append(q['id']); continue
    ids.add(q['id']); keys.add(key(q)); add.append(q)
D['qs'] += add
json.dump(D, open(P, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('added', len(add), 'skipped', skip)
