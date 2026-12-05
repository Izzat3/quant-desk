// Claude feedback (v3): short feedback after milestones (a unit finished, a unit timed set or practice set,
// a lesson that keeps going wrong, an Official Practice Exam) and a deep analysis of all activity.
// Saved in the coach collection: `${pid}_fb_${key}` and `${pid}_deep_${day}` (kind: 'fb' | 'deep').
import { S, put, myState, patchState } from './store.js';
import { C, lessonNum, unitOf } from './course.js';
import { t, L, getLang, fmtDate, fmtDateTime } from './i18n.js';
import { esc, icon, pct, hours, LETTERS, toast, copyText, dayKey } from './util.js';
import { md, snip } from './md.js';
import { ask, claudeState, errorText, langLine, toClaude, opensChat } from './claude.js';
import { personMetrics, eventsOf, cardsDue, studyByWeek, streakDays, timeOf, ctxKind } from './metrics.js';
import { repairQueue, ideaLabel } from './repair.js';
import { courseProgress, masteryLevel, LEVELS, unitSetBest, qState } from './progress.js';

const DAY = 864e5;
const EXAM = new Date(2027, 1, 6).getTime();
const name = (pid) => S.profiles[pid]?.name || pid;
const qText = (q) => (q && q.q ? snip(q.q.en || L(q.q), 170) : '');
const min = (ms) => Math.round(ms / 60000);

// ---------- what happened: milestones, newest first
export function milestones(pid = S.pid) {
  const P = courseProgress(pid);
  const ev = P.events;
  const out = [];
  // a unit finished (every ready lesson mastered)
  for (const u of C.units) {
    const ids = u.lessons.filter((id) => C.lessons[id]);
    if (!ids.length || !ids.every((id) => P.lessons[id].status === 'done')) continue;
    const qs = new Set(ids.flatMap((id) => C.lessons[id].quiz || []));
    const ts = ev.filter((e) => qs.has(e.q)).reduce((m, e) => Math.max(m, e.ts), 0);
    out.push({ key: `unit-${u.id}`, kind: 'unit', uid: u.id, ts, title: t('You finished Unit {u}: {name}', { u: u.id, name: L(u.title) }) });
  }
  // a unit timed set or a practice set (5+ answers in one run)
  const runs = {};
  for (const e of ev) if (e.run && e.q && (e.ut != null || e.s === 'set')) (runs[e.run] ||= []).push(e);
  for (const [rid, arr] of Object.entries(runs)) {
    const seen = new Map(); for (const e of arr) if (!seen.has(e.q)) seen.set(e.q, e);
    const list = [...seen.values()]; if (list.length < 5) continue;
    const ok = list.filter((e) => e.ok).length; const ut = list[0].ut;
    out.push({ key: `run-${rid}`, kind: 'run', run: rid, ts: list[list.length - 1].ts, ut,
      title: ut != null ? t('Unit {u} timed set: {a} of {b}', { u: ut, a: ok, b: list.length }) : t('Practice set: {a} of {b}', { a: ok, b: list.length }) });
  }
  // a lesson that keeps going wrong
  for (const lid of C.order) {
    const LP = P.lessons[lid]; if (LP.status === 'done') continue;
    const twice = LP.stats.runs >= 2 && (LP.stats.best ?? 0) < 0.7;
    const wrong = LP.parts.prac.wrong >= 5;
    if (!twice && !wrong) continue;
    const qs = new Set([...(C.lessons[lid].quiz || []), ...(C.lessons[lid].prac || [])]);
    const ts = ev.filter((e) => qs.has(e.q)).reduce((m, e) => Math.max(m, e.ts), 0);
    out.push({ key: `stuck-${lid}-${LP.stats.runs}-${Math.floor(LP.parts.prac.wrong / 5)}`, kind: 'stuck', lid, ts, title: t('Lesson {n} {title} keeps going wrong', { n: lessonNum(lid), title: L(C.lessons[lid].title) }) });
  }
  // an Official Practice Exam logged
  for (const m of (S.state[pid]?.mocks || [])) out.push({ key: `mock-${m.id}`, kind: 'mock', mock: m, ts: new Date(m.date).getTime() + 18 * 36e5, title: t('Official Practice Exam on {d}: Quant {q}', { d: m.date, q: m.quant }) });
  return out.sort((a, b) => b.ts - a.ts);
}
export const fbDocs = (pid = S.pid) => Object.entries(S.coach).filter(([, c]) => c && c.pid === pid && (c.kind === 'fb' || c.kind === 'deep')).sort((a, b) => b[1].at - a[1].at);
export function pending(pid = S.pid) {
  const skip = new Set((S.state[pid]?.fbSkip) || []);
  return milestones(pid).filter((m) => !S.coach[`${pid}_fb_${m.key}`] && !skip.has(m.key) && Date.now() - m.ts < 21 * DAY);
}

// ---------- the data Claude reads
function lessonLine(P, lid) {
  const Ls = C.lessons[lid]; const LP = P.lessons[lid]; const p = LP.parts; const s = LP.stats;
  return `${lessonNum(lid)} ${Ls.title.en} | ${LEVELS[masteryLevel(LP)]} | video ${p.watch.none ? 'none' : p.watch.done ? 'watched' : 'not watched'} | read ${min(s.readMs)}/${Ls.min} min (${Math.round(p.learn.pct * 100)}%) | quiz first ${s.firstScore == null ? '-' : Math.round(s.firstScore * 100) + '%'}, best ${s.best == null ? '-' : Math.round(s.best * 100) + '%'}, runs ${s.runs} | practice solved ${p.prac.n}/${p.prac.of}, wrong now ${p.prac.wrong} | book ${p.book.tried}/${p.book.of} logged, wrong ${p.book.wrong} | cards ${p.review.n}/${p.review.of}`;
}
function answerLine(e) {
  const q = C.questions[e.q];
  const where = q?.lesson ? lessonNum(q.lesson) : (e.s === 'og' ? 'Official Guide' : e.s);
  const tag = q?.tag || e.tp || '';
  const tp = C.topics[tag]?.en || tag;
  const parts = [`${new Date(e.ts).toISOString().slice(0, 10)}`, where, tp, q?.d || e.d || '', e.ok ? 'RIGHT' : 'WRONG', e.ms ? `${Math.round(e.ms / 1000)}s` : ''];
  if (!e.ok && q && typeof e.c === 'number' && typeof q.a === 'number') parts.push(`chose ${LETTERS[e.c]}, correct ${LETTERS[q.a]}`);
  if (!e.ok) parts.push(`reason: ${e.et || 'not given'}`);
  if (!e.ok && e.nt) parts.push(`next time: ${e.nt}`);
  if (e.s === 'fix' || e.s === 'rev') parts.push(e.s === 'fix' ? 'repair question' : 'spaced review');
  const tx = qText(q);
  return `- ${parts.filter(Boolean).join(' | ')}${tx ? ` | "${tx}"` : ''}`;
}
export function activityDigest(pid = S.pid) {
  const P = courseProgress(pid);
  const m = personMetrics(pid, 'all');
  const m4 = personMetrics(pid, '4w');
  const ev = P.events;
  const weeks = studyByWeek(pid, 8).map((w) => `${new Date(w.from).toISOString().slice(5, 10)}: ${hours(w.ms).toFixed(1)} h`).join(', ');
  const { byCtx } = timeOf(pid);
  let learn = 0, prac = 0; for (const [k, v] of Object.entries(byCtx)) { const kind = ctxKind(k); if (kind === 'learn') learn += v; if (kind === 'prac') prac += v; }
  const g = (obj, names) => Object.entries(obj).filter(([k]) => k && names[k]).sort((a, b) => b[1].n - a[1].n).map(([k, v]) => `${names[k].en}: ${v.ok}/${v.n}`).join('; ') || 'no data';
  const diffs = Object.entries(m.byDiff).map(([k, v]) => `${{ e: 'easy', m: 'medium', h: 'hard' }[k] || k}: ${v.ok}/${v.n}`).join('; ') || 'no data';
  const srcs = Object.entries(m.bySource).map(([k, v]) => `${k}: ${v.ok}/${v.n}`).join('; ') || 'no data';
  const units = C.units.filter((u) => u.lessons.some((id) => C.lessons[id])).map((u) => { const b = unitSetBest(ev, u.id); return `Unit ${u.id}: ${P.units[u.id].done}/${P.units[u.id].ready} lessons mastered, timed set best ${b ? `${b.ok}/${b.n}` : 'not tried'}`; }).join('\n');
  const misses = ev.filter((e) => e.q && !e.ok && e.s !== 'card' && e.s !== 'video' && e.s !== 'book').slice(-15).map(answerLine).join('\n');
  const mocks = (S.state[pid]?.mocks || []).map((x) => `${x.date}: Quant ${x.quant}${x.total ? `, total ${x.total}` : ''}`).join('; ') || 'none yet';
  const rq = repairQueue(pid);
  const rules = Object.values(rq.st).filter((s) => s.note).sort((a, b) => b.noteTs - a.noteTs).slice(0, 8).map((s) => `${ideaLabel(s.idea)}: next time I will ${s.note}`).join('\n- ');
  return `Student: ${name(pid)}. Goal: GMAT Focus Quant 85+. First attempt about 6 February 2027 (${Math.max(0, Math.ceil((EXAM - Date.now()) / DAY))} days left), deadline 1 March 2027. Today: ${new Date().toDateString()}.
Course: Quant Desk, Units 0-4 ready (25 lessons, each: free video, notes, 6-question check quiz with 70% to master, 24 practice questions, official book questions, formula cards). Units 5-8 are not ready yet.

TIME
- Weekly focused time, last 8 weeks: ${weeks}
- Last 4 weeks: ${hours(m4.focusedMs).toFixed(1)} h, active days ${m4.activeDays}/${m4.spanDays}, current streak ${streakDays(pid)} days, zero-day streak now ${m.zeroStreak}
- All time split: lessons ${hours(learn).toFixed(1)} h, practice ${hours(prac).toFixed(1)} h

LESSONS (level | video | reading | quiz | practice | book | cards)
${C.order.map((id) => lessonLine(P, id)).join('\n')}

UNITS
${units}

ACCURACY (first try only)
- All: ${m.allFirst.ok}/${m.allFirst.n}; medium and hard: ${m.mh.ok}/${m.mh.n}; last 4 weeks: ${m4.allFirst.ok}/${m4.allFirst.n}
- By topic: ${g(m.byTopic, C.topics)}
- By question shape: ${g(m.byShape, C.shapes)}
- By difficulty: ${diffs}
- By source: ${srcs}
- Self-marked book answers: ${m.book.ok}/${m.book.n} right

TIMING
- Median time per question ${m.median ? Math.round(m.median / 1000) + ' s' : '-'} (exam pace about 128 s); rushed wrong answers (under 30 s) ${m.rushed} of ${m.timedN}; stuck over 3:30 ${m.stuck}

ERRORS AND REVIEW
- Error reasons the student picked: concept ${m.errTypes.concept}, setup ${m.errTypes.setup}, arithmetic ${m.errTypes.arithmetic}, misread ${m.errTypes.misread}, time ${m.errTypes.time}, not given ${m.errTypes.none}
- Mistake repair: after a miss the student answers 3 new questions on the same idea (2 of 3 right fixes it), then one question after 1, 3 and 7 days. Ideas still to fix: ${rq.fix.length ? rq.fix.map((s) => ideaLabel(s.idea)).join('; ') : 'none'}; spaced reviews due now: ${rq.due.length}; misses fixed within 7 days: ${m.discipline == null ? '-' : Math.round(m.discipline * 100) + '%'} (${m.fixed}/${m.eligible}); formula cards due: ${cardsDue(pid).length}
- The student's own "next time I will" lines:${rules ? '\n- ' + rules : ' none yet'}
- Warning flags from the app: ${m.flags.map((f) => f.k).join(', ') || 'none'}
- Official Practice Exams: ${mocks}

LAST 15 MISSES
${misses || '- none'}`;
}
function focusFor(pid, ms) {
  const P = courseProgress(pid);
  const ev = P.events;
  if (ms.kind === 'unit') {
    const u = C.units.find((x) => x.id === ms.uid); const ids = u.lessons.filter((id) => C.lessons[id]);
    const qs = new Set(ids.flatMap((id) => [...(C.lessons[id].quiz || []), ...(C.lessons[id].prac || [])]));
    const wrong = ev.filter((e) => qs.has(e.q) && !e.ok).slice(-12).map(answerLine).join('\n');
    return `MILESTONE: the student just finished Unit ${u.id} (${u.title.en}): every lesson in it has a check quiz at 70% or more.\nUnit lessons:\n${ids.map((id) => lessonLine(P, id)).join('\n')}\nTimed set best: ${(() => { const b = unitSetBest(ev, u.id); return b ? `${b.ok}/${b.n}` : 'not tried yet'; })()}\nWrong answers in this unit (latest 12):\n${wrong || '- none'}`;
  }
  if (ms.kind === 'run') {
    const arr = ev.filter((e) => e.run === ms.run && e.q);
    const ok = arr.filter((e) => e.ok).length;
    return `MILESTONE: the student just finished ${ms.ut != null ? `the Unit ${ms.ut} timed set (10 mixed questions in 20 minutes, checked at the end like the exam)` : 'a timed practice set'}: ${ok} of ${arr.length} right, total time ${Math.round(arr.reduce((a, e) => a + (e.ms || 0), 0) / 60000)} min.\nEvery answer in the set:\n${arr.map(answerLine).join('\n')}`;
  }
  if (ms.kind === 'stuck') {
    const Ls = C.lessons[ms.lid]; const qs = new Set([...(Ls.quiz || []), ...(Ls.prac || [])]);
    return `MILESTONE: lesson ${lessonNum(ms.lid)} ${Ls.title.en} keeps going wrong (check quiz below 70% after several tries, or many practice misses).\n${lessonLine(P, ms.lid)}\nWhat the lesson teaches: ${(Ls.stand?.en || '').slice(0, 400)}\nAll attempts on its questions (latest 20):\n${ev.filter((e) => qs.has(e.q)).slice(-20).map(answerLine).join('\n')}`;
  }
  if (ms.kind === 'mock') return `MILESTONE: the student logged an Official Practice Exam on ${ms.mock.date}: Quant ${ms.mock.quant}${ms.mock.total ? `, total ${ms.mock.total}` : ''}. Compare it with the course data and earlier mocks.`;
  return '';
}
export function milestonePrompt(pid, ms) {
  return `You are a direct, encouraging GMAT Quant coach who reads a student's full study record. ${langLine()}
${focusFor(pid, ms)}

FULL STUDY RECORD
${activityDigest(pid)}

Write feedback on this milestone in at most 220 words with these headings: "How it went" (2-3 sentences with the key numbers), "What the mistakes say" (2-3 bullets: the pattern behind the misses, tied to topics, question shapes, timing or error reasons in the data), "Do this next" (2-3 numbered actions inside Quant Desk, naming lessons by number). Be honest: if the data shows skimming, guessing, skipped videos or skipped reviews, say so plainly. No greeting.`;
}
export function deepPrompt(pid) {
  return `You are an expert GMAT Quant coach and learning analyst. ${langLine()}
Below is everything the student did in the Quant Desk course. Find the student's precise problems, not general advice.

${activityDigest(pid)}

Write the analysis in at most 450 words with these headings:
"Main problems": 3 to 5 numbered problems, most costly first. For each: the problem in one line, the evidence (exact numbers, lesson numbers, topics or question shapes from the data), the likely cause, and the fix as one concrete action in the course (which lesson part, how many questions, by when).
"What is working": 2 bullets.
"Next 7 days": a short day-by-day plan that fits the student's real weekly time.
"Habits to watch": 1-2 bullets on study behaviour (pace, reviews, reading depth, consistency).
If the data is too thin for a claim, say what is missing instead of guessing. No greeting.`;
}

// ---------- running Claude and saving
function saveFb(pid, ms, text) {
  const id = ms ? `${pid}_fb_${ms.key}` : `${pid}_deep_${dayKey()}`;
  const doc = { pid, kind: ms ? 'fb' : 'deep', key: ms ? ms.key : 'deep', title: ms ? ms.title : t('Full activity analysis'), text, at: Date.now(), lang: getLang(), shared: false, by: S.pid };
  put('coach', id, doc, 300);
  return doc;
}
// the answer came from the person's own Claude chat: a box to paste it back, so it stays on the page and in the group
export function pasteBack(out, onSave) {
  out.hidden = false;
  out.innerHTML = `<div class="pasteback"><p class="small">${t('When Claude has answered, copy its answer and paste it here to keep it on your page.')}</p>
    <textarea class="input" rows="5" aria-label="${t('Claude’s answer')}" placeholder="${t('Paste Claude’s answer here')}"></textarea>
    <div class="btns"><button type="button" class="btn sm pri">${t('Save the answer')}</button></div></div>`;
  const ta = out.querySelector('textarea');
  out.querySelector('button').addEventListener('click', () => {
    const v = ta.value.trim();
    if (v.length < 40) { toast(t('Paste Claude’s whole answer first.')); ta.focus(); return; }
    onSave(v.slice(0, 20000)); toast(t('Saved.'));
  });
}
export async function writeFeedback(pid, ms, out, btn) {
  const prompt = ms ? milestonePrompt(pid, ms) : deepPrompt(pid);
  if (claudeState() !== 'ready') {
    toClaude(prompt);
    if (opensChat() && out) pasteBack(out, (text) => { saveFb(pid, ms, text); out.innerHTML = md(text); btn?.remove(); });
    return null;
  }
  if (btn) btn.disabled = true;
  out.hidden = false; out.innerHTML = `<p class="thinking">${t('Claude is reading your activity…')}</p>`;
  try {
    const text = await ask(prompt, { onText: ({ text: tx }) => { out.textContent = tx; }, tier: ms ? 'default' : 'complex' });
    const doc = saveFb(pid, ms, text);
    out.innerHTML = md(text);
    return doc;
  } catch (e) { out.innerHTML = `<p>${esc(errorText(e, t))}</p>`; return null; } finally { if (btn) btn.disabled = false; }
}

// a finished run on its results screen (any kind with 5+ answers)
export function runMilestone(r) {
  const arr = Object.values(r.res || {}); const ok = arr.filter((x) => x.ok).length;
  const title = r.unit != null ? t('Unit {u} timed set: {a} of {b}', { u: r.unit, a: ok, b: arr.length }) : `${r.title}: ${t('{a} of {b}', { a: ok, b: arr.length })}`;
  return { key: `run-${r.id}`, kind: 'run', run: r.id, ut: r.unit, ts: r.ended || Date.now(), title };
}

// ---------- Today card
export function feedbackCardHtml() {
  if (!S.pid) return '';
  const pend = pending(S.pid);
  const ready = claudeState() === 'ready';
  if (pend.length) {
    const ms = pend[0];
    return `<section class="card fbcard" id="fbcard"><span class="fbic">${icon('spark')}</span><div class="fbt"><span class="label">${t('Claude feedback')}</span><b>${esc(ms.title)}</b><small>${t('Claude reads everything you did and tells you what to fix next.')}${pend.length > 1 ? ' ' + t('{n} more milestones are waiting in My analysis.', { n: pend.length - 1 }) : ''}</small>
      <div class="md fbout" id="fbout" hidden></div></div>
      <div class="btns"><button type="button" class="btn pri" data-fb="${esc(ms.key)}">${icon('spark')}${ready ? t('Get feedback') : opensChat() ? t('Ask in my Claude') : t('Copy prompt for Claude')}</button><button type="button" class="btn ghost" data-fbskip="${esc(ms.key)}">${t('Not now')}</button></div></section>`;
  }
  const last = fbDocs(S.pid)[0];
  if (last && Date.now() - last[1].at < 36 * 36e5) {
    return `<details class="card fbcard read"><summary><span class="fbic">${icon('spark')}</span><span class="fbt"><span class="label">${t('Claude feedback')} · ${fmtDateTime(last[1].at)}</span><b>${esc(last[1].title)}</b></span>${icon('chevD')}</summary><div class="md fbout">${md(last[1].text)}</div><p><a href="#me-fb">${t('All feedback')}</a></p></details>`;
  }
  return '';
}
export function mountFeedbackClick(e) {
  const b = e.target.closest('[data-fb]');
  if (b) {
    const ms = b._ms || milestones(S.pid).find((x) => x.key === b.dataset.fb); if (!ms) return true;
    const out = b.closest('.fbcard, .fbrow, .fbbox')?.querySelector('.fbout') || document.getElementById('fbout');
    writeFeedback(S.pid, ms, out, b).then((doc) => { if (doc) { b.closest('.btns')?.querySelector('[data-fbskip]')?.remove(); b.remove(); } });
    return true;
  }
  const s = e.target.closest('[data-fbskip]');
  if (s) { patchState({ fbSkip: [...(myState().fbSkip || []), s.dataset.fbskip].slice(-200) }, 800); s.closest('.fbcard, .fbrow')?.remove(); return true; }
  return false;
}

// ---------- My analysis section
export function feedbackSectionHtml(pid = S.pid) {
  const pend = pending(pid);
  const docs = fbDocs(pid);
  const ready = claudeState() === 'ready';
  return `<section class="card panel fbsec" id="fb"><div class="chd"><div><h3>${icon('spark')}${t('Claude feedback')}</h3><div class="sub">${t('After each unit, unit timed set, practice set, Official Practice Exam or lesson that keeps going wrong, Claude reads your whole record and writes what to fix. The full analysis looks at everything at once.')}</div></div></div>
    <div class="fbdeep"><button type="button" class="btn pri" data-deep="${esc(pid)}">${icon('spark')}${ready ? t('Analyse all my activity') : opensChat() ? t('Analyse all my activity in my Claude') : t('Copy the full analysis prompt')}</button><span class="muted small">${t('Takes about a minute. It uses your own Claude account.')}</span></div>
    <div class="md fbout" id="deepout" hidden></div>
    ${pend.length ? `<h4>${t('Waiting for feedback')}</h4><div class="fblist">${pend.map((ms) => `<div class="fbrow"><div class="fbt"><b>${esc(ms.title)}</b><small>${fmtDate(ms.ts)}</small><div class="md fbout" hidden></div></div><div class="btns"><button type="button" class="btn sm" data-fb="${esc(ms.key)}">${ready ? t('Get feedback') : opensChat() ? t('Ask in my Claude') : t('Copy prompt')}</button><button type="button" class="btn ghost sm" data-fbskip="${esc(ms.key)}">${t('Skip')}</button></div></div>`).join('')}</div>` : ''}
    <h4>${t('Earlier feedback')}</h4>
    ${docs.length ? `<div class="fblist">${docs.map(([id, c], i) => `<details class="fbrow"${i === 0 ? ' open' : ''}><summary><span class="fbt"><b>${esc(c.title || t('Claude feedback'))}</b><small>${fmtDateTime(c.at)}${c.by && c.by !== c.pid ? ' · ' + t('requested by {name}', { name: name(c.by) }) : ''}</small></span>${icon('chevD')}</summary><div class="md">${md(c.text)}</div></details>`).join('')}</div>` : `<p class="muted">${t('No feedback yet. It appears here after your first milestone.')}</p>`}
  </section>`;
}
export function mountFeedbackSection(root) {
  root.addEventListener('click', (e) => {
    if (mountFeedbackClick(e)) return;
    const d = e.target.closest('[data-deep]');
    if (d) writeFeedback(d.dataset.deep, null, document.getElementById('deepout'), d);
  });
}
