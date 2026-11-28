import re, json, sys
lines = open(sys.argv[1], encoding='utf8').read().split('\n')
qs = lines[4205:7051]
key = {}
for l in lines[7052:7400]:
    m = re.match(r'\s*(\d+)\.\s+([A-E])\s*$', l)
    if m:
        n = int(m.group(1))
        if n <= 262 and n not in key: key[n] = m.group(2)
text = {}; cur = 0; buf = []
for l in qs:
    m = re.match(r'\s*(\d{1,3})\.(\s+(.*)|\s*$)', l)
    if m and int(m.group(1)) == cur + 1:
        if cur: text[cur] = ' '.join(buf)
        cur += 1; buf = [m.group(3) or '']
    elif not re.search(r'PS\d{5}', l):
        buf.append(l.strip())
text[cur] = ' '.join(buf)
geo = re.compile(r'\b(figure|triangle|triangular|rectangle|rectangular|square region|circle|circular|radius|diameter|perimeter|angle|polygon|hexagon|cube|cylinder|sphere|xy-plane|xy-coordinate|coordinate plane|coordinates|slope|line ℓ|line k|parallelogram|trapezoid|quadrilateral|semicircle|semicircular|inscribed|diagonal|hypotenuse|isosceles|equilateral|vertices|pentagon|octagon|square feet|square inches|square miles|number line|floor plan|scale drawing)\b', re.I)
out = {}
for n in range(1, 263):
    t = re.sub(r'\s+', ' ', text.get(n, ''))
    t = re.sub(r'Questions \d+ to \d+ - Difficulty: \w+', '', t)
    out[n] = {'a': key.get(n), 'geo': bool(geo.search(t)), 't': t[:420]}
json.dump(out, open(sys.argv[2], 'w'), indent=0)
print(cur, len(key), sum(1 for v in out.values() if v['geo']))
