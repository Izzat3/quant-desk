import { quickChecks } from './quickcheck.js';
import { EXTERNAL, EXT_ALL } from './external.js';
import { topics, shapes, units, schedule, sources } from './meta.js';
import { guide } from './guide.js';
import { OG22, OG22_ID } from './og22.js';
import { OGQR19 } from './ogqr19.js';
import { BOOK } from './books.js';
import { VIDEOS } from './videos.js';
import { readdirSync, existsSync } from 'fs';

const IDS = ['u0l1', 'u0l2', 'u0l3', 'u0l4', 'u1l1', 'u1l2', 'u1l3', 'u1l4', 'u1l5', 'u1l6', 'u2l1', 'u2l2', 'u2l3', 'u2l4', 'u2l5', 'u2l6', 'u3l1', 'u3l2', 'u3l3', 'u3l4', 'u4l1', 'u4l2', 'u4l3', 'u4l4', 'u4l5', 'u5l1', 'u5l2', 'u5l3', 'u5l4', 'u6l1', 'u6l2', 'u6l3', 'u6l4', 'u6l5', 'u7l1', 'u7l2', 'u7l3', 'u8l1', 'u8l2', 'u8l3', 'u8l4', 'u8l5'];
const have = new Set(readdirSync(new URL('./lessons/', import.meta.url)).map((f) => f.replace('.js', '')));
const ALL = [];
for (const id of IDS) if (have.has(id)) ALL.push((await import(`./lessons/${id}.js`)).default);
// more/<id>.js: { prac: [...], add: [{ after: '<English heading>', blocks: [...] }] }. prac is the lesson's question bank, appended after the
// lesson's own prac so old ids stay the same. add puts extra blocks (worked examples, new sections) at the end of the named section.
const moreDir = new URL('./more/', import.meta.url);
const haveMore = existsSync(moreDir) ? new Set(readdirSync(moreDir).map((f) => f.replace('.js', ''))) : new Set();
const MORE = {};
for (const id of IDS) if (haveMore.has(id)) MORE[id] = (await import(`./more/${id}.js`)).default;
const RANK = { e: 0, m: 1, h: 2 };
// a choice that is a plain number, for the ascending-order check
const numOf = (c) => { const s = String(c?.en ?? c).replace(/\\\$|\$|\{,\}|,|\\%|%|\s|\\text\{[^}]*\}/g, ''); return /^-?\d+(\.\d+)?$/.test(s) ? +s : null; };
const LANGS = ['en', 'uz', 'ru'];
const words = (s) => (s ? String(s).replace(/\$[^$]*\$/g, ' x ').split(/\s+/).filter(Boolean).length : 0);

export function buildContent() {
  // Izzat, 2026-11-28: the exam is in English, so questions and exercises stay in English in every language; explanations stay translated
  const enOnly = (o) => (o && typeof o === 'object' && 'en' in o ? { en: o.en } : o);
  const lessons = {}, questions = {};
  const warn = [];
  const KEYS = { og22: OG22, ogqr19: OGQR19 }, usedBook = new Map();
  const checkBook = (L) => (L.book || []).map((b, i) => {
    const s = sources[b.src]; const where = `${L.id} book${i}`;
    if (!s) throw new Error(`${where}: unknown source ${b.src}`);
    if (!Array.isArray(b.n) || !b.n.length || b.n.some((n) => !Number.isInteger(n) || n < 1)) throw new Error(`${where}: n must be question numbers`);
    if (!s.keyed && !Number.isInteger(b.ch)) throw new Error(`${where}: self-marked sources need ch`);
    for (const n of b.n) {
      if (s.keyed && !(KEYS[b.src][n])) throw new Error(`${where}: ${b.src} ${n} has no answer key`);
      const k = s.keyed ? `${b.src}-${n}` : `${b.src}-${b.ch}-${n}`;
      if (usedBook.has(k)) warn.push(`${k} is listed in ${usedBook.get(k)} and ${L.id}`); else usedBook.set(k, L.id);
      if (s.keyed && KEYS[b.src][n][2] === 'geo') warn.push(`${where}: ${k} is a geometry question`);
    }
    return s.keyed ? { src: b.src, n: b.n } : { src: b.src, ch: b.ch, n: b.n, ...(b.p ? { p: b.p } : {}) };
  });
  const checkT = (obj, where) => { if (obj && typeof obj === 'object') for (const l of LANGS) if (!obj[l]) warn.push(`${where}: missing ${l}`); };
  const ctl = (v, where) => { if (typeof v === 'string') { if (/[\u0000-\u0009\u000b-\u001f]/.test(v)) throw new Error('control character (missing backslash?) in ' + where + ': ' + JSON.stringify(v.slice(0, 80))); if (/\n(eq|e[ q{]|ot[ {]|abla|u[ {])/.test(v)) throw new Error('newline where a LaTeX command was meant (write \\\\neq) in ' + where); const ne = v.replace(/\\\$/g, ''); for (const m of [...(ne.match(/\$\$[\s\S]+?\$\$/g) || []), ...(ne.replace(/\$\$[\s\S]+?\$\$/g, ' ').match(/\$[^$\n]+?\$/g) || [])]) if (/[\u0400-\u04ff\u2018\u2019]/.test(m.replace(/\\text\{[^}]*\}/g, ''))) warn.push('non-Latin letters in math (wrap in \\text{}) in ' + where + ': ' + m.slice(0, 60)); if (/\$[^$]*\$/.test(v.replace(/\\\$/g, '')) && /(^|[^\\])\\(?![a-zA-Z$,;!{}()\[\] %&#_|^\\])/.test(v)) warn.push('odd backslash in ' + where); } else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) ctl(x, where + '.' + k); };
  for (const L of ALL) {
    for (const a of MORE[L.id]?.add || []) {
      const i = L.blocks.findIndex((b) => b.k === 'h' && b.t.en === a.after);
      if (i < 0) throw new Error(`${L.id}: no heading "${a.after}" for added blocks`);
      let j = i + 1; while (j < L.blocks.length && L.blocks[j].k !== 'h') j++;
      L.blocks.splice(j, 0, ...a.blocks);
    }
    ctl(L, L.id); ctl(MORE[L.id], L.id + ' more');
    const unit = units.find((u) => u.lessons.includes(L.id));
    if (!unit) throw new Error('lesson not in a unit: ' + L.id);
    checkT(L.title, L.id + ' title'); checkT(L.stand, L.id + ' stand');
    let w = 0, ex = 0;
    L.blocks.forEach((b, i) => {
      if (b.k === 'ex') { ex++; checkT(b.q, `${L.id} b${i} q`); checkT(b.a, `${L.id} b${i} a`); (b.steps || []).forEach((s, j) => checkT(s, `${L.id} b${i} s${j}`)); w += words(b.q.en) + words(b.a.en) + (b.steps || []).reduce((s, x) => s + words(x.en), 0); }
      else { checkT(b.t, `${L.id} b${i}`); w += words(b.t?.en); }
    });
    const min = Math.max(6, Math.round(w / 130 + ex * 1.5));
    const mk = (arr, kind) => arr.map((q, i) => {
      const id = `${L.id}${kind}${i + 1}`;
      if (!Array.isArray(q.ch) || q.ch.length !== 5) throw new Error(`${id}: needs 5 choices`);
      if (!(q.a >= 0 && q.a < 5)) throw new Error(`${id}: bad answer`);
      if (q.d && !(q.d in RANK)) throw new Error(`${id}: d must be e, m or h`);
      { const ns = q.ch.map(numOf); if (ns.every((x) => x !== null) && ns.some((x, j) => j && x <= ns[j - 1])) warn.push(`${id}: numeric choices not in ascending order (${ns.join(', ')})`);
        const en = q.ch.map((c) => String(c?.en ?? c)); if (new Set(en).size < 5) warn.push(`${id}: two choices are the same`); }
      checkT(q.q, id + ' q'); checkT(q.ex, id + ' ex');
      questions[id] = { id, lesson: L.id, tag: q.tag || L.tags[0], d: q.d || 'm', shape: q.shape || 'calc', q: enOnly(q.q), ch: q.ch.map(enOnly), a: q.a, ex: q.ex };
      return id;
    });
    const pracAll = [...(L.prac || []), ...(MORE[L.id]?.prac || [])];
    { const all = [...L.quiz, ...pracAll]; const cnt = [0, 0, 0, 0, 0]; all.forEach((q) => cnt[q.a]++);
      const mx = Math.max(...cnt); if (all.length >= 6 && mx / all.length > 0.4) warn.push(`${L.id}: answer letters unbalanced ${cnt.join('/')}`);
      if (L.quiz.length < 5) warn.push(`${L.id}: quiz has only ${L.quiz.length} questions`); }
    // worked example statements stay in English like the exam; the steps and answer are translated
    L.blocks = L.blocks.map((b) => (b.k === 'ex' ? { ...b, q: enOnly(b.q) } : b));
    lessons[L.id] = {
      id: L.id, unit: unit.id, n: unit.lessons.indexOf(L.id) + 1, title: L.title, stand: L.stand, atq: L.atq, min,
      blocks: L.blocks, tags: L.tags, og: L.og || null, book: (L.book || BOOK[L.id]) ? checkBook({ ...L, book: L.book || BOOK[L.id] }) : null, next: L.next || null, cards: L.cards || [], videos: VIDEOS[L.id] || [],
      quiz: mk(L.quiz, 'q'),
      // ids follow the written order (p1..p4 are the lesson's own, then the bank); the list is shown easy to hard
      prac: mk(pracAll, 'p').map((id, i) => [id, i]).sort((x, y) => RANK[questions[x[0]].d] - RANK[questions[y[0]].d] || x[1] - y[1]).map((x) => x[0]),
    };
    // one practice question after each section of the notes, matched to that section
    lessons[L.id].qc = quickChecks(lessons[L.id].blocks, lessons[L.id].prac, questions);
    lessons[L.id].ext = EXTERNAL[L.id] || [];
  }
  if (warn.length) console.warn('translation gaps:\n' + warn.slice(0, 40).join('\n') + (warn.length > 40 ? `\n…${warn.length - 40} more` : ''));
  const d = new Date();
  return {
    version: `${d.getFullYear()}.${d.getMonth() + 1}.${d.getDate()}-${Object.keys(lessons).length}`,
    builtAt: d.toISOString(),
    plannedLessons: 42,
    guide, schedule, topics, shapes, units, sources, lessons, questions, og22: OG22, og22id: OG22_ID, ogqr19: OGQR19, extAll: EXT_ALL,
  };
}
