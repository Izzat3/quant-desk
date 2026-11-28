// Picks one practice question to ask right after each section of a lesson's notes ("quick check").
// A question goes to the section its words match best (TF-IDF over the lesson's own sections), so a check never
// leans on a section the student has not read yet. Easy questions first, then medium; hard ones are left for Practice.
const STOP = new Set('a an and are as at be by can do does each for from has have how if in into is it its of on one or so that the then there these this to two was we what when which with you your than then also only same more most less not no its their them they all any just get gets got use used using make makes number numbers value values answer choice choices question questions first second'.split(' '));
const plainEn = (x) => String(x?.en ?? x ?? '').replace(/\\[a-z]+/g, ' ').replace(/[{}$\\^_]/g, ' ');
const words = (s) => (s.toLowerCase().match(/[a-z%]+|\d+%/g) || []).filter((w) => w.length > 2 && !STOP.has(w)).map((w) => w.replace(/(ies)$/, 'y').replace(/([^s])s$/, '$1'));

export function sectionsOf(blocks) {
  const out = [];
  blocks.forEach((b, i) => { if (b.k === 'h' || !out.length) out.push({ start: i, blocks: [] }); out[out.length - 1].blocks.push(b); });
  return out;
}

export function quickChecks(blocks, pracIds, questions) {
  const secs = sectionsOf(blocks);
  if (secs.length < 2) return [];
  const secText = secs.map((s) => s.blocks.map((b) => {
    if (b.k === 'h') return `${plainEn(b.t)} `.repeat(3);
    if (b.k === 'ex') return [plainEn(b.q), ...(b.steps || []).map(plainEn), plainEn(b.a)].join(' ');
    return plainEn(b.t) + ' ' + plainEn(b.label);
  }).join(' '));
  const docs = secText.map(words);
  const df = new Map();
  docs.forEach((d) => new Set(d).forEach((w) => df.set(w, (df.get(w) || 0) + 1)));
  const idf = (w) => Math.log((docs.length + 1) / ((df.get(w) || 0) + 0.5));
  const vec = (ws) => { const m = new Map(); ws.forEach((w) => m.set(w, (m.get(w) || 0) + 1)); const v = new Map(); let n = 0; m.forEach((c, w) => { if (!df.has(w)) return; const x = (1 + Math.log(c)) * idf(w); v.set(w, x); n += x * x; }); n = Math.sqrt(n) || 1; v.forEach((x, w) => v.set(w, x / n)); return v; };
  const sv = docs.map(vec);
  const cos = (a, b) => { let s = 0; a.forEach((x, w) => { const y = b.get(w); if (y) s += x * y; }); return s; };
  const RANK = { e: 0, m: 1 };
  const best = new Map(); // section index -> {qid, rank, score}
  pracIds.forEach((qid, order) => {
    const q = questions[qid]; if (!q || !(q.d in RANK)) return;
    const qv = vec(words(plainEn(q.q) + ' ' + plainEn(q.q) + ' ' + plainEn(q.ex)));
    const sc = sv.map((s) => cos(qv, s));
    let k = 0; sc.forEach((x, i) => { if (x > sc[k]) k = i; });
    const sorted = [...sc].sort((a, b) => b - a);
    if (sc[k] < 0.08 || sorted[0] - sorted[1] < 0.015) return; // no clear home: leave it for Practice
    const cand = { qid, rank: RANK[q.d], score: sc[k], order };
    const cur = best.get(k);
    if (!cur || cand.rank < cur.rank || (cand.rank === cur.rank && cand.score > cur.score)) best.set(k, cand);
  });
  return [...best.entries()].sort((a, b) => a[0] - b[0]).map(([k, c]) => ({ sec: k, qid: c.qid }));
}
