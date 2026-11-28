import { DICT } from './dict.js';
import { ls } from './util.js';

export const LANGS = ['en', 'uz', 'ru'];
let lang = ls.get('qd1:lang') || 'en';
if (!LANGS.includes(lang)) lang = 'en';
export const getLang = () => lang;
export function setLang(l) { if (LANGS.includes(l)) { lang = l; ls.set('qd1:lang', l); document.documentElement.lang = l === 'uz' ? 'uz-Latn' : l; } }
// English text is the key; DICT maps it to [uz, ru].
export function t(en, vars) {
  let s = en;
  if (lang !== 'en') { const row = DICT[en]; if (row) s = row[lang === 'uz' ? 0 : 1] || en; }
  if (vars) s = s.replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? ''));
  return s;
}
// localized content field {en, uz, ru} or plain string
export function L(obj) {
  if (obj == null) return '';
  if (typeof obj === 'string') return obj;
  return obj[lang] || obj.en || '';
}
export const plural = (n, one, many) => (n === 1 ? one : many);
// dates in the chosen language: "26 Nov", "26-noy", "26 нояб."
const LOCALE = { en: 'en-GB', uz: 'uz-Latn-UZ', ru: 'ru-RU' };
export function fmtDate(ts, opts = { day: 'numeric', month: 'short' }) {
  const d = ts instanceof Date ? ts : new Date(ts);
  try { return d.toLocaleDateString(LOCALE[lang], opts); } catch (e) { return d.toLocaleDateString('en-GB', opts); }
}
export const fmtDateTime = (ts) => fmtDate(ts, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
