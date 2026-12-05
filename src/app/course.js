// Index over the course content, filled once at boot.
import { L } from './i18n.js';

export const C = { content: null, lessons: {}, questions: {}, units: [], order: [], og22: [], ogqr19: [], sources: {}, topics: {}, shapes: {}, extAll: [] };
export const KEYED = ['og22', 'ogqr19'];
// Everyone studies on the site itself (Izzat, 5 Dec 2026): questions that need a printed book (Official Guide numbers,
// All the Quant chapters) are hidden from lessons, practice, repair and review. The book data stays in the content, so
// setting this to true brings the book steps back.
export const BOOKS = false;

export function loadContent(content) {
  C.content = content;
  C.units = content.units;
  C.lessons = content.lessons;
  C.questions = content.questions;
  C.og22 = content.og22 || [];
  C.ogqr19 = content.ogqr19 || [];
  C.sources = content.sources || {};
  C.topics = content.topics;
  C.shapes = content.shapes;
  C.extAll = content.extAll || [];
  C.order = content.units.flatMap((u) => u.lessons.filter((id) => C.lessons[id]));
  // Official Guide questions become first-class questions for metrics (no text: it stays in the book).
  // Rows are [letter, difficulty, tag] for OG 2022 and [letter, difficulty, tag, page] for OG QR 2019.
  for (const src of KEYED) {
    (content[src] || []).forEach((row, n) => {
      if (!row) return;
      const [a, d, tag, page] = row;
      const code = content[`${src}id`]?.[n] || null; // the ID printed in the book, e.g. PS02991
      C.questions[`${src}-${n}`] = { id: `${src}-${n}`, book: src, n, a: 'ABCDE'.indexOf(a), d, tag, geo: tag === 'geo', ...(page ? { page } : {}), ...(code ? { code } : {}) };
    });
  }
}
export const lesson = (id) => C.lessons[id];
export const question = (id) => C.questions[id];
export const nextLesson = (id) => { const i = C.order.indexOf(id); return i >= 0 ? C.order[i + 1] : null; };
export const prevLesson = (id) => { const i = C.order.indexOf(id); return i > 0 ? C.order[i - 1] : null; };
export const unitOf = (lid) => C.units.find((u) => u.lessons.includes(lid));
export const readyLessons = () => C.order;
export const lessonTags = (lid) => C.lessons[lid]?.tags || [];
export const lessonNum = (lid) => { const Ls = C.lessons[lid]; const u = unitOf(lid); return Ls && u ? `${u.id}.${Ls.n}` : ''; };
export const sourceShort = (src) => C.sources[src]?.short || src;
export const sourceTitle = (src) => L(C.sources[src]?.title) || sourceShort(src);
// "OG 2022 #18", "OG QR 2019 #65", "ATQ ch. 22 #3"
export function bookLabel(qid, t) {
  const q = C.questions[qid];
  if (q?.book) return `${sourceShort(q.book)} #${q.n}`;
  const m = /^([a-z0-9]+)-(\d+)-(\d+)$/.exec(qid || '');
  if (m && C.sources[m[1]]) return `${sourceShort(m[1])} ${t ? t('ch. {c}', { c: m[2] }) : 'ch. ' + m[2]} #${m[3]}`;
  return qid;
}
export const selfMarkedId = (src, ch, n) => `${src}-${ch}-${n}`;
// What the student saw, saved with each answer so a disputed mark can be checked later (#answers):
// a: the right choice as keyed when they answered; qx: the question itself. Course and AI questions keep their text and
// choices; official questions keep only the book, edition, number, ID and page (their text stays in the book).
const enOf = (x) => String(x?.en ?? x ?? '');
const cut = (s, n) => (s.length > n ? s.slice(0, n - 1) + '…' : s);
export function answerSnap(q) {
  if (!q) return {};
  const v = globalThis.QD_BUILD ? { v: globalThis.QD_BUILD } : {};
  if (q.book) return { a: q.a, qx: { b: q.book, ed: enOf(C.sources[q.book]?.title), n: q.n, ...(q.code ? { id: q.code } : {}), ...(q.page ? { pg: q.page } : {}), ...v } };
  return { ...(typeof q.a === 'number' ? { a: q.a } : {}), qx: { t: cut(enOf(q.q), 700), ch: (q.ch || []).map((c) => cut(enOf(c), 160)), ...v } };
}
// a self-marked book problem (e.g. atq-5-3): the book, chapter and number
export function bookRefSnap(qid) {
  const m = /^([a-z0-9]+)-(\d+)-(\d+)$/.exec(qid || '');
  return m && C.sources[m[1]] ? { qx: { b: m[1], ed: enOf(C.sources[m[1]].title), ch: +m[2], n: +m[3] } } : {};
}
// OG 2022 question numbers picked by tag for a lesson that has no book list (fallback)
export function ogFor(lid) {
  const Ls = C.lessons[lid];
  if (!Ls || !Ls.og) return [];
  const { tags = [], diff } = Ls.og;
  const out = [];
  C.og22.forEach((row, n) => { if (row && tags.includes(row[2]) && (!diff || diff.includes(row[1]))) out.push(n); });
  return out;
}
// The lesson's book entries: its own list, else nothing (u0l1 and u0l4 have no book questions by design)
export function bookFor(lid) {
  const Ls = C.lessons[lid];
  if (!Ls) return [];
  if (Array.isArray(Ls.book)) return Ls.book;
  return [];
}

// Cover art for each lesson: a short formula drawn on graph paper (our own art, never a video thumbnail).
// [plain part, orange part, plain part]
export const GLYPH = {
  u0l1: ['', 'Q', '51'], u0l2: ['', '≈', '50'], u0l3: ['x = ', '2', ''], u0l4: ['2:', '08', ''],
  u1l1: ['−(', '−3', ')'], u1l2: ['', 'a', '/b'], u1l3: ['3', ':', '5'], u1l4: ['', '%', ''], u1l5: ['×', '1.2', ''], u1l6: ['0.', '25', ''],
  u2l1: ['2x', '+', '3'], u2l2: ['x', '+', 'y'], u2l3: ['', '|x|', ''], u2l4: ['2', 'ⁿ', ''], u2l5: ['', '√', 'x'], u2l6: ['x', '²', ''],
  u3l1: ['f', '(x)', ''], u3l2: ['a', 'ₙ', ''], u3l3: ['x ', '<', ' y'], u3l4: ['', 'max', ''],
  u4l1: ['x', '+', '3'], u4l2: ['d=', 'rt', ''], u4l3: ['', '1', '/a+1/b'], u4l4: ['x̄', 'w', ''], u4l5: ['', '100', ''],
};
export const glyphHtml = (lid, esc) => { const g = GLYPH[lid] || ['', lid.slice(1).replace('l', '.'), '']; return `${esc(g[0])}<em>${esc(g[1])}</em>${esc(g[2])}`; };
export const videoUrl = (v) => (v.src === 'yt' ? `https://www.youtube.com/watch?v=${encodeURIComponent(v.id)}` : v.url);
export const videoSource = (v) => (v.src === 'yt' ? 'YouTube' : v.src === 'ka' ? 'Khan Academy' : v.src === 'udemy' ? 'Udemy' : '');
