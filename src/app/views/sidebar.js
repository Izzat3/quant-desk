// Course sidebar: overall progress, Continue, units accordion, lessons with their five parts.
// A sticky column on wide screens, a drawer under 960 px, a 56 px strip in focus mode.
import { S } from '../store.js';
import { C, unitOf, lessonNum, glyphHtml, BOOKS } from '../course.js';
import { t, L } from '../i18n.js';
import { esc, icon, ls, $, $$, shuffle, pct } from '../util.js';
import { app, go } from '../main.js';
import { PARTS, continueTarget, unitSetBest } from '../progress.js';
import { getRun, startRun } from './runner.js';

export const PART_LABEL = { watch: 'Watch a video', learn: 'Learn', check: 'Check quiz', prac: 'Practice', book: 'Book questions', review: BOOKS ? 'Cards and next reading' : 'Formula cards' };
export const PART_SHORT = { watch: 'Watch', learn: 'Learn', check: 'Check', prac: 'Practice', book: 'Book', review: 'Review' };

export function ring(status, label) {
  const sr = label ? `<span class="sr">${esc(label)}</span>` : '';
  if (status === 'done') return `<span class="ring done">${sr}<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="9.5" class="fill"/><path class="ck" d="M6 10.4l2.7 2.7L14.2 7.4"/></svg></span>`;
  if (status === 'half') return `<span class="ring half">${sr}<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8.5" class="o"/><path class="hf" d="M10 1.5a8.5 8.5 0 0 1 0 17z"/></svg></span>`;
  return `<span class="ring todo">${sr}<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8.5" class="o"/></svg></span>`;
}
const statusLabel = (s) => (s === 'done' ? t('Mastered') : s === 'half' ? t('Started') : t('Not started'));

// count shown next to a part: "38%", "2/6", "7/24", "3/21", "—"
export function partCount(k, p) {
  const x = p[k];
  if (k === 'learn') return pct(x.pct);
  if (k === 'watch') return x.none ? '—' : x.n ? '✓' : (x.vids === 1 ? t('1 video') : t('{n} videos', { n: x.vids }));
  if (x.none) return '—';
  return `${x.n}/${x.of}`;
}

const openUnits = new Set();
let sideScroll = 0;
export const sidebarMin = () => { try { return ls.get('qd1:sidebar') === 'min'; } catch (e) { return false; } };

export function continueLabel(P, ct) {
  if (!ct) return { title: t('Course map'), sub: '' };
  const Ls = C.lessons[ct.lid];
  const r = getRun();
  const live = r && !r.done && r.lid === ct.lid && r.part === ct.part;
  let sub = t(PART_LABEL[ct.part]);
  if (live && ct.part === 'check') sub = t('Check quiz, question {a} of {b}', { a: r.idx + 1, b: r.items.length });
  else if (live) sub = t('{part}, question {a} of {b}', { part: t(PART_LABEL[ct.part]), a: r.idx + 1, b: r.items.length });
  else if (ct.part === 'learn') { const lp = P.lessons[ct.lid].parts.learn.pct; if (lp > 0.02) sub = t('Learn · {p} read', { p: pct(lp) }); }
  return { title: `${lessonNum(ct.lid)} ${L(Ls.title)}`, sub, live };
}

export function sidebarHtml(P, { lid = null, part = 'learn' } = {}) {
  const ct = continueTarget(P);
  const cl = continueLabel(P, ct);
  const curUnit = lid ? unitOf(lid)?.id : (ct ? unitOf(ct.lid)?.id : null);
  if (curUnit != null && !openUnits.has('init:' + curUnit)) { openUnits.add(curUnit); openUnits.add('init:' + curUnit); }
  const share = P.total ? P.mastered / P.total : 0;
  const units = C.units.map((u) => {
    const U = P.units[u.id];
    const sub = [u.soon ? '' : t('{n} lessons', { n: U.ready }), BOOKS && u.atq ? t('ATQ ch. {c}', { c: u.atq }) : ''].filter(Boolean).join(' · ');
    if (u.soon || !U.ready) {
      return `<div class="unit soon"><div class="unit-row" aria-disabled="true">${ring('todo')}<span class="ut">${u.id} · ${esc(L(u.title))}<small>${esc(L(u.sub))}</small></span><span class="badge">${t('Coming soon')}</span></div></div>`;
    }
    const open = openUnits.has(u.id);
    const ready = u.lessons.filter((id) => C.lessons[id]);
    const lessonsHtml = ready.map((id) => {
      const Ls = C.lessons[id]; const LP = P.lessons[id]; const cur = id === lid;
      const parts = cur ? `<ul class="steps">${stepsFor(id, LP).map((k, i) => {
        const done = stepDone(k, LP);
        return `<li><button type="button" data-goto="${k}" class="${k === pageOf(part) ? 'on' : ''}${done ? ' done' : ''}"><span class="k">${done ? icon('check') : i + 1}</span><span class="pl">${t(STEP_LABEL[k])}</span><span class="n">${stepCount(k, id, LP)}</span></button></li>`;
      }).join('')}</ul>` : '';
      const vn = (Ls.videos || []).length;
      return `<li class="les${cur ? ' cur' : ''}"><a href="#l-${id}"${cur ? ' aria-current="page"' : ''}><span class="lthumb cover" aria-hidden="true"><span class="glyph">${glyphHtml(id, esc)}</span></span><span class="lt"><b><span class="ln">${u.id}.${Ls.n}</span> ${esc(L(Ls.title))}</b><small>${vn ? `${icon('video')}${(vn === 1 ? t('1 video') : t('{n} videos', { n: vn }))} · ` : ''}${t('{m} min', { m: Ls.min })}</small></span>${ring(LP.status, statusLabel(LP.status))}</a>${parts}</li>`;
    }).join('');
    const best = unitSetBest(P.events, u.id);
    return `<div class="unit${open ? ' open' : ''}">
      <button type="button" class="unit-row" data-unit="${u.id}" aria-expanded="${open}" aria-controls="un-${u.id}">${ring(U.status)}<span class="ut">${u.id} · ${esc(L(u.title))}<small>${esc(sub)}</small></span><span class="uc">${U.done}/${U.ready}</span><span class="chev">${icon('chevR')}</span><span class="bar ubar" aria-hidden="true"><i style="width:${(U.done / U.ready) * 100}%"></i></span></button>
      <div class="ubody" id="un-${u.id}"${open ? '' : ' hidden'}><ul class="lessons">${lessonsHtml}</ul>
      <button type="button" class="timed" data-unitset="${u.id}">${icon('clock')}<span>${t('Unit {u} timed set', { u: u.id })}<small>${best ? t('Best {a} of {b}', { a: best.ok, b: best.n }) : t('10 questions, 20 min')}</small></span></button></div>
    </div>`;
  }).join('');
  const miniUnit = C.units.find((u) => u.id === curUnit);
  const mini = miniUnit ? miniUnit.lessons.filter((id) => C.lessons[id]).map((id) => `<a href="#l-${id}" class="mini-l ${P.lessons[id].status}${id === lid ? ' cur' : ''}" title="${esc(L(C.lessons[id].title))}" aria-label="${esc(lessonNum(id) + ' ' + L(C.lessons[id].title))}">${lessonNum(id)}</a>`).join('') : '';
  return `<div class="cnav-head">
      <h2>${t('Course')}</h2>
      <button type="button" class="iconbtn wide-sb" data-sb="min" aria-label="${t('Hide the course menu')}" title="${t('Focus mode: hide the course menu')}">${icon('sidebar')}</button>
      <button type="button" class="iconbtn drawer-sb" data-sb="close" aria-label="${t('Close the course menu')}">${icon('x')}</button>
    </div>
    <div class="cnav-mini"><button type="button" class="iconbtn" data-sb="max" aria-label="${t('Show the course menu')}" title="${t('Show the course menu')}">${icon('sidebar')}</button>${mini}</div>
    <div class="cnav-body">
      <div class="overall"><span>${t('{a} of {b} lessons mastered · {p}', { a: P.mastered, b: P.total, p: pct(share) })}</span><div class="bar"><i style="width:${share * 100}%"></i></div></div>
      ${ct ? `<button type="button" class="cont" data-continue>${icon('play')}<span><b>${ct.resume ? t('Continue') : t('Start')}: ${esc(cl.title)}</b><small>${esc(cl.sub)}</small></span></button>` : ''}
      <div class="units-nav">${units}</div>
      <a class="cnav-foot" href="#guide">${icon('map')}${t('How to study this course')}</a>
    </div>`;
}

/* ---------- lesson steps (shared by the step bar and this menu) ---------- */
export const STEPS = ['learn', 'check', 'prac', 'book', 'review', 'more'];
export const STEP_SHORT = { learn: 'Learn', check: 'Check', prac: 'Practice', book: 'Book', review: 'Review', more: 'Elsewhere' };
export const STEP_LABEL = { learn: 'Watch and read', check: 'Check quiz', prac: 'Practice', book: 'Book questions', review: BOOKS ? 'Cards and next reading' : 'Formula cards', more: 'Test yourself elsewhere' };
export const STEP_TITLE = { learn: 'Watch and read', check: 'Check yourself', prac: 'Practice questions', book: 'Real questions from your books', review: BOOKS ? 'Cards and next reading' : 'Formula cards', more: 'Test yourself elsewhere' };
export const pageOf = (k) => (k === 'watch' ? 'learn' : STEPS.includes(k) ? k : 'learn');
export function stepsFor(lid, LP) {
  const Ls = C.lessons[lid];
  return STEPS.filter((k) => !(k === 'book' && LP.parts.book.none) && !(k === 'review' && LP.parts.review.none && !(BOOKS && Ls.next)));
}
export function stepDone(k, LP) {
  if (k === 'learn') return LP.parts.learn.done && LP.parts.watch.done;
  if (k === 'more') return false;
  const x = LP.parts[k]; return x.done && !x.none;
}
export function stepCount(k, lid, LP) {
  if (k === 'more') return String((C.lessons[lid].ext || []).length + (C.extAll || []).length);
  return partCount(k, LP.parts);
}
export function stepperHtml(lid, LP, active) {
  const steps = stepsFor(lid, LP); const on = pageOf(active);
  return steps.map((k, i) => {
    const done = stepDone(k, LP); const cur = k === on;
    return `<button type="button" data-goto="${k}" class="stp${cur ? ' on' : ''}${done ? ' done' : ''}"${cur ? ' aria-current="step"' : ''}><span class="k">${done ? icon('check') : i + 1}</span><span class="t">${t(STEP_SHORT[k])}</span><small>${stepCount(k, lid, LP)}</small></button>`;
  }).join('<span class="stp-line" aria-hidden="true"></span>');
}

export function studyClass() { return sidebarMin() ? 'study min' : 'study'; }

/* ---------- actions ---------- */
export function openLesson(lid, part) {
  app.jump = { lid, part: part || 'learn' };
  go(`l-${lid}`);
}
export function continueGo(P) {
  const ct = continueTarget(P);
  if (!ct) { go('course'); return; }
  const r = getRun();
  if (r && !r.done && r.lid === ct.lid && r.part === ct.part) { go(r.kind === 'quiz' ? `q-${r.lid}` : 'run'); return; }
  openLesson(ct.lid, ct.part);
}
function pickFresh(pool, n) {
  const seen = new Set(); for (const d of Object.values(S.ev)) if (d && d.pid === S.pid) for (const e of d.e || []) if (e.q) seen.add(e.q);
  return [...shuffle(pool.filter((q) => !seen.has(q))), ...shuffle(pool.filter((q) => seen.has(q)))].slice(0, n);
}
export function startUnitSet(uid) {
  const u = C.units.find((x) => String(x.id) === String(uid)); if (!u) return;
  const lids = u.lessons.filter((id) => C.lessons[id]);
  const all = lids.flatMap((id) => [...(C.lessons[id].prac || []), ...(C.lessons[id].quiz || [])]).filter((q) => C.questions[q]);
  const mh = all.filter((q) => C.questions[q].d !== 'e');
  const easy = all.filter((q) => C.questions[q].d === 'e');
  const items = shuffle([...pickFresh(mh, 8), ...pickFresh(easy, 2)]).slice(0, 10).map((qid) => ({ qid }));
  startRun({ kind: 'timed', title: t('Unit {u} timed set', { u: u.id }), sub: t('{n} questions in {m} min', { n: items.length, m: 20 }), items, feedback: 'end', limitMs: 20 * 60000, unit: u.id, back: '#course' });
}

/* ---------- behaviour ---------- */
// opts: { onGoto(part), getP() } ; returns cleanup
export function mountSidebar(root, opts = {}) {
  const study = $('.study', root); const nav = $('#cnav', root);
  if (!study || !nav) return () => {};
  const scrim = $('.cnav-scrim', root);
  let opener = null;
  const isDrawer = () => matchMedia('(max-width: 959px)').matches;
  const restoreScroll = () => {
    nav.scrollTop = sideScroll;
    const cur = $('.les.cur', nav);
    if (cur) { const top = cur.offsetTop; if (top < nav.scrollTop + 40 || top > nav.scrollTop + nav.clientHeight - 120) nav.scrollTop = Math.max(0, top - nav.clientHeight / 3); }
  };
  restoreScroll();
  const onScroll = () => { sideScroll = nav.scrollTop; };
  nav.addEventListener('scroll', onScroll, { passive: true });
  const openDrawer = (btn) => {
    opener = btn || document.activeElement;
    document.body.classList.add('drawer-open');
    nav.setAttribute('role', 'dialog'); nav.setAttribute('aria-modal', 'true');
    $$('[data-sb="open"]', root).forEach((b) => b.setAttribute('aria-expanded', 'true'));
    restoreScroll();
    setTimeout(() => $('[data-sb="close"]', nav)?.focus(), 30);
  };
  const closeDrawer = (refocus = true) => {
    if (!document.body.classList.contains('drawer-open')) return;
    document.body.classList.remove('drawer-open');
    nav.removeAttribute('role'); nav.removeAttribute('aria-modal');
    $$('[data-sb="open"]', root).forEach((b) => b.setAttribute('aria-expanded', 'false'));
    if (refocus && opener && document.contains(opener)) opener.focus();
  };
  const setMin = (on) => {
    try { ls.set('qd1:sidebar', on ? 'min' : 'open'); } catch (e) { /* private mode */ }
    study.classList.toggle('min', on);
    if (!on) setTimeout(() => { restoreScroll(); $('[data-sb="min"]', nav)?.focus(); }, 30); else $('[data-sb="max"]', nav)?.focus();
  };
  const onClick = (e) => {
    const sb = e.target.closest('[data-sb]');
    if (sb) {
      const k = sb.dataset.sb;
      if (k === 'open') openDrawer(sb); else if (k === 'close') closeDrawer(); else if (k === 'min') setMin(true); else if (k === 'max') setMin(false);
      return;
    }
    if (e.target.closest('.cnav-scrim')) { closeDrawer(); return; }
    if (!e.target.closest('#cnav')) return;
    const ub = e.target.closest('[data-unit]');
    if (ub) {
      const id = +ub.dataset.unit; const open = ub.getAttribute('aria-expanded') !== 'true';
      if (open) openUnits.add(id); else openUnits.delete(id);
      ub.setAttribute('aria-expanded', open); ub.closest('.unit').classList.toggle('open', open);
      const body = document.getElementById(`un-${id}`); if (body) body.hidden = !open;
      return;
    }
    const g = e.target.closest('[data-goto]');
    if (g) { closeDrawer(false); opts.onGoto?.(g.dataset.goto); return; }
    if (e.target.closest('[data-continue]')) { closeDrawer(false); continueGo(opts.getP ? opts.getP() : null); return; }
    const us = e.target.closest('[data-unitset]');
    if (us) { closeDrawer(false); startUnitSet(us.dataset.unitset); return; }
    if (e.target.closest('a[href]')) closeDrawer(false);
  };
  const onKey = (e) => {
    if (e.key === 'Escape' && document.body.classList.contains('drawer-open')) { e.preventDefault(); closeDrawer(); return; }
    if (e.key === 'Tab' && document.body.classList.contains('drawer-open') && isDrawer()) {
      const f = $$('button:not([disabled]),a[href]', nav).filter((x) => x.offsetParent !== null);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  };
  const mq = matchMedia('(max-width: 959px)');
  const onMq = () => { if (!mq.matches) closeDrawer(false); };
  mq.addEventListener?.('change', onMq);
  root.addEventListener('click', onClick);
  document.addEventListener('keydown', onKey);
  return () => {
    root.removeEventListener('click', onClick); document.removeEventListener('keydown', onKey);
    nav.removeEventListener('scroll', onScroll); mq.removeEventListener?.('change', onMq);
    document.body.classList.remove('drawer-open');
  };
}
// Swap the sidebar content after new answers, keeping its scroll
export function refreshSidebar(root, P, cur) {
  const nav = $('#cnav', root); if (!nav) return;
  const st = nav.scrollTop;
  const focused = document.activeElement && nav.contains(document.activeElement) ? (document.activeElement.dataset.goto || document.activeElement.getAttribute('href')) : null;
  nav.innerHTML = sidebarHtml(P, cur);
  nav.scrollTop = st;
  if (focused) $(`[data-goto="${focused}"],[href="${focused}"]`, nav)?.focus();
}
