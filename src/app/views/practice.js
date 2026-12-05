import { S, addEvent, myState } from '../store.js';
import { C, bookLabel, sourceTitle, sourceShort, lessonNum, BOOKS } from '../course.js';
import { t, L, fmtDate } from '../i18n.js';
import { esc, icon, $, $$, shuffle, seeded, weekKey, pct, uid, LETTERS, copyText, toast, dayKey, msShort } from '../util.js';
import { md, mdi, plain, snip } from '../md.js';
import { go, render, people } from '../main.js';
import { eventsOf, cardsDue, personMetrics, weakestTopics, openedLessons, lessonStats } from '../metrics.js';
import { repairQueue, ideaOf, ideaLabel, ideaHref, poolOf, officialLesson, fixItems, reviewItems, useBooks, setUseBooks, ERR_TYPES, ERR_LABEL, errKey, GAPS } from '../repair.js';
import { startRun, getRun, runnerView, clearRun } from './runner.js';
import { claudeState, ask, errorText, LANG_NAME } from '../claude.js';
import { getLang } from '../i18n.js';

const TARGET = 128000;
export function groupSetItems(week = weekKey()) {
  const rnd = seeded('group-' + week);
  const pool = C.order.flatMap((lid) => C.lessons[lid].prac || []).filter((q) => C.questions[q]);
  return shuffle(pool, rnd).slice(0, Math.min(21, pool.length));
}

let aiBusy = false;

/* ---------- question banks: official questions from the books first, course questions marked ---------- */
const DIFF = { e: 'Easy', m: 'Medium', h: 'Hard' };
const STATE_LABEL = { new: 'Not tried', ok: 'Right on the first try', fix: 'Fixed on a retry', no: 'Wrong: try again' };
const RANK = { e: 0, m: 1, h: 2 };
// topics with official questions that no lesson covers yet (Units 5 to 7)
function laterTopics() {
  const out = [];
  for (const tag of Object.keys(C.topics)) {
    const off = poolOf('t:' + tag).off.filter((q) => !officialLesson(q));
    if (off.length >= 3) out.push({ tag, n: off.length });
  }
  return out.sort((a, b) => b.n - a.n);
}
// a bank: a lesson (its book list and its practice questions) or a later topic ('t-<tag>')
function bankOf(id) {
  if (id && id.startsWith('t-')) {
    const tag = id.slice(2); if (!C.topics[tag]) return null;
    const p = poolOf('t:' + tag);
    return { id, idea: 't:' + tag, title: L(C.topics[tag]), num: '', off: BOOKS ? p.off.filter((q) => !officialLesson(q)) : [], course: p.course, lid: null };
  }
  const Ls = C.lessons[id]; if (!Ls) return null;
  const off = [];
  if (BOOKS) for (const b of Ls.book || []) if (C.sources[b.src]?.keyed) for (const n of b.n) if (C.questions[`${b.src}-${n}`]) off.push(`${b.src}-${n}`);
  const idea = ideaOf((Ls.prac || [])[0]) === id ? id : null;
  return { id, idea, title: L(Ls.title), num: lessonNum(id), off, course: (Ls.prac || []).filter((q) => C.questions[q]), lid: id };
}
// free practice on other sites for a lesson: they open in a new tab, nothing is copied
export const extCard = (x) => `<a class="extc${x.big ? ' big' : ''}" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer"><span class="ex-src">${esc(x.src)}</span><b>${esc(x.t)}</b><small>${esc(x.note)}</small><span class="ex-go">${t('Open')}${icon('ext')}</span></a>`;
export function morePracticeHtml(lid) {
  const ext = (lid && C.lessons[lid]?.ext) || [];
  if (!ext.length) return '';
  return `<section class="card pad" style="margin-top:20px"><div class="chd"><div><h3>${icon('ext')}${t('More practice on other sites')}</h3><div class="sub">${t('Free, and they open in a new tab, so you can come straight back.')}</div></div></div><div class="extl">${ext.map(extCard).join('')}</div></section>`;
}
function stateOf(att, qid) { const a = att.get(qid); return !a ? 'new' : a.ok ? (a.first ? 'ok' : 'fix') : 'no'; }
// first and latest try per question
function attemptsFull(pid) {
  const m = new Map();
  for (const e of eventsOf(pid)) {
    if (!e.q || e.s === 'ai' || e.s === 'card' || e.s === 'video') continue;
    const a = m.get(e.q);
    if (!a) m.set(e.q, { first: !!e.ok, ok: !!e.ok, ts: e.ts }); else { a.ok = !!e.ok; a.ts = e.ts; }
  }
  return m;
}
function ideaChip(s) {
  if (!s || !s.phase) return '';
  if (s.phase === 'repair') return `<span class="chip bad">${t('to fix')}</span>`;
  if (s.phase === 'spaced') return s.dueAt <= Date.now() ? `<span class="chip acc">${t('review due')}</span>` : `<span class="chip">${t('review {d}', { d: fmtDate(s.dueAt) })}</span>`;
  if (s.phase === 'clear') return `<span class="chip good">${t('clear')}</span>`;
  return '';
}
function booksSwitch() {
  const on = useBooks();
  return `<label class="bookswitch"><input type="checkbox" data-books ${on ? 'checked' : ''}><span>${t('I have the Official Guide 2022 and Quant Review 2019')}</span><small>${on ? t('Official questions first') : t('Course questions only')}</small></label>`;
}
// the fix and review card used on Practice and Review
function repairCard(rq) {
  const nFix = rq.fix.length, nDue = rq.due.length;
  const names = (arr) => arr.slice(0, 4).map((s) => `<a class="chip link" href="${ideaHref(s.idea)}">${esc(ideaLabel(s.idea))}</a>`).join('') + (arr.length > 4 ? `<span class="chip">+${arr.length - 4}</span>` : '');
  return `<section class="card repcard">
    <div class="repcol">
      <span class="label">${icon('repeat')}${t('Fix your mistakes')}</span>
      <b class="big">${nFix}</b><span class="muted">${nFix === 1 ? t('idea to fix') : t('ideas to fix')}</span>
      <p>${nFix ? t('3 new questions on each idea. Get 2 of 3 right and it comes back after 1, 3 and 7 days.') : t('Nothing to fix. A miss anywhere lands here, with new questions on the same idea.')}</p>
      ${nFix ? `<div class="chips">${names(rq.fix)}</div><div class="btns"><button class="btn pri" data-act="fixall">${t('Fix now')}</button></div>` : ''}
    </div>
    <div class="repcol">
      <span class="label">${icon('clock')}${t('Spaced review')}</span>
      <b class="big">${nDue}</b><span class="muted">${nDue === 1 ? t('idea due today') : t('ideas due today')}</span>
      <p>${nDue ? t('One new question per idea, topics mixed.') : rq.later.length ? t('Next review: {d}.', { d: fmtDate(rq.later[0].dueAt) }) : t('Fixed ideas come back here after 1, 3 and 7 days.')}</p>
      ${nDue ? `<div class="chips">${names(rq.due)}</div><div class="btns"><button class="btn pri" data-act="revall">${t('Start review')}</button></div>` : ''}
    </div>
    ${!BOOKS ? '' : `<div class="repcol narrowcol">${booksSwitch()}<p class="note">${t('Official questions open in your book: you solve on paper and tap your letter, and the site checks it against the answer key. Other editions number their questions differently, so turn this off if you have a different edition.')}</p></div>`}
  </section>`;
}
export function startFix(states, extra = {}) {
  const items = fixItems(S.pid, states);
  if (!items.length) { toast(t('No new questions left on these ideas.')); return; }
  startRun({ kind: 'fix', title: t('Fix my mistakes'), sub: states.length === 1 ? ideaLabel(states[0].idea) : t('{n} ideas', { n: states.length }), items, feedback: 'now', ...extra });
}
export function startReview(states, extra = {}) {
  const items = reviewItems(S.pid, states.slice(0, 20));
  if (!items.length) { toast(t('No questions left for these ideas.')); return; }
  startRun({ kind: 'rev', title: t('Spaced review'), sub: t('{n} ideas, topics mixed', { n: items.length }), items, feedback: 'now', back: '#review', ...extra });
}
// shared clicks: books switch, fix all, review all
function onRepairClick(e, rq) {
  const a = e.target.closest('[data-act]'); if (!a) return false;
  if (a.dataset.act === 'fixall') { startFix(rq.fix.slice(0, 6)); return true; }
  if (a.dataset.act === 'revall') { startReview(rq.due); return true; }
  return false;
}
function onBooksChange(e) { if (e.target.matches('[data-books]')) { setUseBooks(e.target.checked); render(); return true; } return false; }

export function practice() {
  const r = getRun();
  const rq = repairQueue(S.pid);
  const att = attemptsFull(S.pid);
  const wk = weekKey();
  const didSet = eventsOf(S.pid).some((e) => e.wk === wk);
  const m = personMetrics(S.pid, 'all');
  const weak = weakestTopics(m)[0];
  const cs = claudeState();
  const bar = (ids) => { const n = ids.length || 1; let ok = 0, no = 0; for (const q of ids) { const s = stateOf(att, q); if (s === 'ok' || s === 'fix') ok++; else if (s === 'no') no++; } return { ok, no, html: `<span class="stack-bar" aria-hidden="true"><i class="g" style="width:${(ok / n) * 100}%"></i><i class="r" style="width:${(no / n) * 100}%"></i></span>` }; };
  const row = (b) => {
    const all = [...b.off, ...b.course]; const x = bar(all);
    return `<a class="bankrow" href="#bank-${b.id}">
      <span class="bk-n">${esc(b.num)}</span>
      <span class="bk-t"><b>${esc(b.title)}</b><small>${BOOKS ? `${b.off.length ? `<span class="offn">${t('{n} official', { n: b.off.length })}</span>` : `<span class="muted">${t('no official questions')}</span>`} · ${t('{n} course', { n: b.course.length })}` : t('{n} questions', { n: b.course.length })}</small></span>
      <span class="bk-bar">${x.html}<small>${t('{a} of {b} solved', { a: x.ok, b: all.length })}</small></span>
      <span class="bk-st">${b.idea ? ideaChip(rq.st[b.idea]) : ''}</span>${icon('chevR')}</a>`;
  };
  const units = C.units.filter((u) => u.lessons.some((id) => C.lessons[id])).map((u) => `<div class="bankunit"><div class="label">${t('Unit {u}', { u: u.id })} · ${esc(L(u.title))}</div>${u.lessons.filter((id) => C.lessons[id]).map((id) => row(bankOf(id))).join('')}</div>`).join('');
  const later = BOOKS ? laterTopics() : [];
  const offTotal = Object.values(C.questions).filter((q) => q.book && !q.geo).length;
  const html = `<div class="page">
    <div class="head"><div><h1>${t('Practice')}</h1><p>${BOOKS ? t('Official questions from your books come first: {n} of them, without geometry. The course’s own questions fill the gaps and are marked “Course question”.', { n: offTotal }) : t('Every question is on this site: {n} GMAT-style questions written for this course, each with a worked explanation. Each lesson also links to free practice on other sites.', { n: Object.values(C.questions).filter((q) => !q.book).length })}</p></div></div>
    ${r && !r.done ? `<div class="notice info" style="margin-bottom:18px">${icon('play')}<div><b>${esc(r.title)}</b> · ${t('Question {a} of {b}', { a: r.idx + 1, b: r.items.length })}. <a href="${r.kind === 'quiz' ? '#q-' + r.lid : '#run'}">${t('Continue this set')}</a></div></div>` : ''}
    ${repairCard(rq)}
    <section class="card pad banks">
      <div class="chd"><div><h3>${icon('layers')}${t('Question bank by lesson')}</h3><div class="sub">${BOOKS ? t('Open a lesson to see every official and course question on it, what you solved and what is left.') : t('Open a lesson to see every question on it, what you solved and what is left.')}</div></div></div>
      ${units}
      ${later.length ? `<div class="bankunit"><div class="label">${t('Coming in Units 5 to 7: official questions only')}</div>${later.map((x) => row(bankOf('t-' + x.tag))).join('')}</div>` : ''}
    </section>
    <h2 class="sech">${t('More ways to practice')}</h2>
    <div class="modes">
      <section class="card mode">
        <h3>${icon('clock')}${t('Timed set, exam mode')}</h3>
        <p>${BOOKS ? t('Mixed questions from the lessons you opened, official ones first, 2:08 each on average, checked only at the end, like the real section.') : t('Mixed questions from the lessons you opened, 2:08 each on average, checked only at the end, like the real section.')}</p>
        <div class="opts"><button class="btn pri" data-act="timed" data-n="10">${t('10 questions, 21 min')}</button><button class="btn" data-act="timed" data-n="21">${t('21 questions, 45 min')}</button></div>
      </section>
      <section class="card mode">
        <h3>${icon('users')}${t('Weekly group set')}</h3>
        <p>${t('The same 21 course questions for all of you this week, 45 minutes, exam mode. Your first try goes on the dashboard next to the others.')}</p>
        <div class="opts">${didSet ? `<span class="chip good">${icon('check')}${t('Done this week')}</span><a class="btn" href="#dash">${t('Compare on the dashboard')}</a>` : `<button class="btn pri" data-act="group">${t('Start the group set')}</button>`}</div>
      </section>
      ${BOOKS ? `<section class="card mode">
        <h3>${icon('book')}${t('Official Guide log')}</h3>
        <p>${t('Every official question in one grid, by topic. Enter your letter here: the app checks it against the answer key, times you and sends misses to repair.')}</p>
        <div class="opts"><a class="btn pri" href="#og">${t('Open the log')}</a></div>
      </section>` : ''}
      <section class="card mode">
        <h3>${icon('spark')}${t('Claude drill on your weakest topic')}</h3>
        <p>${weak ? t('Your weakest topic so far: {topic} ({p} first try). Claude writes 5 fresh questions on it.', { topic: esc(L(C.topics[weak.tag])), p: pct(weak.r) }) : t('After about 15 answers the app knows your weakest topic.')}</p>
        <p class="note">${t('AI practice is not official and can contain mistakes, so it never counts toward the Performance rank.')}</p>
        <div class="opts">${cs === 'ready' ? `<button class="btn pri" data-act="ai" ${aiBusy ? 'disabled' : ''}>${aiBusy ? t('Writing questions…') : t('Write 5 questions')}</button>` : `<span class="note">${t('Available in the online hub, where Claude runs on your own account.')}</span>`}</div>
        <div id="aimsg" class="note"></div>
      </section>
    </div>
  </div>`;
  return {
    title: t('Practice'), ctx: 'P', html,
    mount(root) {
      const main = root.querySelector('#main');
      main.addEventListener('change', (e) => { onBooksChange(e); });
      main.addEventListener('click', async (e) => {
        if (onRepairClick(e, rq)) return;
        const a = e.target.closest('[data-act]'); if (!a) return;
        const act = a.dataset.act;
        if (act === 'timed') {
          const n = +a.dataset.n; const opened = openedLessons(S.pid); const ls = C.order.filter((l) => opened.has(l));
          const items = timedItems(ls.length ? ls : C.order, n);
          startRun({ kind: 'timed', title: t('Timed set'), sub: t('{n} questions in {m} min', { n: items.length, m: n === 21 ? 45 : Math.round((items.length * TARGET) / 60000) }), items, feedback: 'end', limitMs: n === 21 ? 45 * 60000 : items.length * TARGET });
        } else if (act === 'group') {
          const wk = weekKey(); const items = groupSetItems(wk).map((qid) => ({ qid }));
          startRun({ kind: 'set', title: t('Weekly group set'), sub: wk, items, feedback: 'end', limitMs: Math.round(45 * 60000 * (items.length / 21)), week: wk, back: '#dash' });
        } else if (act === 'ai') {
          aiDrill(weak?.tag || null, C.order[0], a);
        }
      });
    },
  };
}
// a timed set: official questions not tried yet first (when the books are at hand), then course ones, mixed
function timedItems(lids, n) {
  const att = attemptsFull(S.pid);
  const off = [], course = [];
  for (const lid of lids) { const b = bankOf(lid); if (!b) continue; off.push(...b.off); course.push(...b.course); }
  const fresh = (ids) => shuffle(ids.filter((q) => !att.has(q)));
  const old = shuffle([...(useBooks() ? off : []), ...course].filter((q) => att.has(q)));
  const pickN = [...(useBooks() ? fresh(off) : []), ...fresh(course), ...old].slice(0, n);
  return shuffle(pickN).map((qid) => ({ qid }));
}

/* ---------- one bank: #bank-<lesson> or #bank-t-<topic> ---------- */
const bankFilter = {};
const FILTERS = [['all', 'All'], ['e', 'Easy'], ['m', 'Medium'], ['h', 'Hard'], ['new', 'Not tried'], ['no', 'Wrong']];
const passes = (f, x) => f === 'all' || (f === 'new' ? x.s === 'new' : f === 'no' ? x.s === 'no' : x.d === f);
function tileHtml(x, attrs, num, lab) {
  return `<button type="button" class="tile ${x.s}" ${attrs} aria-label="${esc(lab)}" title="${esc(lab)}"><span class="num">${num}</span>${x.d ? `<span class="dl ${x.d}" aria-hidden="true"><i></i><i></i><i></i></span>` : ''}</button>`;
}
export function bank(param) {
  const b = bankOf(param);
  if (!b) return { html: `<div class="page"><div class="empty"><b>${t('This question bank does not exist.')}</b><a href="#practice">${t('Go to Practice')}</a></div></div>` };
  const att = attemptsFull(S.pid);
  const rq = repairQueue(S.pid);
  const st = b.idea ? rq.st[b.idea] : null;
  const books = useBooks();
  const off = b.off.map((qid) => ({ qid, q: C.questions[qid], s: stateOf(att, qid), d: C.questions[qid].d }));
  const course = b.course.map((qid, i) => ({ qid, i, s: stateOf(att, qid), d: C.questions[qid].d }));
  const solvedN = (arr) => arr.filter((x) => x.s === 'ok' || x.s === 'fix').length;
  const f = bankFilter[b.id] || 'all';
  const vis = course.filter((x) => passes(f, x));
  const groups = {};
  for (const x of off) (groups[x.q.book] ||= []).push(x);
  const status = !st || !st.phase ? '' : st.phase === 'repair'
    ? `<div class="notice bad">${icon('repeat')}<div><b>${t('To fix: you missed this idea on {d}.', { d: fmtDate(st.since) })}</b>${st.note ? ` ${t('Your line: next time I will {x}', { x: esc(st.note) })}.` : ''}</div></div>`
    : st.phase === 'spaced' ? `<div class="notice info">${icon('clock')}<div>${st.dueAt <= Date.now() ? `<b>${t('Review due today.')}</b>` : t('Fixed. Next review on {d}.', { d: fmtDate(st.dueAt) })}</div></div>`
      : `<div class="notice ok">${icon('check')}<div>${t('Clear: you got this idea right after 1, 3 and 7 days.')}</div></div>`;
  const offHtml = off.length ? Object.entries(groups).map(([src, arr]) => `<div class="bookg">
      <div class="bookg-h"><span class="bk-ic">${icon('book')}</span><div class="bk-t"><h3>${esc(sourceTitle(src))}</h3><p class="how">${esc(L(C.sources[src]?.where))}</p></div><span class="bk-c">${solvedN(arr)}/${arr.length}</span></div>
      <div class="qgrid">${arr.map((x) => tileHtml(x, `data-oq="${esc(x.qid)}"`, x.q.n, `${sourceShort(src)} PS #${x.q.n}${x.q.page ? `, ${t('page {p}', { p: x.q.page })}` : ''}, ${t(DIFF[x.d] || 'Medium')}, ${t(STATE_LABEL[x.s])}`)).join('')}</div></div>`).join('')
    : `<p class="note">${t('Your official books have no questions for this lesson, so its practice uses course questions.')}</p>`;
  const count = (k) => course.filter((x) => passes(k, x)).length;
  const courseHtml = course.length ? `<div class="filters" role="group" aria-label="${t('Filter questions')}">${FILTERS.map(([k, lab]) => `<button type="button" data-filter="${k}" class="fchip${f === k ? ' on' : ''}" aria-pressed="${f === k}">${t(lab)} <span>${count(k)}</span></button>`).join('')}</div>
    ${vis.length ? `<div class="qgrid">${vis.map((x) => tileHtml(x, `data-cq="${x.i}"`, x.i + 1, `${t('Course question {n}', { n: x.i + 1 })}, ${t(DIFF[x.d] || 'Medium')}, ${t(STATE_LABEL[x.s])}`)).join('')}</div>` : `<p class="note bank-empty">${t('No questions match this filter.')}</p>`}` : `<p class="note">${t('No course questions on this topic yet.')}</p>`;
  const html = `<div class="page">
    <a class="runback" href="#practice">${icon('chevL')}${t('Practice')}</a>
    <div class="head"><div><h1>${b.num ? `<span class="muted">${esc(b.num)}</span> ` : ''}${esc(b.title)}</h1><p>${BOOKS ? t('{a} official questions from your books and {b} course questions.', { a: off.length, b: course.length }) : t('{n} questions, each with a worked explanation.', { n: course.length })}</p></div>
      ${b.lid ? `<a class="btn" href="#l-${b.lid}">${icon('read')}${t('Open the lesson')}</a>` : ''}</div>
    ${status}
    <section class="card pad bankact">
      <div class="btns">
        <button class="btn pri" data-act="b-next">${icon('play')}${t('Practice 10')}</button>
        <button class="btn" data-act="b-timed">${icon('clock')}${t('Timed: 10 questions, 20 min')}</button>
        ${st?.phase === 'repair' ? `<button class="btn" data-act="b-fix">${icon('repeat')}${t('Fix my mistakes here')}</button>` : ''}
        ${st?.phase === 'spaced' && st.dueAt <= Date.now() ? `<button class="btn" data-act="b-rev">${icon('clock')}${t('Review now')}</button>` : ''}
      </div>
      ${BOOKS ? `${booksSwitch()}
      <p class="note">${books ? t('Practice 10 takes official questions you have not tried yet, then course questions.') : t('Course questions only, because your books are not with you.')}</p>` : `<p class="note">${t('Practice 10 takes questions you have not tried yet first.')}</p>`}
    </section>
    ${BOOKS ? `<section class="card pad">
      <div class="chd"><div><h3>${icon('book')}${t('Official questions')} <span class="muted small">${solvedN(off)} / ${off.length}</span></h3><div class="sub">${t('Solve in the book, then tap your letter. Tap a number to start there.')}</div></div></div>
      ${offHtml}
    </section>` : ''}
    <section class="card pad"${BOOKS ? ' style="margin-top:20px"' : ''}>
      <div class="chd"><div><h3>${icon('target')}${BOOKS ? t('Course questions') : t('Questions')} <span class="chip course">${t('not official')}</span> <span class="muted small">${solvedN(course)} / ${course.length}</span></h3><div class="sub">${BOOKS ? t('Written for this course in GMAT style. They fill the gaps the books leave.') : t('Written for this course in GMAT style. Tap a number to start there.')}</div></div></div>
      ${courseHtml}
      <div class="legend">
        <span><i class="sw new"></i>${t('Not tried')}</span><span><i class="sw ok"></i>${t('Right on the first try')}</span><span><i class="sw fix"></i>${t('Fixed on a retry')}</span><span><i class="sw no"></i>${t('Wrong: try again')}</span>
      </div>
    </section>
    ${morePracticeHtml(b.lid)}
  </div>`;
  const sub = `${b.num ? b.num + ' ' : ''}${b.title}`;
  const back = `#bank-${b.id}`;
  return {
    title: b.title, ctx: 'P', html, keepScroll: true,
    mount(root) {
      const main = root.querySelector('#main');
      main.addEventListener('change', (e) => { onBooksChange(e); });
      main.addEventListener('click', (e) => {
        const fl = e.target.closest('[data-filter]'); if (fl) { bankFilter[b.id] = fl.dataset.filter; render(); return; }
        const oq = e.target.closest('[data-oq]');
        if (oq) {
          const x = off.find((y) => y.qid === oq.dataset.oq); const grp = groups[x.q.book];
          const rest = grp.slice(grp.indexOf(x) + 1).filter((y) => y.s === 'new').slice(0, 4);
          startRun({ kind: 'og', title: sourceTitle(x.q.book), sub, items: [x, ...rest].map((y) => ({ qid: y.qid })), back, lid: null });
          return;
        }
        const cq = e.target.closest('[data-cq]');
        if (cq) { const at = vis.findIndex((x) => x.i === +cq.dataset.cq); const set = vis.slice(at, at + 5); startRun({ kind: 'prac', title: t('Practice'), sub, items: set.map((x) => ({ qid: x.qid })), feedback: 'now', back }); return; }
        const a = e.target.closest('[data-act]'); if (!a) return;
        const act = a.dataset.act;
        if (act === 'b-next') {
          const fresh = [...(useBooks() ? off.filter((x) => x.s === 'new') : []), ...course.filter((x) => x.s === 'new').sort((x, y) => RANK[x.d] - RANK[y.d])];
          const wrong = [...(useBooks() ? off : []), ...course].filter((x) => x.s === 'no');
          const items = [...fresh, ...wrong].slice(0, 10).map((x) => ({ qid: x.qid }));
          if (!items.length) { toast(t('You solved every question here. Try the timed set.')); return; }
          startRun({ kind: 'prac', title: t('Practice'), sub, items, feedback: 'now', back });
        } else if (act === 'b-timed') {
          const pool = [...(useBooks() ? off : []), ...course];
          const items = [...shuffle(pool.filter((x) => x.s === 'new')), ...shuffle(pool.filter((x) => x.s !== 'new'))].slice(0, 10);
          startRun({ kind: 'timed', title: t('Timed practice'), sub: `${sub} · ${t('{n} questions in {m} min', { n: items.length, m: 20 })}`, items: shuffle(items).map((x) => ({ qid: x.qid })), feedback: 'end', limitMs: 20 * 60000, back });
        } else if (act === 'b-fix' && st) startFix([st], { back });
        else if (act === 'b-rev' && st) startReview([st], { back });
      });
    },
  };
}

async function aiDrill(tag, lid, btn) {
  const msg = $('#aimsg');
  const topic = tag ? L(C.topics[tag]) : L(C.lessons[lid].title);
  const topicEn = tag ? C.topics[tag].en : C.lessons[lid].title.en;
  const misses = eventsOf(S.pid).filter((e) => !e.ok && C.questions[e.q]?.q && (!tag || C.questions[e.q].tag === tag)).slice(-3).map((e) => plain(C.questions[e.q].q.en));
  const prompt = `Write 5 original GMAT Focus Edition Problem Solving questions on the topic "${topicEn}" for a student who is weak at it. No geometry, no Data Sufficiency, no calculator needed.
Difficulty: 2 easy-medium, 2 medium, 1 hard. Each has exactly 5 answer choices, one correct, and the wrong choices are the results of typical mistakes.
${misses.length ? `Recent questions this student missed (do not copy them, use them to aim the drill):\n- ${misses.join('\n- ')}\n` : ''}Write the questions in English, like the real exam. Write the explanation in ${LANG_NAME[getLang()]}, in 2-4 short sentences, keeping math terms in English in brackets. Use LaTeX between $...$ for math and \\$ for dollar amounts.
Check each answer twice before you write it.
Return only JSON: {"questions":[{"q":"...","choices":["...","...","...","...","..."],"answer":0,"explanation":"...","difficulty":"e|m|h"}]}`;
  aiBusy = true; btn.disabled = true; btn.textContent = t('Writing questions…');
  msg.textContent = t('Claude is writing 5 questions on {topic}. This takes about 20 seconds.', { topic });
  try {
    const out = await ask(prompt, { json: true, tier: 'default' });
    const qs = (out?.questions || []).filter((q) => q && typeof q.q === 'string' && Array.isArray(q.choices) && q.choices.length === 5 && Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 5).slice(0, 5);
    if (!qs.length) throw { code: 'invalid_json' };
    const items = qs.map((q) => ({ ai: { id: `ai-${uid(8)}`, q: { en: q.q }, ch: q.choices.map((c) => ({ en: String(c) })), a: q.answer, ex: { en: String(q.explanation || '') }, d: ['e', 'm', 'h'].includes(q.difficulty) ? q.difficulty : 'm', tag: tag || (C.lessons[lid].tags || [])[0] } }));
    aiBusy = false;
    startRun({ kind: 'ai', title: t('Claude drill'), sub: topic, items, feedback: 'now' });
  } catch (e) {
    aiBusy = false; btn.disabled = false; btn.textContent = t('Write 5 questions');
    msg.textContent = errorText(e, t);
  }
}

export function run() {
  const r = getRun();
  if (r && r.kind === 'quiz') { go(`q-${r.lid}`); return { html: '' }; }
  return { ...runnerView(r), title: r?.title || t('Practice') };
}

/* ---------- Official Guide log ---------- */
const TOPIC_ORDER = ['fdp', 'est', 'ratio', 'pct', 'digits', 'lin', 'abs', 'exp', 'root', 'quad', 'func', 'ineq', 'word', 'rate', 'wavg', 'stats', 'sets', 'consec', 'np', 'count', 'prob'];
let ogDiff = 'all';
let ogSrc = 'og22';
export function og(param) {
  if (!BOOKS) { go('practice'); return { html: '' }; }
  if (param && /^\d+$/.test(param) && C.og22[+param]) { startRun({ kind: 'og', title: t('Official Guide 2022'), items: [{ qid: `og22-${param}` }], back: '#og' }); return { html: '' }; }
  const rows = ogSrc === 'ogqr19' ? C.ogqr19 : C.og22;
  const first = new Map();
  for (const e of eventsOf(S.pid)) if (e.s === 'og' && e.q && e.q.startsWith(ogSrc + '-') && !first.has(e.q)) first.set(e.q, e.ok);
  const total = rows.filter((r) => r && r[2] !== 'geo').length;
  const done = [...first.keys()].length;
  const okN = [...first.values()].filter(Boolean).length;
  const groups = {};
  rows.forEach((row, n) => { if (!row) return; const [, d, tag] = row; if (ogDiff !== 'all' && d !== ogDiff) return; (groups[tag] ||= []).push(n); });
  // which lesson lists each question
  const inLesson = {};
  for (const lid of C.order) for (const b of C.lessons[lid].book || []) if (b.src === ogSrc) for (const n of b.n) inLesson[n] = lid;
  const sec = (tag) => {
    const ns = groups[tag]; if (!ns || !ns.length) return '';
    const isGeo = tag === 'geo';
    return `<div class="og-sec"><h3>${isGeo ? t('Geometry: skip, not on GMAT Focus') : esc(L(C.topics[tag]))} <span class="muted small">${ns.length}</span></h3>
      <div class="og-grid">${ns.map((n) => { const s = first.get(`${ogSrc}-${n}`); const pg = rows[n][3]; const lid = inLesson[n]; const code = C.questions[`${ogSrc}-${n}`]?.code; const tip = [code ? `ID ${code}` : '', pg ? t('page {p}', { p: pg }) : '', lid ? t('Lesson {l}', { l: `${C.units.find((u) => u.lessons.includes(lid)).id}.${C.lessons[lid].n}` }) : ''].filter(Boolean).join(' · '); return `<button data-og="${n}" class="${isGeo ? 'geo' : s === 1 ? 'ok' : s === 0 ? 'no' : ''}" ${isGeo ? 'disabled' : ''} aria-label="${t('Question {n}', { n })}${tip ? ', ' + esc(tip) : ''}"${tip ? ` title="${esc(tip)}"` : ''}>${n}</button>`; }).join('')}</div></div>`;
  };
  const intro = ogSrc === 'ogqr19'
    ? t('Problem Solving questions 1–176 from the Quantitative Review 2019, sorted by topic. Geometry is crossed out because GMAT Focus has none. Question text stays in your book; this page holds only numbers and the answer key.')
    : t('Problem Solving questions 1–262 from the GMAT Official Guide 2022, sorted by topic. Easy 1–99, medium 100–167, hard 168–262. Geometry is crossed out because GMAT Focus has none. Question text stays in your book; this page holds only numbers and the answer key.');
  const edNote = ogSrc === 'ogqr19'
    ? t('The answer key fits only this edition. Other editions number their questions differently, so check the page number when you open a question.')
    : t('The answer key fits only this edition. Other editions and the online question bank number their questions differently, so each question shows the ID printed above it in the book.');
  const html = `<div class="page">
    <div class="head"><div><h1>${t('Official Guide log')}</h1><p>${intro}</p><p class="note" style="margin-top:6px">${edNote}</p></div>
      <div class="og-ctl"><div class="seg" role="group" aria-label="${t('Book')}">${['og22', 'ogqr19'].map((k) => `<button data-src="${k}" class="${ogSrc === k ? 'on' : ''}" aria-pressed="${ogSrc === k}">${esc(sourceShort(k))}</button>`).join('')}</div>
      <div class="seg" role="group" aria-label="${t('Difficulty')}">${[['all', t('All')], ['e', t('Easy')], ['m', t('Medium')], ['h', t('Hard')]].map(([k, l]) => `<button data-diff="${k}" class="${ogDiff === k ? 'on' : ''}" aria-pressed="${ogDiff === k}">${l}</button>`).join('')}</div></div></div>
    <section class="card kpis" style="margin-bottom:20px">
      <div><div class="v">${done} / ${total}</div><div class="k">${t('Logged, geometry excluded')}</div></div>
      <div><div class="v">${pct(done ? okN / done : null)}</div><div class="k">${t('Right on the first try')}</div></div>
      <div><div class="v">${done - okN}</div><div class="k">${t('Misses sent to review')}</div></div>
      <div><div class="v">${total - done}</div><div class="k">${t('Still to do')}</div></div>
    </section>
    <div class="card pad">${[...TOPIC_ORDER, 'geo'].map(sec).join('')}
      <p class="note">${t('Topic tags were assigned by reading each question once; if one looks wrong, it still counts the same.')} ${t('Each lesson also lists its own questions from these books in its Book part.')}</p></div>
  </div>`;
  return {
    title: t('Official Guide log'), ctx: 'B', html,
    mount(root) {
      root.querySelector('#main').addEventListener('click', (e) => {
        const d = e.target.closest('[data-diff]'); if (d) { ogDiff = d.dataset.diff; render(); return; }
        const sb = e.target.closest('[data-src]'); if (sb) { ogSrc = sb.dataset.src; render(); return; }
        const b = e.target.closest('[data-og]'); if (b) startRun({ kind: 'og', title: sourceTitle(ogSrc), items: [{ qid: `${ogSrc}-${b.dataset.og}` }], back: '#og' });
      });
    },
  };
}

/* ---------- Review: ideas to fix, spaced reviews, cards, your rules, error log ---------- */
let cardState = null;
export function review() {
  const rq = repairQueue(S.pid);
  const cards = cardsDue(S.pid);
  const ev = eventsOf(S.pid);
  const misses = ev.filter((e) => !e.ok && e.q && e.s !== 'card' && e.s !== 'ai' && e.s !== 'video' && e.s !== 'book').reverse().slice(0, 60);
  const ql = (qid) => { const q = C.questions[qid]; if (!q || q.book) return bookLabel(qid, t); return snip(L(q.q), 72); };
  if (!cardState || cardState.day !== dayKey()) cardState = { day: dayKey(), i: 0, show: false };
  const card = cards[0];
  // the student's own lines, newest first: one per idea
  const rules = []; { const seenNt = new Set(); for (const e of [...ev].reverse()) { if (!e.nt) continue; const k = e.nt.trim().toLowerCase(); if (seenNt.has(k)) continue; seenNt.add(k); rules.push({ note: e.nt, idea: ideaOf(e.q), et: errKey(e.et) }); if (rules.length >= 40) break; } }
  const errN = {}; for (const e of misses) { const k = errKey(e.et) || 'none'; errN[k] = (errN[k] || 0) + 1; }
  const fixRow = (s) => `<div class="row"><span style="min-width:0"><a href="${ideaHref(s.idea)}">${esc(ideaLabel(s.idea))}</a><small class="muted" style="display:block">${t('missed {d}', { d: fmtDate(s.since) })}${s.et ? ' · ' + t(ERR_LABEL[s.et] || s.et) : ''}${s.rounds ? ' · ' + t('{n} rounds not passed yet', { n: s.rounds }) : ''}</small></span><button class="btn sm" data-fix1="${esc(s.idea)}">${t('Fix')}</button></div>`;
  const html = `<div class="page">
    <div class="head"><div><h1>${t('Review')}</h1><p>${t('A miss is fixed with new questions on the same idea, not the same question again. Then the idea comes back after 1, 3 and 7 days. A miss on the way starts it over.')}</p></div></div>
    ${repairCard(rq)}
    <div class="grid2" style="margin-top:20px">
      <section class="card pad">
        <h3 style="font-size:17px;margin-bottom:6px">${t('Ideas to fix')} <span class="muted small">${rq.fix.length || ''}</span></h3>
        ${rq.fix.length ? `<div class="list" style="padding:0">${rq.fix.map(fixRow).join('')}</div>` : `<div class="empty" style="padding:16px 0"><b>${t('Nothing to fix')}</b>${t('When you miss a question, its idea shows up here.')}</div>`}
        ${rq.later.length ? `<h4 class="minih">${t('Coming back later')}</h4><div class="list" style="padding:0">${rq.later.slice(0, 8).map((s) => `<div class="row"><span style="min-width:0">${esc(ideaLabel(s.idea))}</span><span class="chip">${t('day {d}', { d: GAPS[s.stage] })} · ${fmtDate(s.dueAt)}</span></div>`).join('')}</div>` : ''}
      </section>
      <section class="card pad" id="cards">
        <h3 style="font-size:17px;margin-bottom:6px">${t('Formula cards')} <span class="muted small">${cards.length ? t('{n} due', { n: cards.length }) : ''}</span></h3>
        ${card ? `<div class="flash"><div class="front">${md(L(card.card.f))}</div>${cardState.show ? `<div class="back">${md(L(card.card.b))}</div>` : ''}</div>
          <div class="btns" style="justify-content:center">${cardState.show ? `<button class="btn" data-card="0">${t('Not yet')}</button><button class="btn pri" data-card="1">${t('I knew it')}</button>` : `<button class="btn pri" data-act="flip">${t('Show the answer')}</button>`}</div>
          <p class="note" style="text-align:center;margin-top:8px">${esc(L(C.lessons[card.lid].title))}</p>`
          : `<div class="empty" style="padding:16px 0"><b>${t('All cards are fresh')}</b>${t('Cards from the lessons you opened come back on a 1, 3, 7, 14, 30 day rhythm.')}</div>`}
      </section>
    </div>
    <section class="card pad" style="margin-top:20px">
      <h3 style="font-size:17px;margin-bottom:4px">${icon('flag')} ${t('My rules')}</h3>
      <p class="muted" style="margin-bottom:10px">${t('Every "Next time I will…" line you wrote, newest first. Read them before a timed set.')}</p>
      ${rules.length ? `<ul class="rules">${rules.map((s) => `<li><span>${esc(s.note)}</span><small>${esc(ideaLabel(s.idea))}${s.et ? ' · ' + t(ERR_LABEL[s.et] || s.et) : ''}</small></li>`).join('')}</ul>` : `<p class="note">${t('Your lines appear here after your first miss.')}</p>`}
    </section>
    <section class="card pad" style="margin-top:20px">
      <h3 style="font-size:17px;margin-bottom:10px">${t('Error log')}</h3>
      ${misses.length ? `<div class="chips" style="margin-bottom:12px">${[...ERR_TYPES.map(([k, l]) => [k, l]), ['none', 'Not given']].filter(([k]) => errN[k]).map(([k, l]) => `<span class="chip">${t(l)} <b>${errN[k]}</b></span>`).join('')}</div>
      <div class="scroll-x"><table class="cmp" style="min-width:680px"><thead><tr><th>${t('Question')}</th><th>${t('Idea')}</th><th>${t('When')}</th><th>${t('Why')}</th><th>${t('Next time I will')}</th><th>${t('Idea now')}</th></tr></thead><tbody>
      ${misses.map((e) => { const idea = ideaOf(e.q); const s = idea ? rq.st[idea] : null; return `<tr><td style="font-weight:400">${esc(ql(e.q))}</td><td>${idea ? esc(ideaLabel(idea)) : '<span class="muted">—</span>'}</td><td>${fmtDate(e.ts)}</td><td>${e.et ? t(ERR_LABEL[errKey(e.et)] || e.et) : '<span class="muted">—</span>'}</td><td style="font-weight:400">${e.nt ? esc(e.nt) : '<span class="muted">—</span>'}</td><td>${ideaChip(s) || '<span class="muted">—</span>'}</td></tr>`; }).join('')}
      </tbody></table></div>` : `<div class="empty"><b>${t('No misses yet')}</b>${t('After a miss you say what went wrong (concept, setup, arithmetic, misread or time) and write one line for next time. The pattern tells you whether to study more or slow down.')}</div>`}
    </section>
  </div>`;
  return {
    title: t('Review'), ctx: 'R', html, keepScroll: true,
    mount(root) {
      const main = root.querySelector('#main');
      main.addEventListener('change', (e) => { onBooksChange(e); });
      main.addEventListener('click', (e) => {
        if (onRepairClick(e, rq)) return;
        const f1 = e.target.closest('[data-fix1]'); if (f1) { const s = rq.st[f1.dataset.fix1]; if (s) startFix([s], { back: '#review' }); return; }
        const a = e.target.closest('[data-act]'); const c = e.target.closest('[data-card]');
        if (c && card) { addEvent({ q: card.id, s: 'card', ok: +c.dataset.card }); cardState.show = false; render(); return; }
        if (!a) return;
        if (a.dataset.act === 'flip') { cardState.show = true; render(); }
      });
    },
  };
}
