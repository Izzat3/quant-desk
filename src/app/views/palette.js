// Quick search (Ctrl K, or /): jump to any lesson or page by typing a few letters, in any of the three languages.
import { C, lessonNum, unitOf, BOOKS } from '../course.js';
import { t, L } from '../i18n.js';
import { esc, icon, $ } from '../util.js';

let opener = null;
let items = [];
let shown = [];
let sel = 0;

const norm = (s) => String(s || '').toLowerCase().replace(/[‘’'ʻ`]/g, '').replace(/ё/g, 'е');
export const paletteOpen = () => !!$('#pal-slot')?.innerHTML;

function buildItems() {
  const pages = [
    ['#home', 'home', t('Today')], ['#course', 'layers', t('Course map')], ['#practice', 'target', t('Practice')],
    ['#review', 'repeat', t('Review')], ['#dash', 'users', t('Dashboard')], ['#guide', 'map', t('How to study this course')],
    ...(BOOKS ? [['#og', 'book', t('Official Guide log')]] : []), ['#me', 'chart', t('My analysis and sync')], ['#answers', 'list', t('My answers')],
  ].map(([href, ic, label]) => ({ href, ic, label, sub: t('Page'), hay: norm(label + ' ' + href.slice(1)) }));
  const lessons = C.order.map((id) => {
    const Ls = C.lessons[id]; const u = unitOf(id);
    const num = lessonNum(id);
    return { href: `#l-${id}`, num, label: L(Ls.title), sub: `${t('Unit {u}', { u: u.id })} · ${L(u.title)}`, hay: norm([num, Ls.title.en, Ls.title.uz, Ls.title.ru, L(u.title), (Ls.tags || []).map((g) => L(C.topics[g])).join(' ')].join(' ')) };
  });
  return [...lessons, ...pages];
}

function draw() {
  const list = $('#pal-list'); if (!list) return;
  const q = norm($('#palq')?.value.trim());
  const words = q.split(/\s+/).filter(Boolean);
  // best first: title starts with the words, then a word in the title starts with them, then anywhere
  const score = (it) => { const tl = norm(it.label); return tl.startsWith(q) || it.num === q ? 0 : words.every((w) => new RegExp('(^|[\\s(«“-])' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).test(tl)) ? 1 : 2; };
  shown = words.length ? items.filter((it) => words.every((w) => it.hay.includes(w))).map((it, i) => [score(it), i, it]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map((x) => x[2]) : items;
  if (sel >= shown.length) sel = Math.max(0, shown.length - 1);
  list.innerHTML = shown.length ? shown.map((it, i) => `<li role="option" id="po-${i}" aria-selected="${i === sel}" data-i="${i}" class="${i === sel ? 'on' : ''}">${it.num ? `<span class="pn">${esc(it.num)}</span>` : `<span class="pn ic">${icon(it.ic)}</span>`}<span class="pt">${esc(it.label)}<small>${esc(it.sub)}</small></span></li>`).join('')
    : `<li class="none">${t('Nothing matches. Try a lesson number like 4.2 or a word like “rate”.')}</li>`;
  $('#palq')?.setAttribute('aria-activedescendant', shown.length ? `po-${sel}` : '');
  list.querySelector('.on')?.scrollIntoView({ block: 'nearest' });
}

function choose(i) {
  const it = shown[i]; if (!it) return;
  closePalette(false);
  if (location.hash === it.href) window.dispatchEvent(new HashChangeEvent('hashchange')); else location.hash = it.href.slice(1);
}

export function openPalette(btn) {
  const slot = $('#pal-slot'); if (!slot) return;
  opener = btn || document.activeElement;
  items = buildItems(); sel = 0;
  slot.innerHTML = `<div class="pal-scrim" data-pal="close"></div>
    <div class="pal" role="dialog" aria-modal="true" aria-label="${t('Search lessons and pages')}">
      <div class="pal-in">${icon('search')}<input id="palq" type="text" autocomplete="off" spellcheck="false" role="combobox" aria-expanded="true" aria-controls="pal-list" aria-autocomplete="list" placeholder="${t('Search lessons and pages')}"><button type="button" class="kbd" data-pal="close" aria-label="${t('Close')}">Esc</button></div>
      <ul id="pal-list" role="listbox" aria-label="${t('Results')}"></ul>
      <div class="pal-foot"><span><span class="kbd">↑</span><span class="kbd">↓</span> ${t('to move')}</span><span><span class="kbd">Enter</span> ${t('to open')}</span><span><span class="kbd">Esc</span> ${t('to close')}</span></div>
    </div>`;
  const input = $('#palq');
  draw();
  input.focus();
  input.addEventListener('input', () => { sel = 0; draw(); });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(shown.length - 1, sel + 1); draw(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(0, sel - 1); draw(); }
    else if (e.key === 'Enter') { e.preventDefault(); choose(sel); }
    else if (e.key === 'Escape') { e.preventDefault(); closePalette(); }
    else if (e.key === 'Tab') e.preventDefault();
  });
  slot.addEventListener('click', onClick);
}
function onClick(e) {
  if (e.target.closest('[data-pal="close"]')) { closePalette(); return; }
  const li = e.target.closest('[data-i]'); if (li) choose(+li.dataset.i);
}
export function closePalette(refocus = true) {
  const slot = $('#pal-slot'); if (!slot || !slot.innerHTML) return;
  slot.removeEventListener('click', onClick);
  slot.innerHTML = '';
  if (refocus && opener && document.contains(opener)) opener.focus();
}
