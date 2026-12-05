// #answers (your own) and #answers-<pid> (anyone's, for the admin): every answer with the question, the letter given and
// the right letter side by side, so a disputed mark can be checked. Answers saved since 5 Dec 2026 carry what the student
// saw (course question text and choices, or the book, edition, number and ID); older ones are shown from the current files.
import { S } from '../store.js';
import { C, lessonNum } from '../course.js';
import { t, fmtDate } from '../i18n.js';
import { esc, icon, LETTERS, msShort, pct } from '../util.js';
import { md, mdi } from '../md.js';
import { people, me, avatar, isAdmin, render, go } from '../main.js';
import { eventsOf } from '../metrics.js';
import { ERR_LABEL } from '../repair.js';

let filter = 'all'; // all | wrong | book
let limit = 60;
let lastPid = null;
let stay = false; // keep the scroll place when a filter changes

const SRC = { quiz: 'Lesson quiz', prac: 'Practice', set: 'Weekly group set', rev: 'Spaced review', fix: 'Mistake repair', ai: 'Claude drill', og: 'Official book set', book: 'Marked in the book' };
const enOf = (x) => String(x?.en ?? x ?? '');
const time = (ts) => new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

// one answer, with the question as the student saw it when that was saved, else as the files have it now
function entry(e) {
  const cur = C.questions[e.q] || null;
  const snap = e.qx || null;
  const bookSrc = snap?.b || cur?.book || null;
  const selfMarked = e.s === 'book';
  const right = typeof e.a === 'number' ? e.a : (typeof cur?.a === 'number' ? cur.a : null);
  const keyNow = typeof cur?.a === 'number' ? cur.a : null;
  return {
    e, cur, snap, bookSrc, selfMarked, right,
    keyChanged: typeof e.a === 'number' && keyNow != null && keyNow !== e.a ? { then: e.a, now: keyNow } : null,
    text: snap?.t ?? (cur && !cur.book ? enOf(cur.q) : null),
    choices: snap?.ch ?? (cur && !cur.book ? (cur.ch || []).map(enOf) : null),
    fromNow: !snap,
  };
}

function questionHtml(x) {
  const { e, cur, snap, bookSrc, selfMarked } = x;
  if (selfMarked) {
    const m = /^([a-z0-9]+)-(\d+)-(\d+)$/.exec(e.q);
    const ed = snap?.ed || enOf(C.sources[m?.[1]]?.title) || e.q;
    return `<p class="aref">${icon('book')}<span><b>${esc(ed)}</b> · ${t('chapter {c}, problem {n}', { c: snap?.ch ?? m?.[2] ?? '?', n: snap?.n ?? m?.[3] ?? '?' })}</span></p>`;
  }
  if (bookSrc) {
    const ed = snap?.ed || enOf(C.sources[bookSrc]?.title);
    const n = snap?.n ?? cur?.n; const id = snap?.id ?? cur?.code; const pg = snap?.pg ?? cur?.page;
    return `<p class="aref">${icon('book')}<span><b>${esc(ed)}</b> · ${t('Problem Solving question {n}', { n: esc(n) })}${id ? ` · ID ${esc(id)}` : ''}${pg ? ` · ${t('page {p}', { p: esc(pg) })}` : ''}</span></p><p class="note">${t('The question text stays in the book.')}</p>`;
  }
  if (x.text) return `<div class="md aq">${md(x.text)}</div>`;
  return `<p class="muted">${e.s === 'ai' ? t('A Claude drill question. Its text was not saved with this older answer.') : t('This question is no longer in the course files.')}</p>`;
}

function pairHtml(x) {
  const { e, right, choices, selfMarked } = x;
  if (selfMarked) return `<div class="apair one"><div class="aside ${e.ok ? 'ok' : 'no'}"><span class="label">${t('Marked by the student')}</span><b>${e.ok ? t('Right') : t('Wrong')}</b></div></div>`;
  const opt = (i) => (i == null ? '—' : `<b class="al">${LETTERS[i]}</b>${choices?.[i] != null ? `<span class="at">${mdi(choices[i])}</span>` : ''}`);
  return `<div class="apair">
    <div class="aside ${e.ok ? 'ok' : 'no'}"><span class="label">${t('Answer given')}</span><div class="aopt">${typeof e.c === 'number' ? opt(e.c) : '—'}</div></div>
    <div class="aside key"><span class="label">${t('Right answer')}</span><div class="aopt">${opt(right)}</div></div>
  </div>`;
}

function cardHtml(x) {
  const { e, cur } = x;
  const lesson = cur?.lesson ? `${t('Lesson {l}', { l: lessonNum(cur.lesson) })}` : '';
  const meta = [time(e.ts), t(SRC[e.s] || 'Practice'), lesson, e.ms ? msShort(e.ms) : ''].filter(Boolean).map(esc).join(' · ');
  const why = e.et || e.nt ? `<p class="awhy">${e.et ? `<span class="chip">${esc(t(ERR_LABEL[e.et] || e.et))}</span>` : ''}${e.nt ? `<span><b>${t('Next time I will')}</b> ${esc(e.nt)}</span>` : ''}</p>` : '';
  const changed = x.keyChanged ? `<div class="notice small">${icon('alert')}<div>${t('The answer key for this question changed after this answer: it was {a}, now it is {b}. The mark uses the key at the time.', { a: LETTERS[x.keyChanged.then], b: LETTERS[x.keyChanged.now] })}</div></div>` : '';
  return `<article class="card ans ${e.ok ? 'ok' : 'no'}">
    <div class="ahead"><span class="amark">${e.ok ? icon('check') : icon('x')}${e.ok ? t('Right') : t('Wrong')}</span><span class="muted small">${meta}</span>${x.fromNow ? `<span class="chip" title="${t('Saved before questions were stored with answers. Shown from the current course files.')}">${t('from current files')}</span>` : ''}</div>
    ${questionHtml(x)}
    ${pairHtml(x)}
    ${why}${changed}
  </article>`;
}

export function answers(param) {
  const admin = isAdmin();
  const pid = param && S.profiles[param] ? param : S.pid;
  if (pid !== S.pid && !admin) { go('answers'); return { html: '' }; }
  if (pid !== lastPid) { limit = 60; lastPid = pid; }
  const keep = stay; stay = false;
  const p = { id: pid, ...S.profiles[pid] };
  const all = eventsOf(pid).filter((e) => e.q && e.s !== 'card' && e.s !== 'video').reverse().map(entry);
  const hasBook = all.some((x) => x.bookSrc || x.selfMarked);
  if (filter === 'book' && !hasBook) filter = 'all';
  const shown = all.filter((x) => (filter === 'wrong' ? !x.e.ok : filter === 'book' ? !!(x.bookSrc || x.selfMarked) : true));
  const wrong = all.filter((x) => !x.e.ok).length;
  let day = '';
  const list = shown.slice(0, limit).map((x) => {
    const d = fmtDate(x.e.ts, { weekday: 'long', day: 'numeric', month: 'long' });
    const h = d !== day ? `<h3 class="aday">${esc(d)}</h3>` : '';
    day = d;
    return h + cardHtml(x);
  }).join('');
  const picker = admin ? `<label class="apick"><span class="label">${t('Student')}</span><select id="apick">${people().map((q) => `<option value="${esc(q.id)}" ${q.id === pid ? 'selected' : ''}>${esc(q.name)}</option>`).join('')}</select></label>` : '';
  const seg = `<div class="seg" role="group" aria-label="${t('Show')}">${[['all', t('All')], ['wrong', t('Wrong only')], ...(hasBook ? [['book', t('Book questions')]] : [])].map(([k, l]) => `<button data-af="${k}" class="${filter === k ? 'on' : ''}" aria-pressed="${filter === k}">${l}</button>`).join('')}</div>`;
  const html = `<div class="page narrow">
    <div class="head"><div><h1>${pid === S.pid ? t('My answers') : t('Answers: {name}', { name: esc(p.name) })}</h1><p>${t('Every answer with its question, the letter given and the right letter, newest first.')}</p></div></div>
    <section class="card pad aktop">
      <div class="awho">${avatar(p, 36)}<div><b>${esc(p.name)}</b><div class="small muted">${t('{n} answers · {w} wrong · {p} right', { n: all.length, w: wrong, p: pct(all.length ? (all.length - wrong) / all.length : 0) })}</div></div></div>
      <div class="actl">${picker}${seg}</div>
    </section>
    ${list || `<div class="empty"><b>${filter === 'all' ? t('No answers yet') : t('Nothing here')}</b>${filter === 'all' ? t('Answers show up here as soon as questions are answered.') : t('Try another filter.')}</div>`}
    ${shown.length > limit ? `<div class="btns" style="justify-content:center;margin-top:16px"><button class="btn" data-act="amore">${t('Show {n} more', { n: Math.min(60, shown.length - limit) })}</button></div>` : ''}
    <p class="note" style="margin-top:16px">${t('Answers saved since 5 December 2026 keep the question exactly as the student saw it. Older answers are shown from the current course files and are marked.')}</p>
  </div>`;
  return {
    title: pid === S.pid ? t('My answers') : t('Answers: {name}', { name: p.name }), ctx: 'X', html, keepScroll: keep,
    mount(root) {
      const main = root.querySelector('#main');
      main.addEventListener('change', (e) => { if (e.target.id === 'apick') go(e.target.value === S.pid ? 'answers' : `answers-${e.target.value}`); });
      main.addEventListener('click', (e) => {
        const f = e.target.closest('[data-af]'); if (f) { filter = f.dataset.af; limit = 60; stay = true; render(); return; }
        if (e.target.closest('[data-act="amore"]')) { limit += 60; stay = true; render(); }
      });
    },
  };
}
