"""n^(n−2) -> n with a raised n−2. Same rules as pw() in index.html (content files keep writing ^).
Left alone: ^ as an operator (postfix/infix questions, a ^ b, code)."""
import re
SKIP = re.compile(r'\^\s*\^|postfix|infix|associativ|[a-z]\^\(?[a-z]\^', re.I)
TOK = re.compile(r"(?:[√−+\-]?(?:\d+(?:\.\d+)?|φ\([^()]*\)|[^\W\d_]+[₀-₉ₐ-ₜ]*)|[−+*](?![\w(])|\|[^|]+\|)['′]?")
def pw(s, a='<sup>', b='</sup>'):
    s = str(s)
    if '^' not in s or SKIP.search(s): return s
    o, i = '', 0
    while i < len(s):
        c = s[i]; p = s[i-1] if i else ''
        if c == '^' and p and (p.isalnum() or p in ")]|}'′;>⌉⌋²³*"):
            if i+1 < len(s) and s[i+1] == '(':
                d, j = 0, i+1
                while j < len(s):
                    d += (s[j] == '(') - (s[j] == ')')
                    if not d: break
                    j += 1
                if j < len(s):
                    o += a + pw(s[i+2:j], a, b) + b; i = j+1; continue
            m = TOK.match(s, i+1)
            if m: o += a + m.group(0) + b; i = m.end(); continue
        o += c; i += 1
    return o
def pwpre(s):
    """one line of a fixed-width block: keep the columns after the power aligned"""
    if pw(s) == s: return s
    out, x = '', 0
    for g in re.split(r'( {2,})', s):
        if re.fullmatch(r' {2,}', g):
            out += g + (f'<span style="display:inline-block;width:{x:.2f}ch"></span>' if x > .05 else ''); x = 0; continue
        e = pw(g)
        if '<sup>' in e:
            n = lambda t: len(re.sub(r'&[a-z#\d]+;', '.', re.sub(r'</?sup>', '', t)))
            x += n(g) - n(e) + .26 * n(''.join(re.findall(r'<sup>.*?</sup>', e)))
        out += e
    return out
