import { S } from './store.js';
import { C } from './course.js';
import { dayKey, dayFromKey, startOfWeek, median, clamp } from './util.js';

const DAY = 864e5;
export const RUSH_MS = 30000, STUCK_MS = 210000, TARGET_MS = 128000;
export const ACTIVE_DAY_MS = 15 * 60000, DAY_CAP_MS = 3 * 36e5;

export function eventsOf(pid) {
  const out = [];
  for (const d of Object.values(S.ev)) if (d && d.pid === pid && Array.isArray(d.e)) out.push(...d.e);
  out.sort((a, b) => a.ts - b.ts);
  return out;
}
export function timeOf(pid) {
  const byDay = {}, byCtx = {};
  for (const d of Object.values(S.ev)) {
    if (!d || d.pid !== pid || !d.t) continue;
    for (const [k, v] of Object.entries(d.t)) {
      byDay[d.day] = (byDay[d.day] || 0) + v;
      byCtx[k] = (byCtx[k] || 0) + v;
    }
  }
  return { byDay, byCtx };
}
export function periodStart(period) {
  const now = Date.now();
  if (period === 'week') return startOfWeek(now);
  if (period === '4w') { const d = new Date(now - 27 * DAY); d.setHours(0, 0, 0, 0); return d.getTime(); }
  return 0;
}

// Per-question attempt history (for review queue and discipline)
function history(events) {
  const h = {};
  for (const e of events) {
    if (!e.q || e.s === 'ai' || e.s === 'card' || e.s === 'book' || e.s === 'video') continue;
    (h[e.q] ||= []).push(e);
  }
  return h;
}
const STEPS = [1, 3, 7];
export function reviewQueue(pid, now = Date.now()) {
  const h = history(eventsOf(pid));
  const due = [], later = [];
  for (const [qid, at] of Object.entries(h)) {
    let lastMiss = -1;
    at.forEach((e, i) => { if (!e.ok) lastMiss = i; });
    if (lastMiss < 0) continue;
    const after = at.slice(lastMiss + 1).filter((e) => e.ok);
    if (after.length >= STEPS.length) continue;
    const base = after.length ? after[after.length - 1].ts : at[lastMiss].ts;
    const dueAt = base + STEPS[after.length] * DAY - 3 * 36e5; // a little slack so "tomorrow morning" counts
    const item = { qid, dueAt, stage: after.length, missTs: at[lastMiss].ts, et: at[lastMiss].et };
    (dueAt <= now ? due : later).push(item);
  }
  due.sort((a, b) => a.dueAt - b.dueAt); later.sort((a, b) => a.dueAt - b.dueAt);
  return { due, later };
}
export function cardsDue(pid, now = Date.now()) {
  const ev = eventsOf(pid).filter((e) => e.s === 'card');
  const last = {};
  for (const e of ev) { const c = last[e.q] || { n: 0 }; c.n = e.ok ? c.n + 1 : 0; c.ts = e.ts; last[e.q] = c; }
  const out = [];
  const opened = openedLessons(pid);
  for (const lid of C.order) {
    if (!opened.has(lid)) continue;
    (C.lessons[lid].cards || []).forEach((card, i) => {
      const id = `card:${lid}:${i}`;
      const st = last[id];
      const gap = st ? [1, 3, 7, 14, 30][Math.min(st.n, 4)] * DAY : 0;
      if (!st || st.ts + gap - 3 * 36e5 <= now) out.push({ id, lid, i, card });
    });
  }
  return out;
}
export function openedLessons(pid) {
  const { byCtx } = timeOf(pid);
  const s = new Set();
  for (const [k, v] of Object.entries(byCtx)) if (k.startsWith('L:') && v > 20000) s.add(k.slice(2));
  for (const e of eventsOf(pid)) if (e.s === 'quiz' && e.q) { const q = C.questions[e.q]; if (q?.lesson) s.add(q.lesson); }
  return s;
}

export function lessonStats(pid, events = eventsOf(pid), byCtx = timeOf(pid).byCtx) {
  const out = {};
  for (const lid of C.order) {
    const L = C.lessons[lid];
    const readMs = byCtx[`L:${lid}`] || 0;
    const expMs = (L.min || 10) * 60000;
    const quizIds = new Set(L.quiz || []);
    const runs = {};
    for (const e of events) if (e.s === 'quiz' && quizIds.has(e.q)) (runs[e.run || 'x'] ||= []).push(e);
    const runList = Object.values(runs).map((r) => { const seen = new Map(); for (const e of r) if (!seen.has(e.q)) seen.set(e.q, e); const arr = [...seen.values()]; return { n: arr.length, ok: arr.filter((e) => e.ok).length, ts: arr[0].ts, complete: arr.length >= quizIds.size }; }).sort((a, b) => a.ts - b.ts);
    const done = runList.filter((r) => r.complete);
    const first = done[0];
    const best = done.reduce((m, r) => Math.max(m, r.ok / r.n), 0);
    const firstScore = first ? first.ok / first.n : null;
    const mastered = done.length > 0 && best >= 0.7;
    const depth = readMs / expMs;
    out[lid] = {
      readMs, expMs, depth, runs: done.length, firstScore, best: done.length ? best : null, mastered,
      opened: readMs > 20000 || runList.length > 0,
      skim: first != null && depth < 0.4 && firstScore < 0.6,
      retakeOnly: mastered && firstScore < 0.7,
    };
  }
  return out;
}

export function personMetrics(pid, period = 'all') {
  const from = periodStart(period);
  const all = eventsOf(pid);
  const { byDay, byCtx } = timeOf(pid);
  const lessons = lessonStats(pid, all, byCtx);
  const ev = all.filter((e) => e.ts >= from);
  // self-marked book answers (s: 'book') count in time and in the Book row, never in accuracy
  const answers = ev.filter((e) => e.q && e.s !== 'card' && e.s !== 'book' && e.s !== 'video');
  const bookEv = ev.filter((e) => e.q && e.s === 'book');
  const bookLast = new Map(); for (const e of bookEv) bookLast.set(e.q, e.ok ? 1 : 0);
  const book = { n: bookLast.size, ok: [...bookLast.values()].filter(Boolean).length };
  // first attempt ever per question; counted in the period if it happened in the period
  const firstSeen = new Map();
  for (const e of all) if (e.q && e.s !== 'card' && e.s !== 'book' && e.s !== 'video' && !firstSeen.has(e.q)) firstSeen.set(e.q, e);
  const firsts = [...firstSeen.values()].filter((e) => e.ts >= from && e.s !== 'ai');
  const acc = (arr) => ({ n: arr.length, ok: arr.filter((e) => e.ok).length, r: arr.length ? arr.filter((e) => e.ok).length / arr.length : null });
  const qOf = (e) => C.questions[e.q] || { tag: e.tp, d: e.d };
  const group = (key) => { const g = {}; for (const e of firsts) { const k = key(qOf(e), e); if (!k) continue; (g[k] ||= []).push(e); } return Object.fromEntries(Object.entries(g).map(([k, v]) => [k, acc(v)])); };
  const timed = answers.filter((e) => e.ms > 0 && e.s !== 'og');
  const timedAll = answers.filter((e) => e.ms > 0);
  const rushed = timedAll.filter((e) => e.ms < RUSH_MS && !e.ok).length;
  const stuck = timedAll.filter((e) => e.ms > STUCK_MS).length;
  const errTypes = { concept: 0, careless: 0, timing: 0, misread: 0, none: 0 };
  for (const e of answers) if (!e.ok) errTypes[e.et || 'none']++;
  // review discipline: misses whose 7-day window has closed (or that were fixed), share fixed within 7 days
  const h = history(all);
  let eligible = 0, fixed = 0;
  const now = Date.now();
  for (const at of Object.values(h)) {
    at.forEach((e, i) => {
      if (e.ok || e.ts < from) return;
      const fixedIn = at.slice(i + 1).find((x) => x.ok && x.ts - e.ts <= 7 * DAY && x.ts - e.ts > 60000);
      if (fixedIn) { eligible++; fixed++; } else if (now - e.ts > 7 * DAY) eligible++;
    });
  }
  const discipline = eligible ? fixed / eligible : null;
  // time and consistency
  const days = Object.entries(byDay).filter(([k]) => dayFromKey(k).getTime() >= from);
  const focusedMs = days.reduce((s, [, v]) => s + v, 0);
  const cappedMs = days.reduce((s, [, v]) => s + Math.min(v, DAY_CAP_MS), 0);
  const activeDays = days.filter(([, v]) => v >= ACTIVE_DAY_MS).length;
  const firstDay = Object.keys(byDay).sort()[0];
  const startTs = Math.max(from, firstDay ? dayFromKey(firstDay).getTime() : now);
  const spanDays = Math.max(1, Math.floor((new Date().setHours(0, 0, 0, 0) - new Date(startTs).setHours(0, 0, 0, 0)) / DAY) + 1);
  const consistency = firstDay ? clamp(activeDays / spanDays, 0, 1) : 0;
  // zero-day streak at the end
  let zeroStreak = 0;
  if (firstDay && (byDay[dayKey(now)] || 0) < ACTIVE_DAY_MS) {
    for (let i = 1; i <= 30; i++) { const k = dayKey(now - i * DAY); if (k < firstDay || (byDay[k] || 0) >= ACTIVE_DAY_MS) break; zeroStreak++; }
  }
  // lessons
  const lv = Object.entries(lessons);
  const opened = lv.filter(([, l]) => l.opened).length;
  const mastered = lv.filter(([, l]) => l.mastered).length;
  const skimmed = lv.filter(([, l]) => l.skim).map(([id]) => id);
  const retakeOnly = lv.filter(([, l]) => l.retakeOnly).map(([id]) => id);
  const coverage = C.order.length ? mastered / C.order.length : 0;
  // performance
  const mh = acc(firsts.filter((e) => ['m', 'h'].includes(qOf(e).d)));
  const allFirst = acc(firsts);
  const mocks = [...(S.state[pid]?.mocks || [])].sort((a, b) => (a.date < b.date ? -1 : 1));
  const lastMock = mocks[mocks.length - 1] || null;
  let perf = null;
  if (mh.n >= 10) {
    perf = mh.r * (0.6 + 0.4 * coverage);
    if (lastMock?.quant) perf = 0.8 * perf + 0.2 * clamp((lastMock.quant - 60) / 30, 0, 1);
  }
  const effort = (cappedMs / 60000) * (0.5 + 0.5 * (discipline ?? 1)) * (0.5 + 0.5 * consistency);
  const med = median(timed.map((e) => e.ms));
  const flags = [];
  if (skimmed.length) flags.push({ k: 'skim', n: skimmed.length, ids: skimmed });
  if (timedAll.length >= 10 && rushed / timedAll.length >= 0.1) flags.push({ k: 'rushed', r: rushed / timedAll.length });
  if (eligible >= 5 && discipline < 0.5) flags.push({ k: 'review', r: discipline });
  if (opened - mastered >= 4) flags.push({ k: 'gap', opened, mastered });
  if (retakeOnly.length >= 2) flags.push({ k: 'retake', n: retakeOnly.length });
  if (zeroStreak >= 3) flags.push({ k: 'zero', n: zeroStreak });
  if (timedAll.length >= 10 && stuck / timedAll.length >= 0.15) flags.push({ k: 'stuck', r: stuck / timedAll.length });
  return {
    pid, period, focusedMs, cappedMs, activeDays, spanDays, consistency, zeroStreak, byDay, byCtx,
    answers: answers.length, firsts: firsts.length, allFirst, mh, book,
    byTopic: group((q) => q.tag), byDiff: group((q) => q.d), byShape: group((q) => q.shape), bySource: group((q, e) => e.s),
    median: med, rushed, stuck, timedN: timedAll.length, errTypes, eligible, fixed, discipline,
    lessons, opened, mastered, coverage, skimmed, retakeOnly,
    mocks, lastMock, perf, effort, flags,
  };
}

export function ranks(pids, period) {
  const ms = pids.map((p) => personMetrics(p, period));
  const effort = [...ms].sort((a, b) => b.effort - a.effort);
  const perf = [...ms].sort((a, b) => (b.perf ?? -1) - (a.perf ?? -1));
  return { ms, effort, perf };
}

export function weakestTopics(m, min = 3) {
  return Object.entries(m.byTopic).filter(([k, v]) => k && k !== 'geo' && v.n >= min).sort((a, b) => a[1].r - b[1].r).map(([k, v]) => ({ tag: k, ...v }));
}

// ---- v3 helpers for Today and the group charts
// What kind of study a time context is: lessons (reading, quizzes, course map, guide) or practice (sets, book log, review)
export const ctxKind = (k) => (/^(L:|Q:)/.test(k) || k === 'C' || k === 'G' ? 'learn' : (k === 'P' || k === 'B' || k === 'R' ? 'prac' : null));
export function studyByDay(pid, n = 14, now = Date.now()) {
  const out = [];
  const idx = {};
  for (let i = n - 1; i >= 0; i--) { const k = dayKey(now - i * DAY); idx[k] = out.length; out.push({ day: k, learn: 0, prac: 0 }); }
  for (const d of Object.values(S.ev)) {
    if (!d || d.pid !== pid || !d.t || !(d.day in idx)) continue;
    const row = out[idx[d.day]];
    for (const [k, v] of Object.entries(d.t)) { const kind = ctxKind(k); if (kind) row[kind] += v; }
  }
  return out;
}
export function studyByWeek(pid, n = 8, now = Date.now()) {
  const wk0 = startOfWeek(now);
  const out = Array.from({ length: n }, (_, i) => ({ from: wk0 - (n - 1 - i) * 7 * DAY, ms: 0 }));
  for (const d of Object.values(S.ev)) {
    if (!d || d.pid !== pid || !d.t) continue;
    const ts = dayFromKey(d.day).getTime();
    const i = Math.floor((ts - out[0].from) / (7 * DAY));
    if (i < 0 || i >= n) continue;
    for (const v of Object.values(d.t)) out[i].ms += v;
  }
  return out;
}
export function streakDays(pid, now = Date.now()) {
  const { byDay } = timeOf(pid);
  let n = 0;
  let i = (byDay[dayKey(now)] || 0) >= ACTIVE_DAY_MS ? 0 : 1;
  for (; i < 400; i++) { if ((byDay[dayKey(now - i * DAY)] || 0) >= ACTIVE_DAY_MS) n++; else break; }
  return n;
}
export function lastActive(pid) {
  let ts = 0;
  for (const d of Object.values(S.ev)) if (d && d.pid === pid && Array.isArray(d.e)) for (const e of d.e) if (e.ts > ts) ts = e.ts;
  if (!ts) for (const d of Object.values(S.ev)) if (d && d.pid === pid && d.t && Object.keys(d.t).length) ts = Math.max(ts, dayFromKey(d.day).getTime() + 12 * 36e5);
  return ts || null;
}
// first try on each question (course, book keyed, OG), oldest first
export function firstTries(pid) {
  const seen = new Map();
  for (const e of eventsOf(pid)) if (e.q && e.s !== 'card' && e.s !== 'book' && e.s !== 'video' && e.s !== 'ai' && !seen.has(e.q)) seen.set(e.q, e);
  return [...seen.values()];
}
