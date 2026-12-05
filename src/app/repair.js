// Mistake repair.
// A miss puts its idea into "fix": the student says what went wrong and writes one line on what to do next time,
// then answers 3 NEW questions on the same idea. 2 of 3 right fixes it for today; otherwise 3 more. After that the
// idea comes back as one new question after 1, 3 and 7 days; a miss anywhere starts it over.
// Questions come from the official books first (the student opens the book and enters a letter); the course's own
// questions only fill the gaps. Every state is worked out from the answer events, so it syncs like everything else.
import { C, lessonNum, BOOKS } from './course.js';
import { eventsOf } from './metrics.js';
import { L } from './i18n.js';
import { ls, shuffle } from './util.js';
import { S } from './store.js';

const DAY = 864e5, SLACK = 3 * 36e5; // a little slack so "tomorrow morning" counts as a day
export const GAPS = [1, 3, 7];
export const ROUND = 3, PASS = 2;
// what went wrong, with a hint for each, and ready lines for "Next time I will…"
export const ERR_TYPES = [
  ['concept', 'Concept', 'I did not know the rule or idea'],
  ['setup', 'Setup', 'I knew the idea but set it up wrong'],
  ['arithmetic', 'Arithmetic', 'Right setup, slip in the calculation'],
  ['misread', 'Misread', 'I answered a different question'],
  ['time', 'Time', 'I rushed or ran out of time'],
];
export const ERR_LABEL = Object.fromEntries(ERR_TYPES.map(([k, l]) => [k, l]));
// older answers used other names
const ERR_OLD = { careless: 'arithmetic', timing: 'time' };
export const errKey = (k) => ERR_OLD[k] || k || '';
export const NEXT_LINES = {
  concept: ['reread the rule in the lesson before I start', 'write the formula down first, then put the numbers in', 'check which idea the question is really testing'],
  setup: ['write what each letter stands for before I set up', 'label every number with its unit', 'test my equation with a small number before I solve'],
  arithmetic: ['write each step on paper instead of in my head', 'check the last step by plugging the answer back in', 'estimate first, then compare with my result'],
  misread: ['underline what the question asks for before I start', 'reread the last sentence before I pick an answer', 'check whether it asks for a part, the whole or the difference'],
  time: ['make a plan within 45 seconds or guess and move on', 'stop at 3 minutes, guess smart and move on', 'estimate before I calculate exactly'],
};

const SKIP = new Set(['ai', 'card', 'book', 'video']);
const RANK = { e: 0, m: 1, h: 2 };
// lessons about the test itself: their questions belong to their topic
const BROAD = new Set(['u0l1', 'u0l4']);

/* ---------- ideas and their question pools ---------- */
let IX = null;
function index() {
  if (IX && IX.c === C.content) return IX;
  const offLesson = {}; // official question id -> lesson that lists it
  for (const lid of C.order) for (const b of C.lessons[lid].book || []) if (C.sources[b.src]?.keyed) for (const n of b.n) offLesson[`${b.src}-${n}`] = lid;
  const pools = {};
  const add = (idea, kind, qid) => { (pools[idea] ||= { off: [], course: [] })[kind].push(qid); };
  for (const q of Object.values(C.questions)) {
    if (!q.book || q.geo || !C.topics[q.tag]) continue;
    const lid = offLesson[q.id];
    if (lid && !BROAD.has(lid)) add(lid, 'off', q.id);
    add('t:' + q.tag, 'off', q.id);
  }
  // the course's practice questions; the check quizzes stay for checking
  for (const lid of C.order) for (const qid of C.lessons[lid].prac || []) {
    const q = C.questions[qid]; if (!q) continue;
    if (!BROAD.has(lid)) add(lid, 'course', qid);
    if (C.topics[q.tag]) add('t:' + q.tag, 'course', qid);
  }
  const byNum = (a, b) => (C.questions[a].book < C.questions[b].book ? -1 : C.questions[a].book > C.questions[b].book ? 1 : C.questions[a].n - C.questions[b].n);
  for (const p of Object.values(pools)) p.off.sort(byNum);
  IX = { c: C.content, offLesson, pools };
  return IX;
}
export const officialLesson = (qid) => index().offLesson[qid] || null;
export const poolOf = (idea) => index().pools[idea] || { off: [], course: [] };

// the idea a question belongs to: a lesson id, or 't:<topic>' for official questions outside the lessons
export function ideaOf(qid) {
  const q = C.questions[qid];
  if (!q || q.geo) return null;
  const topic = C.topics[q.tag] ? 't:' + q.tag : null;
  if (q.book) { const lid = index().offLesson[qid]; return lid && !BROAD.has(lid) ? lid : topic; }
  if (q.lesson) return BROAD.has(q.lesson) ? topic : q.lesson;
  return null;
}
export const isTopicIdea = (idea) => String(idea).startsWith('t:');
export function ideaLabel(idea) {
  if (!idea) return '';
  if (isTopicIdea(idea)) return L(C.topics[idea.slice(2)]) || idea.slice(2);
  const Ls = C.lessons[idea]; return Ls ? `${lessonNum(idea)} ${L(Ls.title)}` : idea;
}
export const ideaTopic = (idea) => (isTopicIdea(idea) ? idea.slice(2) : (C.lessons[idea]?.tags || [])[0] || idea);
export const ideaHref = (idea) => (isTopicIdea(idea) ? `#bank-t-${idea.slice(2)}` : `#bank-${idea}`);

/* ---------- where each idea stands ---------- */
export function ideaStates(pid) {
  const st = {};
  for (const e of eventsOf(pid)) {
    if (!e.q || SKIP.has(e.s)) continue;
    const idea = ideaOf(e.q); if (!idea) continue;
    const s = (st[idea] ||= { idea, phase: null, eps: [], n: 0, ok: 0, res: [], rounds: 0 });
    s.n++; if (e.ok) s.ok++;
    if (e.nt) { s.note = e.nt; s.noteTs = e.ts; }
    if (e.et) s.et = errKey(e.et);
    if (s.phase === 'repair') {
      if (e.s === 'fix') {
        s.res.push(e.ok ? 1 : 0);
        if (s.res.length >= ROUND) {
          if (s.res.reduce((a, b) => a + b, 0) >= PASS) { s.phase = 'spaced'; s.stage = 0; s.base = e.ts; s.ep.fixedAt = e.ts; s.res = []; }
          else { s.rounds++; s.res = []; }
        }
      } else if (!e.ok) s.lastMiss = e;
      continue;
    }
    if (s.phase === 'spaced' && e.s === 'rev' && e.ok) {
      s.stage++; s.base = e.ts;
      if (s.stage >= GAPS.length) { s.phase = 'clear'; s.ep.clearAt = e.ts; }
      continue;
    }
    if (!e.ok) { s.ep = { since: e.ts }; s.eps.push(s.ep); s.phase = 'repair'; s.since = e.ts; s.res = []; s.rounds = 0; s.lastMiss = e; }
  }
  for (const s of Object.values(st)) if (s.phase === 'spaced') s.dueAt = s.base + GAPS[s.stage] * DAY - SLACK;
  return st;
}
// ideas to fix now, reviews due now, reviews later
export function repairQueue(pid, now = Date.now()) {
  const st = ideaStates(pid);
  const fix = [], due = [], later = [];
  for (const s of Object.values(st)) {
    if (s.phase === 'repair') fix.push(s);
    else if (s.phase === 'spaced') (s.dueAt <= now ? due : later).push(s);
  }
  fix.sort((a, b) => a.since - b.since); due.sort((a, b) => a.dueAt - b.dueAt); later.sort((a, b) => a.dueAt - b.dueAt);
  return { fix, due, later, st };
}

/* ---------- picking new questions ---------- */
// per person on this device: whether the books are at hand (official questions need the exact book)
// (kept in memory too, so the choice holds for this visit even where the browser blocks storage)
const booksMem = {};
const booksKey = () => `qd1:books:${S.pid || ''}`;
const booksVal = () => booksMem[booksKey()] ?? ls.get(booksKey());
export const useBooks = () => BOOKS && booksVal() !== false;
export const setUseBooks = (v) => { booksMem[booksKey()] = !!v; ls.set(booksKey(), !!v); };
// whether this device has answered the books question (the first official question asks it once)
export const booksAsked = () => { if (!BOOKS) return true; const v = booksVal(); return v === true || v === false; };

function attempts(pid) {
  const m = new Map();
  for (const e of eventsOf(pid)) if (e.q && e.s !== 'card' && e.s !== 'video') m.set(e.q, { ts: e.ts, ok: !!e.ok });
  return m;
}
// n questions on an idea: official ones not tried yet first, then course ones not tried yet, then a close idea
// (the same topic in other lessons), and only then questions tried longest ago. Never one in `avoid`.
// kind: off | course (same idea), near-off | near-course (close idea), again (tried before)
export function pickFor(pid, idea, n, { avoid = new Set(), d = 'm', books = useBooks(), att = attempts(pid) } = {}) {
  const out = []; const used = new Set(avoid);
  const dist = (id) => Math.abs((RANK[C.questions[id]?.d] ?? 1) - (RANK[d] ?? 1));
  const order = (ids) => shuffle(ids).sort((x, y) => dist(x) - dist(y));
  const take = (ids, kind) => { for (const id of ids) { if (out.length >= n) return; if (used.has(id) || !C.questions[id]) continue; used.add(id); out.push({ qid: id, kind }); } };
  const pools = [poolOf(idea)];
  if (!isTopicIdea(idea)) for (const tg of C.lessons[idea]?.tags || []) pools.push(poolOf('t:' + tg));
  pools.forEach((p, i) => {
    if (out.length >= n) return;
    const pre = i ? 'near-' : '';
    if (books) take(order(p.off.filter((q) => !att.has(q))), pre + 'off');
    take(order(p.course.filter((q) => !att.has(q))), pre + 'course');
  });
  if (out.length < n) {
    const p = pools[0];
    const seen = [...(books ? p.off : []), ...p.course].filter((q) => att.has(q)).sort((a, b) => (att.get(b).ok - att.get(a).ok) || (att.get(a).ts - att.get(b).ts));
    take(seen, 'again');
  }
  return out;
}
// one list from several, taking turns, so the same topic does not come twice in a row
function interleave(lists) {
  const out = []; const ls2 = lists.map((l) => [...l]);
  while (ls2.some((l) => l.length)) for (const l of ls2) if (l.length) out.push(l.shift());
  return out;
}
// questions to fix the given ideas: what is left of each idea's round, taking turns between ideas
export function fixItems(pid, states, opts = {}) {
  const att = attempts(pid);
  const avoid = new Set();
  const lists = states.map((s) => {
    const left = ROUND - (s.res?.length || 0);
    if (s.lastMiss?.q) avoid.add(s.lastMiss.q);
    const got = pickFor(pid, s.idea, left, { ...opts, att, avoid, d: C.questions[s.lastMiss?.q]?.d || 'm' });
    got.forEach((x) => avoid.add(x.qid));
    return got.map((x) => ({ qid: x.qid, fix: s.idea, k: x.kind }));
  });
  return interleave(lists);
}
// one question for each idea due for review; ideas from different topics take turns
export function reviewItems(pid, states, opts = {}) {
  const att = attempts(pid);
  const avoid = new Set();
  const byTopic = {};
  for (const s of states) (byTopic[ideaTopic(s.idea)] ||= []).push(s);
  const order = interleave(Object.values(byTopic));
  const out = [];
  for (const s of order) {
    const got = pickFor(pid, s.idea, 1, { ...opts, att, avoid, d: 'm' })[0];
    if (!got) continue;
    avoid.add(got.qid);
    out.push({ qid: got.qid, rev: s.idea, k: got.kind, stage: s.stage });
  }
  return out;
}
// how much of an idea's bank is done
export function bankStats(idea, att) {
  const p = poolOf(idea);
  const st = (ids) => { let ok = 0, no = 0; for (const q of ids) { const a = att.get(q); if (a) (a.ok ? ok++ : no++); } return { n: ids.length, ok, no, tried: ok + no }; };
  return { off: st(p.off), course: st(p.course) };
}
export { attempts };
