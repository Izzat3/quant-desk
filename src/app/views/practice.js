import { S, addEvent, myState } from '../store.js';
import { C, bookLabel, sourceTitle, sourceShort } from '../course.js';
import { t, L, fmtDate } from '../i18n.js';
import { esc, icon, $, $$, shuffle, seeded, weekKey, pct, uid, LETTERS, copyText, toast, dayKey, msShort } from '../util.js';
import { md, mdi, plain, snip } from '../md.js';
import { go, render, people } from '../main.js';
import { eventsOf, reviewQueue, cardsDue, personMetrics, weakestTopics, openedLessons, lessonStats } from '../metrics.js';
import { startRun, getRun, runnerView, clearRun } from './runner.js';
import { claudeState, ask, errorText, LANG_NAME } from '../claude.js';
import { getLang } from '../i18n.js';

const TARGET = 128000;
function seenSet() { const s = new Set(); for (const e of eventsOf(S.pid)) if (e.q) s.add(e.q); return s; }
function poolFor(lids, diff) {
  const out = [];
  for (const lid of lids) {
    const Ls = C.lessons[lid]; if (!Ls) continue;
    for (const qid of [...(Ls.prac || []), ...(Ls.quiz || [])]) { const q = C.questions[qid]; if (q && (!diff || diff === 'all' || q.d === diff)) out.push(qid); }
  }
  return out;
}
function pick(pool, n, rnd = Math.random) {
  const seen = seenSet();
  const fresh = shuffle(pool.filter((q) => !seen.has(q)), rnd);
  const old = shuffle(pool.filter((q) => seen.has(q)), rnd);
  return [...fresh, ...old].slice(0, n);
}
export function groupSetItems(week = weekKey()) {
  const rnd = seeded('group-' + week);
  const pool = C.order.flatMap((lid) => C.lessons[lid].prac || []).filter((q) => C.questions[q]);
  return shuffle(pool, rnd).slice(0, Math.min(21, pool.length));
}

let aiBusy = false;
export function practice() {
  const r = getRun();
  const opened = openedLessons(S.pid);
  const lids = C.order;
  const sel = new Set((myState().pracSel || []).filter((x) => C.lessons[x]));
  if (!sel.size) lids.filter((l) => opened.has(l)).forEach((l) => sel.add(l));
  if (!sel.size && lids[0]) sel.add(lids[0]);
  const rq = reviewQueue(S.pid);
  const wk = weekKey();
  const didSet = eventsOf(S.pid).some((e) => e.wk === wk);
  const m = personMetrics(S.pid, 'all');
  const weak = weakestTopics(m)[0];
  const cs = claudeState();
  const lessonPick = C.units.filter((u) => u.lessons.some((id) => C.lessons[id])).map((u) => `<div style="margin-bottom:8px"><div class="small muted" style="margin-bottom:6px">${t('Unit {u}', { u: u.id })} · ${esc(L(u.title))}</div><div class="pick-list">${u.lessons.filter((id) => C.lessons[id]).map((id) => `<label><input type="checkbox" name="pl" value="${id}" ${sel.has(id) ? 'checked' : ''}>${u.id}.${C.lessons[id].n} ${esc(L(C.lessons[id].title))}</label>`).join('')}</div></div>`).join('');
  const html = `<div class="page">
    <div class="head"><div><h1>${t('Practice')}</h1><p>${t('Original GMAT-style questions from the course, real Official Guide questions from your book, and Claude drills for your weak spots. The exam gives you about 2:08 per question.')}</p></div></div>
    ${r && !r.done ? `<div class="notice info" style="margin-bottom:18px">${icon('play')}<div><b>${esc(r.title)}</b> · ${t('Question {a} of {b}', { a: r.idx + 1, b: r.items.length })}. <a href="${r.kind === 'quiz' ? '#q-' + r.lid : '#run'}">${t('Continue this set')}</a></div></div>` : ''}
    <div class="modes">
      <section class="card mode">
        <h3>${icon('target')}${t('Topic practice')}</h3>
        <p>${t('Pick lessons and a difficulty. You see the explanation right after each answer.')}</p>
        <div id="lpick">${lessonPick}</div>
        <div class="opts">
          <label class="hide" for="pdiff">${t('Difficulty')}</label><select class="input" id="pdiff"><option value="all">${t('All levels')}</option><option value="e">${t('Easy')}</option><option value="m">${t('Medium')}</option><option value="h">${t('Hard')}</option></select>
          <label class="hide" for="pnum">${t('Questions')}</label><select class="input" id="pnum"><option value="5">5</option><option value="10" selected>10</option><option value="15">15</option></select>
          <button class="btn pri" data-act="topic">${t('Start')}</button>
        </div>
      </section>
      <section class="card mode">
        <h3>${icon('clock')}${t('Timed set, exam mode')}</h3>
        <p>${t('Mixed questions from the lessons you selected, 2:08 each on average, checked only at the end, like the real section.')}</p>
        <div class="opts"><button class="btn pri" data-act="timed" data-n="10">${t('10 questions, 21 min')}</button><button class="btn" data-act="timed" data-n="21">${t('21 questions, 45 min')}</button></div>
      </section>
      <section class="card mode">
        <h3>${icon('users')}${t('Weekly group set')}</h3>
        <p>${t('The same 21 questions for all of you this week, 45 minutes, exam mode. Your first try goes on the dashboard next to the others.')}</p>
        <div class="opts">${didSet ? `<span class="chip good">${icon('check')}${t('Done this week')}</span><a class="btn" href="#dash">${t('Compare on the dashboard')}</a>` : `<button class="btn pri" data-act="group">${t('Start the group set')}</button>`}</div>
      </section>
      <section class="card mode">
        <h3>${icon('book')}${t('Official Guide 2022 log')}</h3>
        <p>${t('Solve real questions in your book. Enter your letter here: the app checks it against the answer key, times you and adds misses to review.')}</p>
        <div class="opts"><a class="btn pri" href="#og">${t('Open the log')}</a></div>
      </section>
      <section class="card mode">
        <h3>${icon('repeat')}${t('Review your misses')}</h3>
        <p>${rq.due.length ? t('{n} questions are due today. Missed questions return after 1, 3 and 7 days until you get them right.', { n: rq.due.length }) : t('Nothing is due right now. Missed questions return after 1, 3 and 7 days until you get them right.')}</p>
        <div class="opts"><a class="btn ${rq.due.length ? 'pri' : ''}" href="#review">${t('Open review')}</a></div>
      </section>
      <section class="card mode">
        <h3>${icon('spark')}${t('Claude drill on your weakest topic')}</h3>
        <p>${weak ? t('Your weakest topic so far: {topic} ({p} first try). Claude writes 5 fresh questions on it.', { topic: esc(L(C.topics[weak.tag])), p: pct(weak.r) }) : t('After about 15 answers the app knows your weakest topic. Until then, pick a lesson above and Claude writes questions on it.')}</p>
        <p class="note">${t('AI practice is not official and can contain mistakes, so it never counts toward the Performance rank.')}</p>
        <div class="opts">${cs === 'ready' ? `<button class="btn pri" data-act="ai" ${aiBusy ? 'disabled' : ''}>${aiBusy ? t('Writing questions…') : t('Write 5 questions')}</button>` : `<span class="note">${t('Available in the online hub, where Claude runs on your own account.')}</span>`}</div>
        <div id="aimsg" class="note"></div>
      </section>
    </div>
  </div>`;
  return {
    title: t('Practice'), ctx: 'P', html,
    mount(root) {
      const chosen = () => $$('input[name="pl"]:checked', root).map((i) => i.value);
      root.querySelector('#main').addEventListener('change', (e) => { if (e.target.name === 'pl') import('../store.js').then(({ patchState }) => patchState({ pracSel: chosen() }, 3000)); });
      root.querySelector('#main').addEventListener('click', async (e) => {
        const a = e.target.closest('[data-act]'); if (!a) return;
        const act = a.dataset.act;
        if (act === 'topic') {
          const ls = chosen(); if (!ls.length) { toast(t('Choose at least one lesson.')); return; }
          const items = pick(poolFor(ls, $('#pdiff').value), +$('#pnum').value).map((qid) => ({ qid }));
          if (!items.length) { toast(t('No questions match. Try all levels.')); return; }
          startRun({ kind: 'prac', title: t('Topic practice'), sub: ls.length === 1 ? L(C.lessons[ls[0]].title) : t('{n} lessons', { n: ls.length }), items, feedback: 'now' });
        } else if (act === 'timed') {
          const n = +a.dataset.n; const ls = chosen().length ? chosen() : C.order;
          const items = pick(poolFor(ls, 'all'), n).map((qid) => ({ qid }));
          startRun({ kind: 'timed', title: t('Timed set'), sub: t('{n} questions in {m} min', { n: items.length, m: n === 21 ? 45 : Math.round((items.length * TARGET) / 60000) }), items, feedback: 'end', limitMs: n === 21 ? 45 * 60000 : items.length * TARGET });
        } else if (act === 'group') {
          const wk = weekKey(); const items = groupSetItems(wk).map((qid) => ({ qid }));
          startRun({ kind: 'set', title: t('Weekly group set'), sub: wk, items, feedback: 'end', limitMs: Math.round(45 * 60000 * (items.length / 21)), week: wk, back: '#dash' });
        } else if (act === 'ai') {
          aiDrill(weak?.tag || null, chosen()[0] || C.order[0], a);
        }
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
      <div class="og-grid">${ns.map((n) => { const s = first.get(`${ogSrc}-${n}`); const pg = rows[n][3]; const lid = inLesson[n]; const tip = [pg ? t('page {p}', { p: pg }) : '', lid ? t('Lesson {l}', { l: `${C.units.find((u) => u.lessons.includes(lid)).id}.${C.lessons[lid].n}` }) : ''].filter(Boolean).join(' · '); return `<button data-og="${n}" class="${isGeo ? 'geo' : s === 1 ? 'ok' : s === 0 ? 'no' : ''}" ${isGeo ? 'disabled' : ''} aria-label="${t('Question {n}', { n })}${tip ? ', ' + esc(tip) : ''}"${tip ? ` title="${esc(tip)}"` : ''}>${n}</button>`; }).join('')}</div></div>`;
  };
  const intro = ogSrc === 'ogqr19'
    ? t('Problem Solving questions 1–176 from the Quantitative Review 2019, sorted by topic. Geometry is crossed out because GMAT Focus has none. Question text stays in your book; this page holds only numbers and the answer key.')
    : t('Problem Solving questions 1–262, sorted by topic. Easy 1–99, medium 100–167, hard 168–262. Geometry is crossed out because GMAT Focus has none. Question text stays in your book; this page holds only numbers and the answer key.');
  const html = `<div class="page">
    <div class="head"><div><h1>${t('Official Guide log')}</h1><p>${intro}</p></div>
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

/* ---------- Review: due misses, cards, error log ---------- */
let cardState = null;
export function review() {
  const rq = reviewQueue(S.pid);
  const cards = cardsDue(S.pid);
  const ev = eventsOf(S.pid);
  const misses = ev.filter((e) => !e.ok && e.q && e.s !== 'card' && e.s !== 'ai' && e.s !== 'video' && e.s !== 'book').reverse().slice(0, 60);
  const ql = (qid) => { const q = C.questions[qid]; if (!q || q.book) return bookLabel(qid, t); return `${L(C.lessons[q.lesson]?.title)} · ${snip(L(q.q), 72)}`; };
  const fixedSet = new Set(); { const last = {}; for (const e of ev) if (e.q) last[e.q] = e.ok; for (const [k, v] of Object.entries(last)) if (v) fixedSet.add(k); }
  if (!cardState || cardState.day !== dayKey()) cardState = { day: dayKey(), i: 0, show: false };
  const card = cards[0];
  const html = `<div class="page">
    <div class="head"><div><h1>${t('Review')}</h1><p>${t('Every miss comes back after 1, 3 and 7 days. Getting it right three times in a row clears it. This is what turns mistakes into points.')}</p></div></div>
    <div class="grid2">
      <section class="card pad">
        <h3 style="font-size:17px;margin-bottom:6px">${t('Due today')}</h3>
        ${rq.due.length ? `<p class="muted" style="margin-bottom:12px">${t('{n} questions. Official Guide questions open with your book.', { n: rq.due.length })}</p>
          <div class="list" style="padding:0;margin-bottom:14px">${rq.due.slice(0, 8).map((x) => `<div class="row"><span style="min-width:0">${esc(ql(x.qid))}</span><span class="chip">${t('round {n} of 3', { n: x.stage + 1 })}</span></div>`).join('')}</div>
          <button class="btn pri" data-act="rev">${t('Start review ({n})', { n: rq.due.length })}</button>`
          : `<div class="empty" style="padding:16px 0"><b>${t('Nothing due')}</b>${rq.later.length ? t('Next review: {d}.', { d: fmtDate(rq.later[0].dueAt) }) : t('Misses from quizzes and practice will appear here.')}</div>`}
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
      <h3 style="font-size:17px;margin-bottom:10px">${t('Error log')}</h3>
      ${misses.length ? `<div class="scroll-x"><table class="cmp" style="min-width:600px"><thead><tr><th>${t('Question')}</th><th>${t('When')}</th><th>${t('Time')}</th><th>${t('Why')}</th><th>${t('Status')}</th></tr></thead><tbody>
      ${misses.map((e) => `<tr><td style="font-weight:400">${esc(ql(e.q))}</td><td>${fmtDate(e.ts)}</td><td>${msShort(e.ms || 0)}</td><td>${e.et ? t(e.et[0].toUpperCase() + e.et.slice(1)) : '<span class="muted">—</span>'}</td><td>${fixedSet.has(e.q) ? `<span class="chip good">${t('fixed')}</span>` : `<span class="chip bad">${t('open')}</span>`}</td></tr>`).join('')}
      </tbody></table></div>` : `<div class="empty"><b>${t('No misses yet')}</b>${t('When you miss a question, pick why: concept, careless, timing or misread. The pattern tells you whether to study more or slow down.')}</div>`}
    </section>
  </div>`;
  return {
    title: t('Review'), ctx: 'R', html, keepScroll: true,
    mount(root) {
      root.querySelector('#main').addEventListener('click', (e) => {
        const a = e.target.closest('[data-act]'); const c = e.target.closest('[data-card]');
        if (c && card) { addEvent({ q: card.id, s: 'card', ok: +c.dataset.card }); cardState.show = false; render(); return; }
        if (!a) return;
        if (a.dataset.act === 'flip') { cardState.show = true; render(); }
        if (a.dataset.act === 'rev') startRun({ kind: 'rev', title: t('Review'), items: rq.due.slice(0, 20).map((x) => ({ qid: x.qid })), feedback: 'now', back: '#review' });
      });
    },
  };
}
