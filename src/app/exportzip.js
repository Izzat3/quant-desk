// "Download everything" (v3): one .zip with each person's progress (importable), activity as CSV,
// Claude feedback, a summary to continue with any tutor or AI, and the whole course as Markdown.
import { S, exportFor } from './store.js';
import { C, lessonNum, unitOf, sourceShort, bookFor, videoUrl, videoSource } from './course.js';
import { t, getLang } from './i18n.js';
import { LETTERS, dayKey } from './util.js';
import { eventsOf, timeOf, ctxKind } from './metrics.js';
import { courseProgress, masteryLevel, LEVELS } from './progress.js';
import { activityDigest } from './feedback.js';

// ---- a small zip writer (deflate when the browser has CompressionStream, else stored)
const CRC = (() => { const tb = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; tb[n] = c >>> 0; } return tb; })();
const crc32 = (b) => { let c = 0xffffffff; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
async function deflate(bytes) {
  if (typeof CompressionStream === 'undefined') return null;
  try {
    const cs = new CompressionStream('deflate-raw');
    const out = new Response(new Blob([bytes]).stream().pipeThrough(cs)).arrayBuffer();
    return new Uint8Array(await out);
  } catch (e) { return null; }
}
export async function zip(files) {
  const enc = new TextEncoder();
  const parts = []; const central = []; let offset = 0;
  const d = new Date(); const dosTime = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1); const dosDate = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
  for (const f of files) {
    const name = enc.encode(f.name);
    const raw = typeof f.data === 'string' ? enc.encode(f.data) : f.data;
    const crc = crc32(raw);
    const def = raw.length > 200 ? await deflate(raw) : null;
    const use = def && def.length < raw.length ? def : raw; const method = use === raw ? 0 : 8;
    const lh = new DataView(new ArrayBuffer(30));
    lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint16(6, 0x0800, true); lh.setUint16(8, method, true);
    lh.setUint16(10, dosTime, true); lh.setUint16(12, dosDate, true); lh.setUint32(14, crc, true); lh.setUint32(18, use.length, true); lh.setUint32(22, raw.length, true);
    lh.setUint16(26, name.length, true); lh.setUint16(28, 0, true);
    parts.push(new Uint8Array(lh.buffer), name, use);
    const ch = new DataView(new ArrayBuffer(46));
    ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true); ch.setUint16(8, 0x0800, true); ch.setUint16(10, method, true);
    ch.setUint16(12, dosTime, true); ch.setUint16(14, dosDate, true); ch.setUint32(16, crc, true); ch.setUint32(20, use.length, true); ch.setUint32(24, raw.length, true);
    ch.setUint16(28, name.length, true); ch.setUint32(42, offset, true);
    central.push(new Uint8Array(ch.buffer), name);
    offset += 30 + name.length + use.length;
  }
  const cdSize = central.reduce((a, b) => a + b.length, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true); end.setUint32(12, cdSize, true); end.setUint32(16, offset, true);
  return new Blob([...parts, ...central, new Uint8Array(end.buffer)], { type: 'application/zip' });
}

// ---- the files
const csvCell = (v) => { const s = v == null ? '' : String(v); return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
const csv = (rows) => '﻿' + rows.map((r) => r.map(csvCell).join(',')).join('\r\n') + '\r\n';
const slug = (s) => String(s || '').normalize('NFKD').replace(/[^\w\s-]+/g, '').trim().replace(/\s+/g, '-').slice(0, 40) || 'x';
const iso = (ts) => new Date(ts).toISOString();
const T = (o, lg) => (o == null ? '' : typeof o === 'string' ? o : (o[lg] || o.en || ''));

function answersCsv(pid) {
  const rows = [['date_time', 'source', 'lesson', 'question_id', 'topic', 'difficulty', 'chosen', 'correct_answer', 'right', 'seconds', 'error_reason', 'next_time', 'run_id', 'unit_set', 'question', 'chosen_text', 'correct_text']];
  for (const e of eventsOf(pid)) {
    if (!e.q || e.s === 'card' || e.s === 'video') continue;
    const q = C.questions[e.q];
    const right = typeof e.a === 'number' ? e.a : (typeof q?.a === 'number' ? q.a : null);
    const x = e.qx || {};
    const ch = x.ch || (q && !q.book ? (q.ch || []).map((c) => T(c, 'en')) : []);
    // the question as saved with the answer (course text, or book + edition + number + ID), else from the current files
    const qtext = x.b ? [x.ed, x.ch != null ? `ch. ${x.ch}` : '', `#${x.n}`, x.id ? `ID ${x.id}` : '', x.pg ? `page ${x.pg}` : ''].filter(Boolean).join(' · ')
      : x.t || (q?.book ? [T(C.sources[q.book]?.title, 'en'), `#${q.n}`, q.code ? `ID ${q.code}` : '', q.page ? `page ${q.page}` : ''].filter(Boolean).join(' · ') : q ? T(q.q, 'en') : '');
    rows.push([iso(e.ts), e.s || '', q?.lesson ? lessonNum(q.lesson) : '', e.q, q?.tag || e.tp || '', q?.d || e.d || '',
      typeof e.c === 'number' ? LETTERS[e.c] : '', right != null ? LETTERS[right] : '', e.ok ? 1 : 0, e.ms ? Math.round(e.ms / 1000) : '', e.et || '', e.nt || '', e.run || '', e.ut ?? '',
      qtext, typeof e.c === 'number' ? ch[e.c] ?? '' : '', right != null ? ch[right] ?? '' : '']);
  }
  return csv(rows);
}
function timeCsv(pid) {
  const rows = [['day', 'context', 'kind', 'minutes']];
  const docs = Object.values(S.ev).filter((d) => d && d.pid === pid && d.t).sort((a, b) => (a.day < b.day ? -1 : 1));
  const agg = {};
  for (const d of docs) for (const [k, v] of Object.entries(d.t)) { const key = `${d.day}|${k}`; agg[key] = (agg[key] || 0) + v; }
  const name = (k) => (k.startsWith('L:') ? `lesson ${lessonNum(k.slice(2))}` : k.startsWith('Q:') ? `check quiz ${lessonNum(k.slice(2))}` : ({ H: 'today', C: 'course map', G: 'guide', P: 'practice', B: 'book log', R: 'review', D: 'group', M: 'my analysis', A: 'admin' }[k] || k));
  for (const [key, v] of Object.entries(agg)) { const [day, k] = key.split('|'); rows.push([`${day.slice(0, 4)}-${day.slice(4, 6)}-${day.slice(6, 8)}`, name(k), ctxKind(k) || 'other', (v / 60000).toFixed(1)]); }
  return csv(rows);
}
function lessonsCsv(pid) {
  const P = courseProgress(pid);
  const rows = [['lesson', 'title', 'level', 'video_watched', 'read_minutes', 'expected_minutes', 'notes_read_pct', 'quiz_first_pct', 'quiz_best_pct', 'quiz_runs', 'practice_solved', 'practice_total', 'practice_wrong_now', 'book_logged', 'book_total', 'cards_seen', 'cards_total']];
  for (const id of C.order) {
    const Ls = C.lessons[id]; const LP = P.lessons[id]; const p = LP.parts; const s = LP.stats;
    rows.push([lessonNum(id), Ls.title.en, LEVELS[masteryLevel(LP)], p.watch.none ? '' : p.watch.done ? 1 : 0, Math.round(s.readMs / 60000), Ls.min, Math.round(p.learn.pct * 100), s.firstScore == null ? '' : Math.round(s.firstScore * 100), s.best == null ? '' : Math.round(s.best * 100), s.runs, p.prac.n, p.prac.of, p.prac.wrong, p.book.tried, p.book.of, p.review.n, p.review.of]);
  }
  return csv(rows);
}
function feedbackMd(pid) {
  const docs = Object.values(S.coach).filter((c) => c && c.pid === pid).sort((a, b) => a.at - b.at);
  if (!docs.length) return `# Claude feedback for ${S.profiles[pid]?.name || pid}\n\nNo feedback yet.\n`;
  return `# Claude feedback for ${S.profiles[pid]?.name || pid}\n\n${docs.map((c) => `## ${c.title || (c.week ? `Weekly coach report ${c.week}` : 'Feedback')}\n\n*${iso(c.at).slice(0, 16).replace('T', ' ')}*\n\n${c.text}\n`).join('\n')}`;
}
function summaryMd(pid) {
  return `# Study record: ${S.profiles[pid]?.name || pid}\n\nExported from Quant Desk on ${new Date().toDateString()}.\n\nThis is the same summary Claude reads for feedback. Paste it into any AI chat or give it to a tutor to continue from where you stopped.\n\n\`\`\`\n${activityDigest(pid)}\n\`\`\`\n`;
}
function lessonMd(lid, lg) {
  const Ls = C.lessons[lid]; const u = unitOf(lid);
  const out = [`# ${lessonNum(lid)} ${T(Ls.title, lg)}`, '', `Unit ${u.id}: ${T(u.title, lg)} · about ${Ls.min} min`, '', T(Ls.stand, lg), ''];
  if ((Ls.videos || []).length) { out.push('## Videos', ''); for (const v of Ls.videos) out.push(`- [${v.t}](${videoUrl(v)}) (${videoSource(v)})`); out.push(''); }
  for (const b of Ls.blocks || []) {
    if (b.k === 'h') out.push(`## ${T(b.t, lg)}`, '');
    else if (b.k === 'p') out.push(T(b.t, lg), '');
    else if (b.k === 'f') out.push(b.label ? `**${T(b.label, lg)}**` : '', '', `$$${T(b.t, lg)}$$`, '');
    else if (b.k === 'why' || b.k === 'trap' || b.k === 'tip') out.push(`> **${{ why: 'Why it works', trap: 'Trap', tip: 'Tip' }[b.k]}.** ${T(b.t, lg).replace(/\n/g, '\n> ')}`, '');
    else if (b.k === 'ex') { out.push(`### Worked example: ${T(b.title, lg)}`, '', T(b.q, lg), ''); (b.steps || []).forEach((s, i) => out.push(`${i + 1}. ${T(s, lg)}`)); out.push('', `**Answer:** ${T(b.a, lg)}`, ''); }
  }
  const qs = (ids, h) => { if (!ids?.length) return; out.push(`## ${h}`, ''); ids.forEach((id, i) => { const q = C.questions[id]; if (!q) return; out.push(`**${i + 1}.** ${T(q.q, lg)}`, '', ...(q.ch || []).map((c, j) => `- (${LETTERS[j]}) ${T(c, lg)}`), ''); }); out.push(`### Answers`, ''); ids.forEach((id, i) => { const q = C.questions[id]; if (!q) return; out.push(`**${i + 1}. ${LETTERS[q.a]}.** ${T(q.ex, lg)}`, ''); }); };
  qs(Ls.quiz, 'Check quiz'); qs(Ls.prac, 'Practice questions');
  if ((Ls.cards || []).length) { out.push('## Formula cards', ''); for (const c of Ls.cards) out.push(`- **${T(c.f, lg)}** ${T(c.b, lg)}`); out.push(''); }
  const bk = bookFor(lid); if (bk.length) { out.push('## Book questions (solve in the book)', ''); for (const g of bk) out.push(`- ${sourceShort(g.src)}${g.ch ? ` ch. ${g.ch}` : ''}: ${g.n.join(', ')}`); out.push(''); }
  if (Ls.next) out.push('## Read next', '', T(Ls.next, lg), '');
  return out.join('\n');
}
function courseFiles() {
  const files = [];
  files.push({ name: 'course/content.json', data: JSON.stringify(C.content) });
  const vrows = [['lesson', 'title', 'video', 'source', 'url']];
  const brows = [['lesson', 'book', 'chapter', 'question_numbers']];
  for (const id of C.order) {
    const Ls = C.lessons[id];
    for (const v of Ls.videos || []) vrows.push([lessonNum(id), Ls.title.en, v.t, videoSource(v), videoUrl(v)]);
    for (const g of bookFor(id)) brows.push([lessonNum(id), sourceShort(g.src), g.ch || '', g.n.join(' ')]);
    for (const lg of ['en', 'uz', 'ru']) files.push({ name: `course/lessons-${lg}/${lessonNum(id)}-${slug(Ls.title.en)}.md`, data: lessonMd(id, lg) });
  }
  files.push({ name: 'course/videos.csv', data: csv(vrows) }, { name: 'course/book-questions.csv', data: csv(brows) });
  return files;
}
const README = (who) => `QUANT DESK EXPORT
Made ${new Date().toString()}
People in this file: ${who}

WHAT IS INSIDE
people/<name>/progress.json     Your full progress. Import it in Quant Desk (My analysis, "Import a progress file") to continue in another copy.
people/<name>/answers.csv       Every answer: date, lesson, question id and the question itself, topic, difficulty, your choice, the correct answer, time, error reason.
people/<name>/study-time.csv    Minutes per day and per page (lessons, quizzes, practice, review).
people/<name>/lessons.csv       Each lesson: level, video, reading time, quiz scores, practice, book questions, cards.
people/<name>/claude-feedback.md  Every Claude coach report and feedback.
people/<name>/summary.md        Your whole record in one text. Paste it into any AI chat or give it to a tutor to continue.
course/lessons-en|uz|ru/        All 25 lessons as Markdown: notes, worked examples, quiz and practice questions with answers, cards, book question numbers.
course/videos.csv               The free video for each lesson with its link.
course/book-questions.csv       Official Guide and All the Quant question numbers per lesson (the question text stays in your books).
course/content.json             The complete course data the app runs on.

Open .csv files in Excel, Google Sheets or Numbers. Open .md files in any text editor.
`;
export async function buildExport(pids) {
  const files = [];
  const names = [];
  for (const pid of pids) {
    const nm = slug(S.profiles[pid]?.name || pid); names.push(S.profiles[pid]?.name || pid);
    files.push(
      { name: `people/${nm}/progress.json`, data: JSON.stringify(exportFor(pid)) },
      { name: `people/${nm}/answers.csv`, data: answersCsv(pid) },
      { name: `people/${nm}/study-time.csv`, data: timeCsv(pid) },
      { name: `people/${nm}/lessons.csv`, data: lessonsCsv(pid) },
      { name: `people/${nm}/claude-feedback.md`, data: feedbackMd(pid) },
      { name: `people/${nm}/summary.md`, data: summaryMd(pid) },
    );
  }
  files.unshift({ name: 'README.txt', data: README(names.join(', ')) });
  files.push(...courseFiles());
  return zip(files);
}
// Save it: the hub asks the claude.ai downloads capability, the offline copy uses a normal download.
export async function saveExport(pids, label) {
  const blob = await buildExport(pids);
  const filename = `quant-desk-${slug(label)}-${dayKey()}.zip`;
  if (S.mode === 'hub' && !S.web) {
    const dl = globalThis.claude?.use ? await claude.use('downloads') : null;
    if (!dl) return { ok: false, msg: t('Saving files is not available here. Open the offline copy to download everything.') };
    try { await dl.save({ filename, data: blob }); return { ok: true, msg: t('Saved {f}.', { f: filename }), size: blob.size }; } catch (e) { return { ok: false, msg: e?.code === 'declined' ? t('Saving was cancelled.') : t('Saving did not work here. Try again in a minute.') }; }
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = filename; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  return { ok: true, msg: t('Saved {f} to your downloads folder.', { f: filename }), size: blob.size };
}
