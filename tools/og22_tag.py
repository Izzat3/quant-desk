import json, re, sys
d = json.load(open(sys.argv[1]))
geo_extra = {'68','249'}; not_geo = {'140','222'}
rules = [
 ('prob', r'probability|at random|randomly'),
 ('count', r'how many (different|possible)|arrange|combinations|committee|ways|selected from|choose'),
 ('sets', r'\bboth\b|neither|overlap'),
 ('stats', r'average|arithmetic mean|median|standard deviation|range of|mode'),
 ('wavg', r'mixture|solution.*percent|alloy|weighted'),
 ('rate', r'miles per|per hour|km per|kilometers per|speed|rate of|working (together|alone)|hours to (complete|fill|do)|machines?\b|pumps?|faucet|travel'),
 ('pct', r'percent|%'),
 ('ratio', r'\bratio\b|proportion'),
 ('np', r'divisible|remainder|prime|factor|multiple of|integer|even|odd|digit|units digit'),
 ('quad', r'x2|\^2|squared|quadratic|\(x ?[+–-] ?\d\)\(|x\(x'),
 ('exp', r'power|exponent|10\d|2\d\d'),
 ('root', r'square root|√|root'),
 ('ineq', r'<|>|≤|≥|greatest possible|least possible|maximum|minimum'),
 ('func', r'f\(|function|sequence|defined|operation|⊕|\$\$|∆|symbol'),
 ('lin', r'\bequation|system|value of [a-z] ?\?|in terms of|if [a-z] ?[+–-]|= ?\d'),
 ('fdp', r'fraction|decimal|\d/\d|reciprocal|of the (total|remaining)'),
 ('word', r'.'),
]
out = {}
for k, v in d.items():
    geo = (v['geo'] or k in geo_extra) and k not in not_geo
    t = v['t'].split(' A. ')[0]
    tag = None
    if not geo:
        for name, rx in rules:
            if re.search(rx, t, re.I): tag = name; break
    n = int(k)
    out[k] = {'a': v['a'], 'geo': geo, 'tag': tag, 'diff': 'e' if n <= 99 else ('m' if n <= 167 else 'h')}
json.dump(out, open(sys.argv[2], 'w'))
for k, v in out.items():
    if not v['geo']: print(k, v['tag'], '|', d[k]['t'].split(' A. ')[0][:110])
