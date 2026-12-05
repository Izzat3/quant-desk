import { S, myState } from '../store.js';
import { C, nextLesson } from '../course.js';
import { t, L } from '../i18n.js';
import { esc, icon, $, $$, hours, pct, dayKey, dayFromKey, mmss, toast } from '../util.js';
import { md, mdi } from '../md.js';
import { app, people, me, avatar, signIn, finishSignIn, go, render } from '../main.js';
import { webSignIn, webResetPassword, freeProfiles, claimProfile, authEmail, webSignOut } from '../webhost.js';
import { personMetrics, cardsDue, lessonStats, studyByDay, streakDays, lastActive, firstTries, periodStart } from '../metrics.js';
import { repairQueue } from '../repair.js';
import { lessonNum, unitOf, glyphHtml, videoUrl, videoSource } from '../course.js';
import { PARTS, courseProgress, continueTarget, unitSetBest, masteryLevel, masteryShare, LEVELS } from '../progress.js';
import { stackedColumns, legend, mountTips } from '../charts.js';
import { feedbackCardHtml, mountFeedbackClick } from '../feedback.js';
import { sidebarHtml, mountSidebar, studyClass, continueLabel, continueGo, startUnitSet, ring, PART_SHORT, partCount } from './sidebar.js';

/* ---------- login ---------- */
let pickPid = null;
// own-address copy: each person signs in with a short username (or their email) and their password; an email the admin
// has not linked yet picks its profile once
function webLogin() {
  const box = (inner) => `<div class="login" data-static><div class="card panel">${inner}</div></div>`;
  if (S.webMissing) return box(`<h1>${t('Welcome')}</h1><div class="notice">${icon('alert')}<div>${t('This copy is not connected to its database yet, so nobody can sign in. The admin adds the Firebase settings in config.js.')}</div></div>`);
  if (S.needClaim) {
    const free = freeProfiles();
    return box(`<h1>${t('Which one are you?')}</h1>
      <p class="lead">${t('You are signed in as {e}, which is not linked to a profile yet. Pick yours once; next time it opens by itself.', { e: esc(authEmail()) })}</p>
      ${free.length ? `<div class="who-pick claim">${free.map((p) => `<button type="button" data-claim="${esc(p.id)}">${avatar(p, 40)}${esc(p.name)}</button>`).join('')}</div>`
        : `<div class="notice">${icon('alert')}<div>${t('Every profile is already linked to another email. Ask the admin to check the emails in the admin panel.')}</div></div>`}
      <div class="err" id="login-err" role="alert" hidden style="margin-top:12px"></div>
      <button type="button" class="btn ghost sm" data-act="web-out" style="margin-top:16px">${t('Sign out')}</button>`);
  }
  return box(`<h1>${t('Welcome back')}</h1>
    <p class="lead">${t('Sign in with your username or email and your password.')}</p>
    <form id="login-form" autocomplete="on">
      <div class="field"><label for="em">${t('Username or email')}</label><input class="input" id="em" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" required>
        <div class="hint">${t('For example sardor, or your full email.')}</div></div>
      <div class="field"><label for="pw">${t('Password')}</label>${pwInput('')}</div>
      <div class="err" id="login-err" role="alert" hidden></div>
      <button type="submit" class="btn pri login-go" style="width:100%">${t('Sign in')}</button>
    </form>
    <button type="button" class="btn ghost sm" data-act="web-reset" style="margin-top:12px">${t('Forgot your password?')}</button>
    <div class="note" style="margin-top:14px"><p>${t('Progress saves to your shared Quant Desk, so the group dashboard stays current.')}</p></div>`);
}
// password box with an eye button that shows or hides what you typed
const pwInput = (extra) => `<div class="pwwrap"><input class="input" id="pw" type="password"${extra} autocomplete="current-password" required><button type="button" class="pweye" data-pweye aria-label="${t('Show password')}" aria-pressed="false" title="${t('Show password')}">${icon('eye')}</button></div>`;
function mountEye(root) {
  const b = root.querySelector('[data-pweye]'); const pw = $('#pw', root); if (!b || !pw) return;
  b.addEventListener('mousedown', (e) => e.preventDefault()); // keep the cursor in the password box
  b.addEventListener('click', () => {
    const show = pw.type === 'password'; pw.type = show ? 'text' : 'password';
    const label = show ? t('Hide password') : t('Show password');
    b.innerHTML = icon(show ? 'eyeOff' : 'eye'); b.setAttribute('aria-pressed', String(show)); b.setAttribute('aria-label', label); b.title = label;
  });
  pw.form?.addEventListener('submit', () => { if (pw.type === 'text') b.click(); });
}
function mountWebLogin(root) {
  mountEye(root);
  const err = (msg) => { const er = $('#login-err', root); if (er) { er.hidden = false; er.classList.remove('ok'); er.textContent = msg; } else toast(msg); };
  root.querySelectorAll('[data-claim]').forEach((b) => b.addEventListener('click', async () => {
    root.querySelectorAll('[data-claim]').forEach((x) => { x.disabled = true; });
    const r = await claimProfile(b.dataset.claim);
    if (r.ok) { finishSignIn(b.dataset.claim); return; }
    root.querySelectorAll('[data-claim]').forEach((x) => { x.disabled = false; });
    err(r.why === 'admin' ? t('That profile is the admin’s. Pick your own name.') : r.why === 'taken' ? t('Someone already linked that profile. Pick your own name, or ask the admin.') : t('That did not work. Check the connection and try again.'));
  }));
  root.querySelector('[data-act="web-out"]')?.addEventListener('click', () => webSignOut());
  root.querySelector('[data-act="web-reset"]')?.addEventListener('click', async () => {
    const em = $('#em', root)?.value.trim();
    if (!em) { err(t('Type your username or email first, then press “Forgot your password?” again.')); $('#em', root)?.focus(); return; }
    const r = await webResetPassword(em);
    const er = $('#login-err', root); if (er) { er.hidden = false; er.classList.toggle('ok', r.ok); er.textContent = r.ok ? t('A link to set a new password is on its way to your email. Check the inbox and spam.') : r.why === 'user' ? t('There is no one with that username. Check the spelling, or type your email.') : t('That did not work. Check the username and the connection.'); }
  });
  const f = $('#login-form', root);
  if (!f) return;
  ($('#em', root).value ? $('#pw', root) : $('#em', root)).focus();
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = $('#login-form .login-go', root); if (btn) btn.disabled = true;
    const r = await webSignIn($('#em', root).value, $('#pw', root).value);
    if (btn) btn.disabled = false;
    if (r.ok) { if (r.pid) finishSignIn(r.pid); else render(); return; }
    err(r.why === 'wait' ? t('Too many tries. Wait a few minutes, then try again.') : r.why === 'net' ? t('No connection. Check the internet and try again.') : r.why === 'email' ? t('That does not look like an email address.') : r.why === 'user' ? t('There is no one with that username. Check the spelling, or type your email.') : r.why === 'setup' ? t('This copy is not connected to its database yet.') : t('That username and password do not match. Try again, or press “Forgot your password?”.'));
    $('#pw', root)?.select();
  });
}

export function login() {
  if (S.web) return webLogin();
  const ps = people();
  if (!pickPid || !ps.some((p) => p.id === pickPid)) pickPid = ps[0]?.id || null;
  const hubNote = S.web ? t('Progress saves to your shared Quant Desk, so the group dashboard stays current.') : S.mode === 'hub'
    ? t('Progress saves to your shared Quant Desk, so the group dashboard stays current.')
    : t('Your progress saves on this laptop. When you are online, export it in “My analysis and sync” and import it in the shared hub.');
  return `<div class="login"><div class="card panel">
    <h1>${t('Welcome back')}</h1>
    <p class="lead">${t('Choose your profile and enter your password.')}</p>
    ${S.webMissing ? `<div class="notice" style="margin-bottom:16px">${icon('alert')}<div>${t('This copy is not connected to its database yet, so nobody can sign in. The admin adds the Firebase settings in config.js.')}</div></div>` : ''}
    ${S.hubMissing ? `<div class="notice" style="margin-bottom:16px">${icon('alert')}<div>${t('Shared saving is not available in this view, so progress saves in this browser only. Open the link while signed in to claude.ai to use the shared hub.')}</div></div>` : ''}
    ${ps.length ? `<div class="who-pick" role="radiogroup" aria-label="${t('Profile')}">${ps.map((p) => `<button type="button" role="radio" aria-checked="${p.id === pickPid}" data-pick="${esc(p.id)}" class="${p.id === pickPid ? 'on' : ''}">${avatar(p, 40)}${esc(p.name)}</button>`).join('')}</div>
    <form id="login-form" autocomplete="off">
      <div class="field"><label for="pw">${t('Password')}</label>${pwInput(S.web ? '' : ' inputmode="numeric"')}</div>
      <div class="err" id="login-err" role="alert" hidden></div>
      <button type="submit" class="btn pri login-go" style="width:100%">${t('Sign in')}</button>
    </form>` : `<div class="empty"><b>${t('No profiles yet')}</b>${t('The admin adds profiles. If you are the admin, ask Claude in the project to set them up.')}</div>`}
    <div class="note" style="margin-top:18px"><p>${S.web ? t('Forgot your password? Ask the admin to set a new one.') : t('Only the admin can add people or reset passwords, in the admin panel.')}</p><p style="margin-top:6px">${hubNote}</p></div>
  </div></div>`;
}
export function mountLogin(root) {
  if (S.web) { mountWebLogin(root); return; }
  mountEye(root);
  root.querySelectorAll('[data-pick]').forEach((b) => b.addEventListener('click', () => {
    pickPid = b.dataset.pick;
    root.querySelectorAll('[data-pick]').forEach((x) => { const on = x.dataset.pick === pickPid; x.classList.toggle('on', on); x.setAttribute('aria-checked', on); });
    $('#pw')?.focus();
  }));
  const f = $('#login-form');
  if (f) {
    $('#pw').focus();
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = $('#login-form .login-go'); if (btn) btn.disabled = true;
      const r = await signIn(pickPid, $('#pw').value.trim());
      if (btn) btn.disabled = false;
      if (r === true || r?.ok) return;
      const why = r?.why;
      const er = $('#login-err'); if (!er) return; er.hidden = false;
      er.textContent = why === 'wait' ? t('Too many tries. Wait a few minutes, then try again.') : why === 'net' ? t('No connection. Check the internet and try again.') : why === 'setup' ? t('This copy is not connected to its database yet.') : t('That password does not match this profile. Try again, or ask the admin to reset it.');
      $('#pw')?.select();
    });
  }
}

/* ---------- schedule ---------- */
export function currentWeek() {
  const today = dayKey();
  return (C.content.schedule || []).find((w) => today >= w.from && today <= w.to) || null;
}

/* ---------- home (v3: continue card, week tiles, study time, mastery, up next, study group) ---------- */
const EXAM_TS = new Date(2027, 1, 6).getTime();
export const agoText = (ts) => {
  if (!ts) return t('Not yet');
  const m = (Date.now() - ts) / 60000;
  if (m < 20) return t('Now');
  if (m < 60) return t('{n} min ago', { n: Math.round(m) });
  if (m < 24 * 60) return t('{n} h ago', { n: Math.round(m / 60) });
  const d = Math.floor((new Date().setHours(0, 0, 0, 0) - new Date(ts).setHours(0, 0, 0, 0)) / 864e5);
  return d <= 1 ? t('Yesterday') : t('{n} days ago', { n: d });
};
export const hm = (ms) => { const m = Math.round(ms / 60000); return m < 60 ? t('{m} m', { m }) : t('{h} h {m} m', { h: Math.floor(m / 60), m: m % 60 }); };
const greet = () => { const h = new Date().getHours(); return h < 5 ? 'Good evening, {name}' : h < 12 ? 'Good morning, {name}' : h < 18 ? 'Good afternoon, {name}' : 'Good evening, {name}'; };
const shortDate = (ts) => { const d = new Date(ts); return `${d.getDate()} ${t(['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()])}`; };
export function partFill(k, x) { return k === 'learn' ? x.pct : (x.none ? 0 : x.of ? x.n / x.of : 0); }
export function minutesLeft(Ls, LP) {
  const p = LP.parts;
  const m = (1 - Math.min(1, p.learn.pct)) * (Ls.min || 10) + Math.max(0, p.check.of - p.check.n) * 1.5 + Math.max(0, p.prac.of - p.prac.n) * 2.2 + (p.watch.done ? 0 : 12);
  return Math.max(5, Math.round(m / 5) * 5);
}
function groupStatus(m, goalH) {
  const elapsed = Math.min(7, ((Date.now() - periodStart('week')) / 864e5));
  const need = goalH * 36e5 * (elapsed / 7) * 0.75;
  return m.focusedMs >= need ? 'ok' : 'behind';
}
export function home() {
  const p = me();
  const st = myState();
  const goalH = +(st.goalH || 7);
  const m = personMetrics(S.pid, 'week');
  const mAll = personMetrics(S.pid, 'all');
  const rq = repairQueue(S.pid);
  const cd = cardsDue(S.pid);
  const P = courseProgress();
  const ct = continueTarget(P);
  const cl = continueLabel(P, ct);
  const target = ct?.lid;
  const TL = target ? C.lessons[target] : null;
  const LP = target ? P.lessons[target] : null;
  const unit = TL ? unitOf(target) : null;
  const allDone = P.mastered === P.total;
  const wk = currentWeek();
  const streak = streakDays(S.pid);
  const days = Math.max(0, Math.ceil((EXAM_TS - Date.now()) / 864e5));

  // ---- continue card
  const v0 = TL && (TL.videos || [])[0];
  const statusBits = LP ? [
    LP.parts.watch.none ? '' : (LP.parts.watch.done ? t('Video watched') : t('Video not watched yet')),
    t('Notes {p} read', { p: pct(LP.parts.learn.pct) }),
    t('Check quiz {a} of {b}', { a: LP.parts.check.n, b: LP.parts.check.of }),
    t('Practice {a} of {b} solved', { a: LP.parts.prac.n, b: LP.parts.prac.of }),
  ].filter(Boolean) : [];
  const ext = 'target="_blank" rel="noopener noreferrer"';
  const contCard = `<section class="card td-cont">
    <div class="td-lbl">${icon('play')}${allDone ? t('Course complete for now') : ct?.resume ? t('Continue learning') : t('Next lesson')}</div>
    ${TL && !allDone ? `<div class="td-cont-in">
      ${v0 ? `<a class="cover td-cover" href="${esc(videoUrl(v0))}" ${ext} aria-label="${esc(t('Watch on {s}', { s: videoSource(v0) }) + ': ' + v0.t)}"><span class="src">${esc(videoSource(v0))}</span><span class="glyph" aria-hidden="true">${glyphHtml(target, esc)}</span><span class="play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 4.5v15l13-7.5z"/></svg></span></a>` : `<span class="cover td-cover"><span class="glyph" aria-hidden="true">${glyphHtml(target, esc)}</span></span>`}
      <div class="td-cont-t"><span class="pill acc">${t('Lesson {n}', { n: lessonNum(target) })} · ${t('Unit {u}', { u: unit.id })}</span>
        <h2>${esc(L(TL.title))}</h2>
        <p>${statusBits.map(esc).join(' · ')}</p>
        <p class="muted">${t('About {n} minutes left', { n: minutesLeft(TL, LP) })}</p></div>
    </div>
    <div class="td-parts" aria-hidden="true">${PARTS.map((k) => { const x = LP.parts[k]; return `<span class="${x.none ? 'none' : ''}${k === ct.part ? ' cur' : ''}"><i><b style="width:${Math.round(Math.min(1, partFill(k, x)) * 100)}%"></b></i>${t(PART_SHORT[k])}</span>`; }).join('')}</div>
    <div class="btns"><button type="button" class="btn pri lg" data-continue>${ct.resume ? esc(cl.sub) : LP.status === 'half' ? t('Continue lesson') : t('Start lesson')}${icon('chevR')}</button>${v0 ? `<a class="btn lg" href="${esc(videoUrl(v0))}" ${ext} data-watchlink="${esc(target)}">${icon('video')}${LP.parts.watch.done ? t('Watch again') : t('Watch the video')}</a>` : ''}</div>`
    : `<p class="muted">${t('You have mastered every lesson that is ready. Use Practice and the Official Guide log until the next units arrive.')}</p><div class="btns"><a class="btn pri" href="#practice">${t('Practice')}</a></div>`}
  </section>`;

  // ---- week tiles
  const ft = firstTries(S.pid);
  const last50 = ft.slice(-50), prev50 = ft.slice(-100, -50);
  const r50 = last50.length ? last50.filter((e) => e.ok).length / last50.length : null;
  const rPrev = prev50.length >= 20 ? prev50.filter((e) => e.ok).length / prev50.length : null;
  const dAcc = r50 != null && rPrev != null ? Math.round((r50 - rPrev) * 100) : null;
  const solvedAll = [...P.att.entries()].filter(([q, a]) => C.questions[q] && a.last).length;
  const wkStart = periodStart('week');
  const solvedWeek = ft.filter((e) => e.ts >= wkStart && C.questions[e.q]).length;
  const doneUnits = C.units.filter((u) => P.units[u.id]?.status === 'done' && P.units[u.id].ready).map((u) => u.id);
  const goalShare = Math.min(1, m.focusedMs / (goalH * 36e5));
  const tile = (cls, label, ic, big, sub) => `<div class="td-tile ${cls}"><div class="tt"><span>${label}</span><span class="ti">${icon(ic)}</span></div><b>${big}</b>${sub}</div>`;
  const tiles = `<section class="card td-tiles" aria-label="${t('This week')}">
    ${tile('hot', t('This week'), 'clock', esc(hm(m.focusedMs)), `<span class="gbar"><i style="width:${(goalShare * 100).toFixed(0)}%"></i></span><small>${t('{p} of your {h} hour goal', { p: pct(goalShare), h: goalH })}</small>`)}
    ${tile('', t('Questions solved'), 'target', String(solvedAll), `<small>${solvedWeek ? `<span class="delta">+${solvedWeek}</span>` : ''}${t('this week')}</small>`)}
    ${tile('', t('First-try accuracy'), 'check', pct(r50), `<small>${dAcc != null ? `<span class="delta${dAcc < 0 ? ' neg' : ''}">${dAcc >= 0 ? '+' : ''}${dAcc}%</span>` : ''}${t('last {n} questions', { n: last50.length })}</small>`)}
    ${tile('', t('Lessons mastered'), 'layers', `${P.mastered}<span class="of"> ${t('of {n}', { n: P.total })}</span>`, `<small>${doneUnits.length ? t('Units {list} complete', { list: doneUnits.join(', ') }) : t('Check quiz 70% or more counts')}</small>`)}
  </section>`;

  // ---- study time, last 14 days
  const rows = studyByDay(S.pid, 14);
  const tot14 = rows.reduce((a, r) => a + r.learn + r.prac, 0);
  const series = [{ color: 'var(--s1)', name: t('Lessons and video') }, { color: 'var(--s2)', name: t('Practice') }];
  const chartRows = rows.map((r) => { const d = dayFromKey(r.day); const a = r.learn / 60000, b = r.prac / 60000; return { label: String(d.getDate()), v: [a, b], tip: `${shortDate(d.getTime())}\n${t('Lessons and video')}: ${Math.round(a)} ${t('min')}\n${t('Practice')}: ${Math.round(b)} ${t('min')}` }; });
  const timeCard = `<section class="card td-time"><div class="chd"><div><h3>${t('Study time')}</h3><p class="muted">${t('Minutes per day, last 14 days')}</p></div></div>
    <div class="td-chart">${legend(series)}${tot14 > 0 ? stackedColumns(chartRows, series, { unit: t('Study time'), width: 380, height: 230 }) : `<div class="empty sm">${t('Your study time shows here after your first session.')}</div>`}</div></section>`;

  // ---- mastery grid
  const lvlCls = ['m0', 'm1', 'm2', 'm3', 'm4'];
  const readyUnits = C.units.filter((u) => !u.soon && u.lessons.some((id) => C.lessons[id]));
  const soonUnits = C.units.filter((u) => u.soon || !u.lessons.some((id) => C.lessons[id]));
  const share = masteryShare(P);
  const mastery = `<section class="card td-mast"><div class="chd"><h3>${t('Mastery')}</h3><span class="pill" title="${esc(t('Mastered counts 100%, Proficient 80%, Familiar 50%'))}">${t('{p} of the course', { p: pct(share) })}</span></div>
    <div class="mrows">${readyUnits.map((u) => { const ids = u.lessons.filter((id) => C.lessons[id]); return `<a class="mrow" href="#course"><span class="mu"><b>${t('Unit {u}', { u: u.id })}</b><small>${esc(L(u.title))}</small></span><span class="msq">${ids.map((id) => { const lv = masteryLevel(P.lessons[id]); return `<i class="${lvlCls[lv]}${id === target ? ' cur' : ''}" data-tip="${esc(`${lessonNum(id)} ${L(C.lessons[id].title)}\n${t(LEVELS[lv])}`)}"></i>`; }).join('')}</span><span class="mp">${pct(masteryShare(P, ids))}</span></a>`; }).join('')}
    ${soonUnits.length ? `<div class="mrow soon"><span class="mu"><b>${t('Units {a} to {b}', { a: soonUnits[0].id, b: soonUnits[soonUnits.length - 1].id })}</b><small>${t('Coming soon')}</small></span><span class="msq"><i></i><i></i><i></i></span><span class="mp">${icon('lock')}</span></div>` : ''}</div>
    <div class="mleg">${[4, 3, 2, 1, 0].map((lv) => `<span><i class="${lvlCls[lv]}"></i>${t(LEVELS[lv])}</span>`).join('')}</div></section>`;

  // ---- up next
  const up = [];
  if (!st.guideSeen) up.push({ ic: 'map', href: '#guide', b: t('Read “How to study this course”'), s: t('10 minutes, once'), when: t('Today') });
  if (TL && v0 && !LP.parts.watch.done) up.push({ ic: 'video', v: true, href: videoUrl(v0), ext: true, b: t('Watch: {title}', { title: L(TL.title) }), s: `${t('Lesson {n}', { n: lessonNum(target) })} · ${videoSource(v0)} · ${t('opens in a new tab')}`, when: t('Today') });
  if (TL && LP.parts.prac.of && !LP.parts.prac.done) up.push({ ic: 'target', href: `#l-${target}`, part: 'prac', b: t('Finish practice for {n}', { n: lessonNum(target) }), s: `${t('{n} questions left', { n: LP.parts.prac.of - LP.parts.prac.n })}${LP.parts.prac.wrong ? ' · ' + t('{n} to fix', { n: LP.parts.prac.wrong }) : ''}`, when: t('Today') });
  if (rq.fix.length) up.push({ ic: 'repeat', href: '#review', b: rq.fix.length === 1 ? t('1 idea to fix') : t('{n} ideas to fix', { n: rq.fix.length }), s: t('3 new questions on each, official ones first'), when: t('Today') });
  if (rq.due.length) up.push({ ic: 'clock', href: '#review', b: rq.due.length === 1 ? t('1 idea to review') : t('{n} ideas to review', { n: rq.due.length }), s: t('One new question each, topics mixed'), when: t('Today') });
  if (TL && LP.parts.book.of && !LP.parts.book.done) up.push({ ic: 'book', href: `#l-${target}`, part: 'book', b: t('Book questions for {n}', { n: lessonNum(target) }), s: t('{n} questions', { n: LP.parts.book.of - LP.parts.book.tried }), when: t('This week') });
  if (unit) { const best = unitSetBest(P.events, unit.id); up.push({ ic: 'timer', unitset: unit.id, b: t('Unit {u} timed set', { u: unit.id }), s: `${t('10 questions · 20 minutes')} · ${best ? t('best {a} of {b}', { a: best.ok, b: best.n }) : t('not tried yet')}`, when: t('This week') }); }
  if (cd.length) up.push({ ic: 'cards', href: '#review', b: t('Review {n} cards', { n: cd.length }), s: t('About 5 minutes'), when: t('Daily') });
  const upHtml = `<section class="card td-up"><div class="chd"><h3>${t('Up next')}</h3>${wk ? `<span class="pill">${esc(L(wk.label))}</span>` : ''}</div>
    <ul class="uplist">${up.slice(0, 6).map((x) => { const inner = `<span class="ui${x.v ? ' v' : ''}">${icon(x.ic)}</span><span class="ut"><b>${esc(x.b)}</b><small>${esc(x.s)}</small></span><span class="uw${x.when === t('Today') ? ' now' : ''}">${esc(x.when)}</span>`; return `<li>${x.unitset ? `<button type="button" data-unitset="${esc(x.unitset)}">${inner}</button>` : `<a href="${esc(x.href)}"${x.ext ? ` ${ext}` : ''}${x.part ? ` data-part="${x.part}"` : ''}>${inner}</a>`}</li>`; }).join('')}</ul></section>`;

  // ---- study group (this week)
  const ps = people();
  const groupRows = ps.map((q) => ({ q, m: q.id === S.pid ? m : personMetrics(q.id, 'week'), last: lastActive(q.id) }));
  const group = ps.length > 1 ? `<section class="card td-group"><div class="chd"><h3>${t('Study group')}</h3><span class="pill">${icon('clock')}${t('This week')}</span></div>
    <div class="scroll-x"><table class="gtable"><thead><tr><th>${t('Name')}</th><th>${t('Time')}</th><th>${t('Solved')}</th><th>${t('Accuracy')}</th><th>${t('Active')}</th><th>${t('Status')}</th></tr></thead><tbody>
    ${groupRows.map(({ q, m: qm, last }) => { const s = groupStatus(qm, +((S.state[q.id] || {}).goalH || 7)); const r = qm.allFirst.r; return `<tr${q.id === S.pid ? ' class="me"' : ''}><td><span class="gname">${avatar(q, 30)}${esc(q.name)}</span></td><td>${esc(hm(qm.focusedMs))}</td><td>${qm.firsts}</td><td><span class="accb">${pct(r)}<span class="gbar sm"><i style="width:${r == null ? 0 : Math.round(r * 100)}%"></i></span></span></td><td>${esc(agoText(last))}</td><td><span class="gst ${s}">${s === 'ok' ? t('On track') : t('Behind')}</span></td></tr>`; }).join('')}
    </tbody></table></div>
    <div class="btns"><a class="btn" href="#dash">${icon('users')}${t('Open the group charts')}</a><a class="btn" href="#me">${icon('spark')}${t('Claude feedback')}</a></div></section>` : '';

  const fbCard = feedbackCardHtml();
  return {
    title: t('Today'), ctx: 'H',
    html: `<div class="page td">
      <div class="td-head"><div><h1>${t(greet(), { name: esc(p.name) })}</h1><p>${wk ? esc(L(wk.goal)) : t('Plan to the exam: first attempt about 6 February, deadline 1 March.')}</p></div>
        <div class="td-pills"><span class="hpill">${icon('timer')}${t('First attempt')} <b>${shortDate(EXAM_TS)}</b> · ${t('{n} days', { n: days })}</span><span class="hpill">${icon('flame')}<b>${streak}</b> ${t('day streak')}</span></div></div>
      ${fbCard}
      <div class="td-grid1">${contCard}${tiles}${timeCard}</div>
      <div class="td-grid2${group ? '' : ' nogroup'}">${mastery}${upHtml}${group}</div>
      <details class="card pad td-sched"><summary><h3>${t('Study schedule')}</h3>${icon('chevD')}</summary>
        <div class="scroll-x"><table class="cmp sched"><thead><tr><th>${t('Week')}</th><th>${t('Course and reading')}</th><th>${t('Real questions')}</th><th>${t('Milestone')}</th></tr></thead><tbody>
        ${(C.content.schedule || []).map((w) => `<tr${wk === w ? ' class="now"' : ''}><th>${esc(L(w.label))}</th><td data-l="${esc(t('Course and reading'))}">${esc(L(w.course))}</td><td data-l="${esc(t('Real questions'))}">${esc(L(w.real))}</td><td data-l="${esc(t('Milestone'))}">${esc(L(w.goal))}</td></tr>`).join('')}
        </tbody></table></div>
      </details>
    </div>`,
    mount(root) {
      const main = root.querySelector('#main');
      const clean = mountTips(main);
      main.addEventListener('click', (e) => {
        if (e.target.closest('[data-continue]')) { continueGo(courseProgress()); return; }
        const us = e.target.closest('[data-unitset]'); if (us) { startUnitSet(us.dataset.unitset); return; }
        mountFeedbackClick(e);
      });
      return clean;
    },
  };
}

/* ---------- guide ---------- */
export function guide() {
  const G = C.content.guide;
  const secs = G.sections;
  return {
    title: L(G.title), ctx: 'G',
    html: `<div class="page narrow guide">
      <div class="head"><div><h1 style="font-family:var(--serif);font-size:34px">${esc(L(G.title))}</h1><p>${esc(L(G.stand))}</p></div></div>
      <nav class="toc" aria-label="${t('Sections')}">${secs.map((s, i) => `<a href="#guide" data-jump="g${i}">${esc(L(s.h))}</a>`).join('')}</nav>
      <div class="read">${secs.map((s, i) => `<h2 id="g${i}">${esc(L(s.h))}</h2>${md(L(s.body))}`).join('')}</div>
      <div class="lpager"><a class="btn" href="#home">${t('Back to today')}</a><a class="btn pri" href="#l-${C.order[0]}">${t('Start Lesson 1')}</a></div>
    </div>`,
    mount(root) {
      import('../store.js').then(({ patchState, myState: ms }) => { if (!ms().guideSeen) patchState({ guideSeen: Date.now() }, 3000); });
      root.querySelectorAll('[data-jump]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); document.getElementById(a.dataset.jump)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }));
    },
  };
}

/* ---------- course map ---------- */
export function course() {
  const P = courseProgress();
  const ct = continueTarget(P);
  const cl = continueLabel(P, ct);
  const share = P.total ? P.mastered / P.total : 0;
  const pracAll = C.order.reduce((a, id) => a + P.lessons[id].parts.prac.of + P.lessons[id].parts.check.of, 0);
  const pracSolved = C.order.reduce((a, id) => a + P.lessons[id].parts.prac.n, 0) + C.order.reduce((a, id) => a + (C.lessons[id].quiz || []).filter((q) => P.att.get(q)?.last).length, 0);
  const bookAll = C.order.reduce((a, id) => a + P.lessons[id].parts.book.of, 0);
  const bookDone = C.order.reduce((a, id) => a + P.lessons[id].parts.book.tried, 0);
  const R = 34, CIRC = 2 * Math.PI * R;
  const ready = C.units.filter((u) => !u.soon && u.lessons.some((id) => C.lessons[id]));
  const soon = C.units.filter((u) => u.soon || !u.lessons.some((id) => C.lessons[id]));
  const lessonRow = (u, id) => {
    const Ls = C.lessons[id]; const LP = P.lessons[id]; const s = LP.stats;
    const info = LP.status === 'done' ? t('Mastered · best quiz {p}', { p: pct(s.best) }) : (s.runs ? t('Quiz {p} · needs 70%', { p: pct(s.best) }) : (LP.status === 'half' ? t('Reading · {a} of {b} min', { a: Math.round(s.readMs / 60000), b: Ls.min }) : t('{m} min read', { m: Ls.min })));
    const segs = PARTS.map((k) => { const x = LP.parts[k]; const f = k === 'learn' ? x.pct : (x.none ? 0 : x.of ? x.n / x.of : 0); return `<span class="seg-p${x.done && !x.none ? ' done' : ''}" title="${esc(t(PART_SHORT[k]) + ' ' + partCount(k, LP.parts))}"><i style="width:${Math.round(Math.min(1, f) * 100)}%"></i></span>`; }).join('');
    return `<a class="lrow ${LP.status}" href="#l-${id}">${ring(LP.status)}<span class="lr-t"><b>${u.id}.${Ls.n} ${esc(L(Ls.title))}</b><small>${esc(info)}</small></span><span class="lr-p" aria-hidden="true">${segs}</span><span class="lr-c">${icon('chevR')}</span></a>`;
  };
  const unitCard = (u) => {
    const U = P.units[u.id];
    const ids = u.lessons.filter((id) => C.lessons[id]);
    const best = unitSetBest(P.events, u.id);
    return `<section class="card unitc" id="unit-${u.id}">
      <header class="uc-h">${ring(U.status)}<div class="uc-t"><h2>${t('Unit {u}', { u: u.id })} · ${esc(L(u.title))}</h2><p>${esc(L(u.sub))}${u.atq ? ` · ${t('All the Quant ch. {c}', { c: u.atq })}` : ''}</p></div>
        <div class="uc-n"><b>${U.done}/${U.ready}</b><small>${t('mastered')}</small><div class="bar" aria-hidden="true"><i style="width:${(U.done / Math.max(1, U.ready)) * 100}%"></i></div></div></header>
      <div class="lrows">${ids.map((id) => lessonRow(u, id)).join('')}</div>
      <div class="uc-f"><button type="button" class="btn sm" data-unitset="${u.id}">${icon('clock')}${t('Unit {u} timed set', { u: u.id })}</button><span class="note">${best ? t('Best so far: {a} of {b}', { a: best.ok, b: best.n }) : t('10 mixed questions from this unit in 20 minutes, checked at the end like the exam.')}</span></div>
    </section>`;
  };
  return {
    title: t('Course'), ctx: 'C',
    html: `<div class="${studyClass()} norail" id="study">
    <aside class="cnav" id="cnav" aria-label="${t('Course')}">${sidebarHtml(P, {})}</aside>
    <div class="cnav-scrim" aria-hidden="true"></div>
    <div class="smain"><div class="cmap">
      <div class="head"><div><h1>${t('Course map')}</h1><p>${t('{a} of {b} lessons mastered. A lesson counts as mastered after a quiz score of 70% or more, not when you open it.', { a: P.mastered, b: P.total })}</p></div>
      <a class="btn" href="#guide">${icon('map')}${t('How to study this course')}</a></div>
      <section class="card cm-hero">
        <div class="donut" role="img" aria-label="${esc(t('{p} of the ready lessons mastered', { p: pct(share) }))}"><svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="${R}" class="trk"/>${share > 0 ? `<circle cx="40" cy="40" r="${R}" class="val" stroke-dasharray="${(share * CIRC).toFixed(1)} ${CIRC.toFixed(1)}"/>` : ''}</svg><b>${pct(share)}</b></div>
        <div class="cm-c">
          ${ct ? `<span class="label">${ct.resume ? t('Continue where you stopped') : t('Next lesson')}</span><h2>${esc(cl.title)}</h2><p class="muted">${esc(cl.sub)}</p>
          <div class="btns"><button type="button" class="btn pri" data-continue>${icon('play')}${ct.resume ? t('Continue') : P.lessons[ct.lid].status === 'half' ? t('Continue lesson') : t('Start lesson')}</button></div>` : ''}
        </div>
        <dl class="cm-k">
          <div><dt>${t('Lessons mastered')}</dt><dd>${P.mastered} / ${P.total}</dd></div>
          <div><dt>${t('Course questions solved')}</dt><dd>${pracSolved} / ${pracAll}</dd></div>
          <div><dt>${t('Book questions logged')}</dt><dd>${bookDone} / ${bookAll}</dd></div>
        </dl>
      </section>
      <div class="units">${ready.map(unitCard).join('')}</div>
      <h2 class="soon-h">${t('Coming soon')}</h2>
      <p class="muted soon-p">${t('These units open after you finish Units 0 to 4.')}</p>
      <div class="soon-grid">${soon.map((u) => `<div class="card soonc" aria-disabled="true"><span class="badge">${t('Coming soon')}</span><h3>${t('Unit {u}', { u: u.id })} · ${esc(L(u.title))}</h3><p>${esc(L(u.sub))}</p>${(u.planned || []).length ? `<small>${t('{n} lessons planned', { n: u.planned.length })}${u.atq ? ` · ${t('ATQ ch. {c}', { c: u.atq })}` : ''}</small>` : ''}</div>`).join('')}</div>
    </div></div>
  </div>`,
    mount(root) {
      const clean = mountSidebar(root, { getP: () => courseProgress() });
      const onClick = (e) => {
        if (e.target.closest('#cnav')) return;
        if (e.target.closest('[data-continue]')) { continueGo(courseProgress()); return; }
        const us = e.target.closest('[data-unitset]'); if (us) startUnitSet(us.dataset.unitset);
      };
      root.querySelector('#main').addEventListener('click', onClick);
      return () => { clean(); };
    },
  };
}
