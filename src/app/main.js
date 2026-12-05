import { S, initLocal, initHub, onChange, patchState, myState, put, flushAll } from './store.js';
import { isWeb, initWeb, webSignOut } from './webhost.js';
import { C, loadContent, BOOKS } from './course.js';
import { t, getLang, setLang, L } from './i18n.js';
import { $, $$, esc, icon, ls, initials, toast } from './util.js';
import { hashPw } from './sha256.js';
import { startTracking, setContext } from './track.js';
import { initClaude } from './claude.js';
import { cardsDue } from './metrics.js';
import { repairQueue } from './repair.js';
import * as V from './views/index.js';
import { openPalette, closePalette, paletteOpen } from './views/palette.js';

export const app = { route: 'home', param: null, view: null, user: null, theme: 'system', jump: null };

/* ---------- theme ---------- */
export function applyTheme(th) {
  app.theme = th; ls.set('qd1:theme', th);
  const root = document.documentElement;
  if (th === 'light' || th === 'dark') root.setAttribute('data-theme', th); else root.removeAttribute('data-theme');
  const dark = th === 'dark' || (th === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
  let m = document.querySelector('meta[name="theme-color"]');
  if (!m) { m = document.createElement('meta'); m.name = 'theme-color'; document.head.appendChild(m); }
  m.content = dark ? '#1e2322' : '#ffffff';
}
export const personColor = (p) => `var(--s${(p && p.color) || 1})`;
export const avatar = (p, size) => `<span class="av" style="background:${personColor(p)}${size ? `;width:${size}px;height:${size}px` : ''}" aria-hidden="true">${esc(initials(p?.name))}</span>`;
export const people = () => Object.entries(S.profiles).filter(([, p]) => p && !p.removed).map(([id, p]) => ({ id, ...p })).sort((a, b) => (a.order ?? 99) - (b.order ?? 99) || a.name.localeCompare(b.name));
export const me = () => (S.pid ? { id: S.pid, ...S.profiles[S.pid] } : null);
export const isAdmin = () => me()?.role === 'admin';

/* ---------- routing ---------- */
const ROUTES = {
  home: V.home, guide: V.guide, course: V.course, l: V.lesson, q: V.quiz, practice: V.practice, run: V.run,
  og: V.og, review: V.review, bank: V.bank, dash: V.dash, me: V.meView, admin: V.admin, answers: V.answers,
};
function parseHash() {
  const h = (location.hash || '').slice(1);
  const m = h.match(/^([a-z]+)(?:-(.+))?$/);
  if (!m || !ROUTES[m[1]]) return { route: 'home', param: null };
  return { route: m[1], param: m[2] || null };
}
export function go(hash) { if (location.hash === '#' + hash) render(); else location.hash = hash; }

let unmount = null;
export function render() {
  const root = $('#app');
  if (!root) return;
  if (unmount) { try { unmount(); } catch (e) { console.error(e); } unmount = null; }
  if (!S.loaded) { root.innerHTML = shell(`<div class="page"><div class="empty"><b>${t('Loading your desk…')}</b>${t('Opening the course and your progress.')}</div></div>`, false); return; }
  if (!S.pid || !S.profiles[S.pid]) { setContext(null); root.innerHTML = shell(V.login(), false); app.view = null; V.mountLogin(root); return; }
  const { route, param } = parseHash();
  app.route = route; app.param = param;
  const view = ROUTES[route];
  let out;
  try { out = view(param) || {}; } catch (e) { console.error(e); out = { html: `<div class="page"><div class="notice">${icon('alert')}<div>${t('This page could not open.')} ${esc(e.message)}</div></div></div>` }; }
  document.body.dataset.view = route;
  root.innerHTML = shell(out.html || '', true);
  setContext(out.ctx ?? 'X');
  app.view = out;
  if (!out.keepScroll) window.scrollTo(0, 0);
  if (out.mount) { try { unmount = out.mount(root) || null; } catch (e) { console.error(e); } }
  // remember the page (lesson, part and question are added by the lesson and the runner); write only when it changed
  if (route !== 'run' && route !== 'q') { const last = myState().last || {}; if (last.route !== route || (last.param || null) !== (param || null)) patchState({ last: { ...last, route, param, at: Date.now() } }, 4000); }
  document.title = out.title ? `${out.title} · Quant Desk` : 'Quant Desk';
}

/* ---------- shell ---------- */
function syncLabel() {
  const st = S.status;
  if (S.mode === 'local') return { dot: 'off', text: t('Saved on this device') };
  if (st === 'saving') return { dot: 'warn', text: t('Saving…') };
  if (st === 'synced') return { dot: '', text: t('Synced') };
  if (st === 'readonly') return { dot: 'warn', text: t('View only') };
  if (st === 'loading') return { dot: 'warn', text: t('Connecting…') };
  return { dot: 'warn', text: t('Offline, will retry') };
}
function counts() {
  if (!S.pid) return { review: 0 };
  try { const q = repairQueue(S.pid); return { review: q.fix.length + q.due.length + cardsDue(S.pid).length }; } catch (e) { return { review: 0 }; }
}
function shell(inner, signedIn) {
  const lang = getLang();
  const th = app.theme;
  const nav = [
    ['home', 'home', t('Today')], ['course', 'layers', t('Course')], ['practice', 'target', t('Practice')],
    ['review', 'repeat', t('Review')], ['dash', 'users', t('Group')],
  ];
  const cur = app.route === 'l' || app.route === 'q' || app.route === 'guide' ? 'course' : (app.route === 'run' || app.route === 'og' || app.route === 'bank' ? 'practice' : app.route);
  const mac = /Mac|iPhone|iPad/.test(navigator.platform || '');
  const c = signedIn ? counts() : { review: 0 };
  const badge = (k) => (k === 'review' && c.review ? `<span class="count">${c.review}</span>` : '');
  const sl = syncLabel();
  const p = me();
  const top = `<header class="top">
    <a class="brand" href="#home"><span class="mark" aria-hidden="true">Q</span>Quant Desk</a>
    ${signedIn ? `<nav class="nav" aria-label="${t('Main')}">${nav.map(([k, ic, label]) => `<a href="#${k}" class="${cur === k ? 'on' : ''}">${label}${badge(k)}</a>`).join('')}</nav>` : ''}
    <div class="spacer"></div>
    ${signedIn ? `<button type="button" class="searchbtn" data-act="search" aria-label="${t('Search lessons and pages')}" aria-keyshortcuts="Control+K">${icon('search')}<span class="sl">${t('Search')}</span><span class="kbd">${mac ? '⌘' : 'Ctrl'} K</span></button>` : ''}
    <div class="tools">
      <div class="seg wide-only" role="group" aria-label="${t('Language')}">${['en', 'uz', 'ru'].map((l) => `<button data-lang="${l}" class="${lang === l ? 'on' : ''}" aria-pressed="${lang === l}">${l.toUpperCase()}</button>`).join('')}</div>
      <div class="seg icons wide-only" role="group" aria-label="${t('Theme')}">
        <button data-theme-btn="light" class="${th === 'light' ? 'on' : ''}" title="${t('Light')}" aria-label="${t('Light')}">${icon('sun')}</button>
        <button data-theme-btn="dark" class="${th === 'dark' ? 'on' : ''}" title="${t('Dark')}" aria-label="${t('Dark')}">${icon('moon')}</button>
        <button data-theme-btn="system" class="${th === 'system' ? 'on' : ''}" title="${t('Match system')}" aria-label="${t('Match system')}">${icon('monitor')}</button>
      </div>
      ${signedIn ? `<div class="sync" title="${esc(sl.text)}"><span class="dot ${sl.dot}"></span><span class="st">${esc(sl.text)}</span></div>
      <button class="avbtn" data-act="menu" aria-label="${t('Menu')}" aria-haspopup="true">${avatar(p)}</button>` : `<button class="btn ghost sm" data-act="menu" aria-label="${t('Menu')}">${icon('menu')}</button>`}
    </div>
  </header>`;
  const tabs = signedIn ? `<nav class="tabs" aria-label="${t('Main')}">${nav.map(([k, ic, label]) => `<a href="#${k}" class="${cur === k ? 'on' : ''}">${icon(ic)}${label}${badge(k)}</a>`).join('')}</nav>` : '';
  return `${top}<main id="main">${inner}</main>${tabs}<div id="menu-slot"></div><div id="pal-slot"></div>`;
}
function menuHtml() {
  const p = me();
  const lang = getLang(), th = app.theme;
  const sl = syncLabel();
  return `<div class="scrim" data-act="close-menu"></div><div class="menu" role="menu">
    ${p ? `<div class="who">${avatar(p)}<div><b>${esc(p.name)}</b><small>${p.role === 'admin' ? t('Admin') : t('Member')} · ${esc(sl.text)}</small></div></div>` : ''}
    <div class="row"><span class="label">${t('Language')}</span><div class="seg">${['en', 'uz', 'ru'].map((l) => `<button data-lang="${l}" class="${lang === l ? 'on' : ''}">${l.toUpperCase()}</button>`).join('')}</div></div>
    <div class="row"><span class="label">${t('Theme')}</span><div class="seg icons">
      <button data-theme-btn="light" class="${th === 'light' ? 'on' : ''}" aria-label="${t('Light')}">${icon('sun')}</button>
      <button data-theme-btn="dark" class="${th === 'dark' ? 'on' : ''}" aria-label="${t('Dark')}">${icon('moon')}</button>
      <button data-theme-btn="system" class="${th === 'system' ? 'on' : ''}" aria-label="${t('Match system')}">${icon('monitor')}</button></div></div>
    ${p ? `<a href="#guide">${icon('map')}${t('How to study this course')}</a>
    <a href="#me">${icon('chart')}${t('My analysis and sync')}</a>
    <a href="#answers">${icon('list')}${t('My answers')}</a>
    <a href="#me-data">${icon('download')}${t('Download my data')}</a>
    ${BOOKS ? `<a href="#og">${icon('book')}${t('Official Guide log')}</a>` : ''}
    ${p.role === 'admin' ? `<a href="#admin">${icon('shield')}${t('Admin panel')}</a>` : ''}
    <button class="mi" data-act="signout">${icon('logout')}${t('Sign out')}</button>` : ''}
  </div>`;
}
function onShellClick(e) {
  // links back into a lesson part: "Back to the lesson", Continue cards
  const pj = e.target.closest('a[data-part][href^="#l-"]');
  if (pj) {
    const lid = pj.getAttribute('href').slice(3);
    app.jump = { lid, part: pj.dataset.part };
    if (location.hash === '#l-' + lid && app.route === 'l' && app.view?.jump) { e.preventDefault(); app.view.jump(pj.dataset.part); app.jump = null; }
    return;
  }
  const el = e.target.closest('[data-lang],[data-theme-btn],[data-act]');
  if (!el) return;
  if (el.dataset.lang) { setLang(el.dataset.lang); closeMenu(); render(); return; }
  if (el.dataset.themeBtn) { applyTheme(el.dataset.themeBtn); closeMenu(); refreshShell(); return; }
  const act = el.dataset.act;
  if (act === 'menu') { const slot = $('#menu-slot'); if (slot.innerHTML) closeMenu(); else { slot.innerHTML = menuHtml(); slot.querySelector('a,button')?.focus(); } }
  else if (act === 'close-menu') closeMenu();
  else if (act === 'search') { closeMenu(); openPalette(el); }
  else if (act === 'signout') { closeMenu(); signOut(); }
  if (el.closest('.menu') && el.tagName === 'A') closeMenu();
}
function closeMenu() { const slot = $('#menu-slot'); if (slot) slot.innerHTML = ''; }
// Update only the bar (status, counts) without touching the view
export function refreshShell() {
  const root = $('#app'); if (!root) return;
  const top = root.querySelector('header.top'); const tabs = root.querySelector('nav.tabs');
  const tmp = document.createElement('div');
  tmp.innerHTML = shell('', !!(S.pid && S.profiles[S.pid]));
  const nt = tmp.querySelector('header.top'); const ntabs = tmp.querySelector('nav.tabs');
  if (top && nt) top.replaceWith(nt);
  if (tabs && ntabs) tabs.replaceWith(ntabs);
  const slot = $('#menu-slot'); if (slot && slot.innerHTML) slot.innerHTML = menuHtml();
}

/* ---------- auth ---------- */
export function signIn(pid, pw) {
  const p = S.profiles[pid];
  if (!p) return false;
  if (hashPw(pw, p.salt) !== p.hash) return false;
  finishSignIn(pid);
  return true;
}
export function finishSignIn(pid) {
  const p = S.profiles[pid] || {};
  S.pid = pid; ls.set('qd1:session', { pid, at: Date.now() });
  if (S.mode === 'hub' && S.uidClaude && !p.linked && !S.readOnly) put('profiles', pid, { ...p, linked: S.uidClaude }, 300);
  const last = S.state[pid]?.last;
  location.hash = last && last.route && !['admin', 'run', 'q'].includes(last.route) ? last.route + (last.param ? '-' + last.param : '') : (S.state[pid] ? 'home' : 'guide');
  render();
}
export function signOut() { if (S.web) { flushAll().finally(webSignOut); return; } flushAll(); S.pid = null; ls.del('qd1:session'); S.autoBlocked = true; location.hash = ''; render(); }

/* ---------- boot ---------- */
async function loadContentData() {
  if (globalThis.QD_CONTENT) return globalThis.QD_CONTENT;
  const r = await fetch(globalThis.QD_V ? `content.json?v=${globalThis.QD_V}` : 'content.json');
  if (!r.ok) throw new Error('content ' + r.status);
  return r.json();
}
async function boot() {
  applyTheme(ls.get('qd1:theme') || 'system');
  setLang(getLang());
  matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', () => { if (app.theme === 'system') applyTheme('system'); });
  render();
  try { loadContent(await loadContentData()); } catch (e) {
    $('#app').innerHTML = `<div class="page"><div class="notice">${icon('alert')}<div>${t('The course files could not load.')} ${esc(e.message)}</div></div></div>`; return;
  }
  const hub = globalThis.QD_MODE === 'hub';
  if (hub && globalThis.claude?.use) {
    initClaude();
    const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]);
    app.user = user;
    if (user) { try { S.uidClaude = await user.id(); } catch (e) { /* none */ } }
    if (db) await initHub(db);
    else { await initLocal(null); S.hubMissing = true; }
    if (user && S.mode === 'hub') { try { const can = await user.can('data.write'); if (can === false) { S.readOnly = true; S.status = 'readonly'; } } catch (e) { /* keep */ } }
  } else if (isWeb()) {
    await initWeb();
  } else {
    await initLocal(globalThis.QD_SEED || null);
  }
  const sess = S.web ? null : ls.get('qd1:session');
  if (sess && S.profiles[sess.pid]) S.pid = sess.pid;
  else if (S.uidClaude) { const hit = Object.entries(S.profiles).find(([, p]) => p && p.linked === S.uidClaude); if (hit) { S.pid = hit[0]; ls.set('qd1:session', { pid: hit[0], at: Date.now() }); } }
  startTracking();
  $('#app').addEventListener('click', onShellClick);
  document.addEventListener('keydown', (e) => {
    if (!S.pid || !S.profiles[S.pid]) return;
    const typing = e.target.closest?.('input,textarea,select,[contenteditable="true"]');
    if ((e.key === 'k' || e.key === 'K') && (e.ctrlKey || e.metaKey)) { e.preventDefault(); if (paletteOpen()) closePalette(); else { closeMenu(); openPalette(); } }
    else if (e.key === '/' && !typing && !paletteOpen()) { e.preventDefault(); closeMenu(); openPalette(); }
    else if (e.key === 'Escape' && $('#menu-slot')?.innerHTML) closeMenu();
  });
  render();
  window.addEventListener('hashchange', render);
  let lastCounts = '';
  onChange((kind) => {
    if (kind === 'status') { refreshShell(); return; }
    if (app.view?.onData) app.view.onData(kind);
    const c = JSON.stringify(counts());
    if (c !== lastCounts) { lastCounts = c; refreshShell(); }
    if (!S.pid && kind === 'data' && !$('#app .login .who-pick button') && !$('#app .login[data-static]')) render();
  });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
export { L, t };
