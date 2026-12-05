// Where a student stands in every lesson and in each of its five parts.
// One pass over the events, shared by the course sidebar, the lesson page, Today and the Course page.
import { S, myState } from './store.js';
import { C, bookFor, selfMarkedId, unitOf, BOOKS } from './course.js';
import { eventsOf, lessonStats, timeOf } from './metrics.js';

export const PARTS = ['watch', 'learn', 'check', 'prac', 'book', 'review'];

// first and latest try for every question id
export function attemptMap(events) {
  const m = new Map();
  for (const e of events) {
    if (!e.q || e.s === 'ai') continue;
    const a = m.get(e.q);
    if (!a) m.set(e.q, { first: e.ok ? 1 : 0, last: e.ok ? 1 : 0, n: 1, ts: e.ts });
    else { a.last = e.ok ? 1 : 0; a.n++; a.ts = e.ts; }
  }
  return m;
}
// new: never tried · ok: right on the first try · fix: wrong first, right later · no: latest try wrong
export const qState = (a) => (!a ? 'new' : a.last ? (a.first ? 'ok' : 'fix') : 'no');
export const solved = (s) => s === 'ok' || s === 'fix';

// Book entries of a lesson, expanded to items with their question ids
export function bookGroups(lid) {
  if (!BOOKS) return [];
  return bookFor(lid).map((b) => {
    const src = C.sources[b.src] || {};
    const keyed = !!src.keyed;
    const items = (b.n || []).map((n) => ({ n, qid: keyed ? `${b.src}-${n}` : selfMarkedId(b.src, b.ch, n), keyed, src: b.src, ch: b.ch }));
    return { src: b.src, ch: b.ch ?? null, p: b.p ?? null, keyed, items };
  }).filter((g) => g.items.length);
}

// How much of Learn is read: how far you scrolled, capped by reading time
// (half the expected minutes reads as the whole lesson), so jumping straight to Practice does not count as reading.
export function readShare(scroll, readMs, expMs) { return Math.max(0, Math.min(scroll || 0, (readMs || 0) / (0.5 * (expMs || 600000)))); }
function learnPct(lid, st, s) {
  const Ls = C.lessons[lid];
  const pos = st.lessonPos?.[lid];
  if (!pos) return 0;
  const nb = (Ls.blocks || []).length || 1;
  const fromBlock = pos.b > 0 ? Math.min(1, (pos.b + 1) / nb) : 0;
  return readShare(Math.max(pos.r || 0, fromBlock), s.readMs, s.expMs);
}

export function courseProgress(pid = S.pid) {
  const events = eventsOf(pid);
  const { byCtx } = timeOf(pid);
  const stats = lessonStats(pid, events, byCtx);
  const att = attemptMap(events);
  const st = (pid === S.pid ? myState() : S.state[pid]) || {};
  const lessons = {};
  for (const lid of C.order) {
    const Ls = C.lessons[lid];
    const s = stats[lid];
    const lp = learnPct(lid, st, s);
    const quizIds = Ls.quiz || [];
    const checkTried = quizIds.filter((q) => att.has(q)).length;
    const pracIds = Ls.prac || [];
    const pst = pracIds.map((q) => qState(att.get(q)));
    const groups = bookGroups(lid);
    const bItems = groups.flatMap((g) => g.items);
    const bst = bItems.map((it) => qState(att.get(it.qid)));
    const cards = Ls.cards || [];
    const cardsSeen = cards.filter((_, i) => att.has(`card:${lid}:${i}`)).length;
    const vids = (Ls.videos || []).length;
    const va = att.get(`video:${lid}`);
    const watched = !!(va && va.last);
    const parts = {
      watch: { n: watched ? 1 : 0, of: 1, done: !vids || watched, none: !vids, vids },
      learn: { pct: lp, done: lp >= 0.9, readMs: s.readMs, expMs: s.expMs },
      check: { n: checkTried, of: quizIds.length, done: s.mastered, best: s.best, runs: s.runs },
      prac: { n: pst.filter(solved).length, of: pracIds.length, wrong: pst.filter((x) => x === 'no').length, tried: pst.filter((x) => x !== 'new').length, done: pracIds.length > 0 && pst.every(solved) },
      book: { n: bst.filter(solved).length, of: bItems.length, tried: bst.filter((x) => x !== 'new').length, wrong: bst.filter((x) => x === 'no').length, done: bItems.length === 0 || bst.every((x) => x !== 'new'), none: bItems.length === 0 },
      review: { n: cardsSeen, of: cards.length, done: cards.length === 0 || cardsSeen === cards.length, none: cards.length === 0 },
    };
    const started = s.opened || watched || lp > 0.04 || checkTried > 0 || parts.prac.tried > 0 || parts.book.tried > 0;
    lessons[lid] = { status: s.mastered ? 'done' : started ? 'half' : 'todo', parts, stats: s };
  }
  const units = {};
  for (const u of C.units) {
    const ready = u.lessons.filter((id) => C.lessons[id]);
    const done = ready.filter((id) => lessons[id].status === 'done').length;
    const any = ready.some((id) => lessons[id].status !== 'todo');
    units[u.id] = { ready: ready.length, done, status: ready.length && done === ready.length ? 'done' : any ? 'half' : 'todo' };
  }
  const mastered = C.order.filter((id) => lessons[id].status === 'done').length;
  return { lessons, units, mastered, total: C.order.length, att, events, st };
}

// Unit timed set: best finished score per unit (events carry ut: <unit id>)
export function unitSetBest(events, uid) {
  const runs = {};
  for (const e of events) if (e.ut === uid && e.q) (runs[e.run || 'x'] ||= new Map()).set(e.q, e.ok ? 1 : 0);
  let best = null;
  for (const m of Object.values(runs)) { const ok = [...m.values()].filter(Boolean).length; if (!best || ok > best.ok) best = { ok, n: m.size }; }
  return best;
}

// The place to continue: last lesson part (and question), else the first lesson not yet mastered
export function continueTarget(P) {
  const st = P.st || {};
  const last = st.last || {};
  if (last.lid && C.lessons[last.lid]) return { lid: last.lid, part: PARTS.includes(last.part) ? last.part : 'learn', q: last.q || null, of: last.of || null, resume: true };
  const lid = C.order.find((id) => P.lessons[id].status !== 'done') || C.order[0];
  return lid ? { lid, part: P.lessons[lid].parts.watch.done ? 'learn' : 'watch', q: null, resume: false } : null;
}
export { unitOf };

// Khan-style mastery level of one lesson: 4 Mastered (check quiz 70%+, the course's own rule),
// 3 Proficient, 2 Familiar, 1 Attempted, 0 Not started. Points give a course share like Khan Academy.
export const LEVELS = ['Not started', 'Attempted', 'Familiar', 'Proficient', 'Mastered'];
export const LEVEL_POINTS = [0, 0, 50, 80, 100];
export function masteryLevel(LP) {
  if (!LP) return 0;
  if (LP.status === 'done') return 4;
  const p = LP.parts; const s = LP.stats || {};
  const pracShare = p.prac.of ? p.prac.n / p.prac.of : 0;
  if ((s.best != null && s.best >= 0.5) || pracShare >= 0.5) return 3;
  if (p.check.n > 0 || p.prac.tried >= 3 || p.learn.pct >= 0.5) return 2;
  if (LP.status === 'half') return 1;
  return 0;
}
export function masteryShare(P, ids = C.order) {
  if (!ids.length) return 0;
  return ids.reduce((a, id) => a + LEVEL_POINTS[masteryLevel(P.lessons[id])], 0) / (ids.length * 100);
}
