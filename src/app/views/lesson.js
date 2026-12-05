import { S, myState, patchState, addEvent, patchEvent } from '../store.js';
import { C, unitOf, nextLesson, prevLesson, lessonNum, sourceTitle, sourceShort, glyphHtml, videoUrl, videoSource, answerSnap, bookRefSnap, BOOKS } from '../course.js';
import { udemyFor, setUdemyLink, isAdmin } from '../udemy.js';
import { t, L } from '../i18n.js';
import { esc, icon, $, $$, pct, debounce, copyText, toast, shuffle, LETTERS } from '../util.js';
import { md, mdi, plain } from '../md.js';
import { app, go } from '../main.js';
import { onTick } from '../track.js';
import { startRun, getRun, runnerView, reflectFields, mountReflect } from './runner.js';
import { startFix } from './practice.js';
import { ideaOf, ideaStates, ideaLabel, poolOf } from '../repair.js';
import { claudeState, ask, errorText, langLine, toClaude, copyLabel, opensChat } from '../claude.js';
import { PARTS, courseProgress, qState, solved, bookGroups, readShare } from '../progress.js';
import { sidebarHtml, mountSidebar, refreshSidebar, studyClass, PART_LABEL, PART_SHORT, partCount, STEP_SHORT, STEP_TITLE, pageOf, stepsFor, stepperHtml } from './sidebar.js';

const DIFF = { e: 'Easy', m: 'Medium', h: 'Hard' };
const STATE_LABEL = { new: 'Not tried', ok: 'Right on the first try', fix: 'Fixed on a retry', no: 'Wrong: try again' };
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function blockHtml(b, i) {
  const id = `b${i}`;
  switch (b.k) {
    case 'h': return `<h2 id="${id}" data-b="${i}" data-h tabindex="-1">${esc(L(b.t))}</h2>`;
    case 'p': return `<div data-b="${i}" id="${id}">${md(L(b.t))}</div>`;
    case 'f': return `<div class="formula" data-b="${i}" id="${id}">${b.label ? `<span class="label">${esc(L(b.label))}</span>` : ''}${md(L(b.t).split(/\\q?quad/).map((x) => x.trim()).filter(Boolean).map((x) => '$$' + x + '$$').join('\n\n'))}</div>`;
    case 'why': return `<div class="blk why" data-b="${i}" id="${id}"><h3>${icon('bulb')}${t('Why it works')}</h3>${md(L(b.t))}</div>`;
    case 'trap': return `<div class="blk trap" data-b="${i}" id="${id}"><h3>${icon('alert')}${t('Trap')}</h3>${md(L(b.t))}</div>`;
    case 'tip': return `<div class="blk tip" data-b="${i}" id="${id}"><h3>${icon('clock')}${b.title ? esc(L(b.title)) : t('Exam tip')}</h3>${md(L(b.t))}</div>`;
    case 'ex': {
      const steps = (b.steps || []).map((s) => `<div class="step" hidden><div>${md(L(s))}</div></div>`).join('');
      return `<div class="blk ex" data-b="${i}" id="${id}" data-ex>
        <h3>${icon('pen')}${t('Worked example')}${b.title ? ` · ${esc(L(b.title))}` : ''}</h3>
        <div class="q">${md(L(b.q))}</div>
        <div class="ctl"><button class="btn sm" data-step>${t('Show the first step')}</button><button class="btn sm ghost" data-all>${t('Show the full solution')}</button><span class="note" style="align-self:center">${t('Try it on paper first.')}</span></div>
        <div class="steps">${steps}</div>
        <div class="ans" hidden>${md(L(b.a))}</div>
      </div>`;
    }
    default: return '';
  }
}

const chats = {};
function lessonPrompt(Ls, history, qtext) {
  const body = Ls.blocks.map((b) => {
    if (b.k === 'ex') return `Example: ${plain(b.q.en)}\nSolution: ${(b.steps || []).map((s) => plain(s.en)).join(' ')} ${plain(b.a.en)}`;
    return plain(b.t?.en || '');
  }).join('\n').slice(0, 9000);
  const conv = history.slice(-6).map((m) => `${m.who === 'you' ? 'Student' : 'Tutor'}: ${m.text}`).join('\n');
  return `You are a friendly GMAT Quant tutor inside a course for beginners preparing for the GMAT Focus Edition (Problem Solving only, no calculator). ${langLine()}
The student is reading the lesson "${Ls.title.en}". Lesson text:
"""
${body}
"""
${conv ? `Conversation so far:\n${conv}\n` : ''}Student's question: ${qtext}

Answer in at most 180 words. Use small numbers in examples. If the question is outside this lesson, answer briefly and say which topic it belongs to.`;
}

/* ---------- guided steps: one step on screen at a time ---------- */
// The lesson is a path: watch and read (with a quick question after each section), check quiz, practice, book questions,
// cards, then free practice on other sites. 'watch' is still tracked as its own part, but it shares the first page with Learn.
// sections of the notes: each starts at a heading
function sectionsOf(blocks) {
  const out = [];
  blocks.forEach((b, i) => { if (b.k === 'h' || !out.length) out.push({ start: i, blocks: [] }); out[out.length - 1].blocks.push(b); });
  return out;
}
// one-tap question between sections; the answer counts as practice and wrong ones come back in Review
function qcHtml(qid, att) {
  const q = C.questions[qid]; if (!q) return '';
  const before = att ? (att.last ? t('You got this one right before.') : t('Wrong last time. Try it again.')) : t('Tap the answer you think is right.');
  return `<div class="qcheck" data-qc="${esc(qid)}">
    <div class="qc-h"><span class="qc-ic">${icon('target')}</span><b>${t('Quick check')}</b><span class="qc-sub">${before}</span><span class="chip course">${t('Course question')}</span></div>
    <div class="qtext">${md(L(q.q))}</div>
    <div class="choices">${(q.ch || []).map((c, i) => `<button type="button" class="ch" data-qcc="${i}"><span class="k">${LETTERS[i]}</span><span class="v">${mdi(L(c))}</span></button>`).join('')}</div>
    <div class="qc-ex" aria-live="polite"></div>
  </div>`;
}
// YouTube can play inside the page only where the page may show other sites (never inside Claude's viewer)
const canEmbed = () => globalThis.QD_MODE !== 'hub' && /^https?:$/.test(location.protocol);

const bankFilter = {};
const FILTERS = [['all', 'All'], ['e', 'Easy'], ['m', 'Medium'], ['h', 'Hard'], ['new', 'Not tried'], ['no', 'Wrong']];
function bankItems(lid, P) {
  return (C.lessons[lid].prac || []).map((qid, i) => ({ qid, i, d: C.questions[qid]?.d || 'm', s: qState(P.att.get(qid)) })).filter((x) => C.questions[x.qid]);
}
const passes = (f, x) => f === 'all' || (f === 'new' ? x.s === 'new' : f === 'no' ? x.s === 'no' : x.d === f);
function tile(x, attrs, num) {
  const lab = `${t('Question {n}', { n: num })}, ${t(DIFF[x.d] || 'Medium')}, ${t(STATE_LABEL[x.s])}`;
  return `<button type="button" class="tile ${x.s}" ${attrs} aria-label="${esc(lab)}" title="${esc(lab)}"><span class="num">${num}</span>${x.d ? `<span class="dl ${x.d}" aria-hidden="true"><i></i><i></i><i></i></span>` : ''}</button>`;
}
function bankHtml(lid, P) {
  const items = bankItems(lid, P);
  const f = bankFilter[lid] || 'all';
  const count = (k) => items.filter((x) => passes(k, x)).length;
  const sol = items.filter((x) => solved(x.s)).length, wrong = count('no'), fresh = count('new');
  const n = items.length || 1;
  const vis = items.filter((x) => passes(f, x));
  const fixSt = ideaStates(S.pid)[lid]?.phase === 'repair';
  const offN = poolOf(lid).off.length;
  return `<div class="bank-top">
      <div class="bank-sum"><b>${t('{a} of {b} solved', { a: sol, b: items.length })}</b><span>${t('{w} to retry · {n} not tried', { w: wrong, n: fresh })}</span></div>
      <div class="stack-bar" aria-hidden="true"><i class="g" style="width:${(sol / n) * 100}%"></i><i class="r" style="width:${(wrong / n) * 100}%"></i></div>
    </div>
    <div class="filters" role="group" aria-label="${t('Filter questions')}">${FILTERS.map(([k, lab]) => `<button type="button" data-filter="${k}" class="fchip${f === k ? ' on' : ''}" aria-pressed="${f === k}">${t(lab)} <span>${count(k)}</span></button>`).join('')}</div>
    ${vis.length ? `<div class="qgrid">${vis.map((x) => tile(x, `data-pq="${x.i}"`, x.i + 1)).join('')}</div>` : `<p class="note bank-empty">${f === 'no' ? t('No wrong answers to retry here.') : f === 'new' ? t('You have tried every question in this list.') : t('No questions at this level in this lesson.')}</p>`}
    <div class="legend">
      <span><i class="sw new"></i>${t('Not tried')}</span><span><i class="sw ok"></i>${t('Right on the first try')}</span><span><i class="sw fix"></i>${t('Fixed on a retry')}</span><span><i class="sw no"></i>${t('Wrong: try again')}</span>
      <span class="dleg"><span class="dl e"><i></i><i></i><i></i></span>${t('Easy')}</span><span class="dleg"><span class="dl m"><i></i><i></i><i></i></span>${t('Medium')}</span><span class="dleg"><span class="dl h"><i></i><i></i><i></i></span>${t('Hard')}</span>
    </div>
    <div class="btns">
      <button type="button" class="btn pri" data-act="prac-next" ${fresh ? '' : 'disabled'}>${icon('play')}${t('Next 5 not tried')}</button>
      ${fixSt ? `<button type="button" class="btn" data-act="prac-fix">${icon('repeat')}${t('Fix my mistakes: new questions')}</button>` : ''}
      <a class="btn ghost" href="#bank-${lid}">${icon('layers')}${BOOKS ? `${t('All questions, official first')}${offN ? ` (${offN} ${t('official')})` : ''}` : t('All questions')}</a>
      <button type="button" class="btn" data-act="prac-timed">${icon('clock')}${t('Timed: 10 questions, 20 min')}</button>
      ${(C.lessons[lid].ext || []).length ? `<button type="button" class="btn ghost" data-goto="more">${icon('ext')}${t('More practice on other sites')}</button>` : ''}
    </div>`;
}

function bookHtml(lid, P) {
  const groups = bookGroups(lid);
  if (!groups.length) return `<div class="card pad soft"><p>${t('This lesson has no book questions. Real questions from your books start in the next lessons.')}</p></div>`;
  return groups.map((g, gi) => {
    const sts = g.items.map((it) => qState(P.att.get(it.qid)));
    const sol = sts.filter(solved).length;
    const where = g.keyed ? L(C.sources[g.src]?.where) : `${t('Chapter {c} problem set', { c: g.ch })}${g.p ? ` · ${t('page {p}', { p: g.p })}` : ''}. ${L(C.sources[g.src]?.where)}`;
    return `<div class="bookg">
      <div class="bookg-h"><span class="bk-ic">${icon('book')}</span><div class="bk-t"><h3>${esc(sourceTitle(g.src))}</h3><p class="how">${esc(where)}</p></div><span class="bk-c">${sol}/${g.items.length}</span></div>
      <div class="qgrid">${g.items.map((it, i) => {
        const q = C.questions[it.qid];
        const x = { s: sts[i], d: q?.d || null };
        const attrs = it.keyed ? `data-bq="${esc(it.qid)}" data-g="${gi}"` : `data-bs="${esc(it.qid)}" data-src="${esc(g.src)}" data-ch="${esc(g.ch)}" data-n="${it.n}"`;
        const lab = `${sourceShort(g.src)} ${it.keyed ? 'PS' : t('ch. {c}', { c: g.ch })} #${it.n}${q?.page ? `, ${t('page {p}', { p: q.page })}` : ''}, ${t(STATE_LABEL[x.s])}`;
        return `<button type="button" class="tile ${x.s}${it.keyed ? '' : ' self'}" ${attrs} aria-label="${esc(lab)}" title="${esc(lab)}"><span class="num">${it.n}</span>${x.d ? `<span class="dl ${x.d}" aria-hidden="true"><i></i><i></i><i></i></span>` : ''}</button>`;
      }).join('')}</div>
      ${g.keyed ? '' : `<p class="note">${t('Self-marked: you check the answer in the book, so these count in your time and in the Book row of the dashboard, but not in accuracy.')}</p>`}
    </div>`;
  }).join('') + `<div class="btns" style="margin-top:6px">${groups.some((g) => g.keyed) ? `<button type="button" class="btn pri" data-act="book-next">${icon('play')}${t('Next 5 not tried')}</button>` : ''}<a class="btn ghost" href="#og">${t('Open the full log')}</a></div>`;
}

const cardOpen = {};
function cardsHtml(lid, P) {
  const cards = C.lessons[lid].cards || [];
  if (!cards.length) return '';
  const open = cardOpen[lid] ||= {};
  return `<div class="fcards">${cards.map((c, i) => {
    const a = P.att.get(`card:${lid}:${i}`);
    const o = open[i];
    return `<div class="fcard${o ? ' open' : ''}" data-card="${i}">
      <div class="fc-f">${md(L(c.f))}</div>
      ${o ? `<div class="fc-b">${md(L(c.b))}</div>` : ''}
      <div class="fc-a">${o === 'done' ? `<span class="chip good">${icon('check')}${t('Saved. It comes back in Review.')}</span>`
        : o ? `<button type="button" class="btn sm" data-cardok="0">${t('Not yet')}</button><button type="button" class="btn sm pri" data-cardok="1">${t('I knew it')}</button>`
        : `<button type="button" class="btn sm" data-flip>${t('Show the answer')}</button>${a ? `<span class="note">${a.last ? t('You knew it last time') : t('Not yet last time')}</span>` : ''}`}</div>
    </div>`;
  }).join('')}</div>`;
}

function checkHtml(lid, P) {
  const Ls = C.lessons[lid]; const x = P.lessons[lid].parts.check; const s = P.lessons[lid].stats;
  const r = getRun(); const live = r && !r.done && r.kind === 'quiz' && r.lid === lid;
  return `<div class="card checkcard">
    <div class="cc-main">
      <p>${t('{n} questions on this lesson. You need 70% or more to master it. Your first attempt is the one that counts for your accuracy.', { n: (Ls.quiz || []).length })}</p>
      ${s.runs ? `<p class="muted">${t('Best score so far: {b}. First attempt: {f}.', { b: pct(s.best), f: pct(s.firstScore) })}</p>` : ''}
      <div class="btns">${live ? `<a class="btn pri" href="#q-${lid}">${icon('play')}${t('Continue the quiz, question {a} of {b}', { a: r.idx + 1, b: r.items.length })}</a>` : `<button type="button" class="btn pri" data-act="quiz">${icon('play')}${s.runs ? t('Retake the quiz') : t('Start the quiz')}</button>`}</div>
    </div>
    <div class="cc-st ${x.done ? 'good' : s.runs ? 'warn' : ''}">${x.done ? `${icon('check')}<b>${t('Mastered')}</b><small>${t('best quiz {p}', { p: pct(s.best) })}</small>` : s.runs ? `${icon('repeat')}<b>${t('Not mastered yet')}</b><small>${t('needs 70%')}</small>` : `${icon('target')}<b>${t('Not taken yet')}</b><small>${t('needs 70%')}</small>`}</div>
  </div>`;
}

/* ---------- lesson page ---------- */
export function lesson(lid) {
  const Ls = C.lessons[lid];
  if (!Ls) { go('course'); return { html: '' }; }
  const u = unitOf(lid);
  let P = courseProgress();
  const LP = P.lessons[lid];
  const st = myState();
  const pos = st.lessonPos?.[lid] || {};
  const ready = u.lessons.filter((id) => C.lessons[id]);
  const prev = prevLesson(lid), next = nextLesson(lid);
  const chat = chats[lid] ||= [];
  const cs = claudeState();
  const quizN = (Ls.quiz || []).length, pracN = (Ls.prac || []).length;
  const bookN = LP.parts.book.of;
  const heads = Ls.blocks.map((b, i) => (b.k === 'h' ? { i, t: L(b.t) } : null)).filter(Boolean);
  const startPart = (app.jump && app.jump.lid === lid && app.jump.part) || pos.part || 'learn';
  const pg0 = pageOf(startPart);
  const steps = stepsFor(lid, LP);
  const partHead = (k, title) => `<div class="part-label">${t('Step {n} of {m}', { n: steps.indexOf(k) + 1, m: steps.length })}</div><h2 class="part-h" tabindex="-1">${title}</h2>`;
  // the notes, one section at a time
  const secs = sectionsOf(Ls.blocks); const nSec = secs.length;
  const qcAt = {}; (Ls.qc || []).forEach((x) => { qcAt[x.sec] = x.qid; });
  const secOfBlock = (bi) => { let k = 0; secs.forEach((x, i) => { if (x.start <= bi) k = i; }); return k; };
  let open = LP.parts.learn.done || LP.status === 'done' || (pos.r || 0) >= 0.85 ? nSec : Math.min(nSec, Math.max(1, pos.sec || 1, pos.b > 0 ? secOfBlock(pos.b) + 1 : 1));
  const secHtml = (x, i) => `<div class="lsec" data-sec="${i}"${i >= open ? ' hidden' : ''}>
      <div class="sec-k"><span>${t('Section {a} of {b}', { a: i + 1, b: nSec })}</span><i aria-hidden="true">${secs.map((_, j) => `<b class="${j <= i ? 'on' : ''}"></b>`).join('')}</i></div>
      ${x.blocks.map((b, j) => blockHtml(b, x.start + j)).join('')}
      ${qcAt[i] ? qcHtml(qcAt[i], P.att.get(qcAt[i])) : ''}
    </div>`;
  const moreHtml = () => {
    if (open >= nSec) return '';
    const h = secs[open].blocks[0];
    return `<div class="sec-go"><div class="sg-t"><small>${t('Next: section {a} of {b}', { a: open + 1, b: nSec })}</small><b>${h.k === 'h' ? esc(L(h.t)) : ''}</b></div><button type="button" class="btn pri lg" data-act="sec-next">${t('Continue')}${icon('chevR')}</button><button type="button" class="btn ghost sm" data-act="sec-all">${t('Show the whole lesson')}</button></div>`;
  };
  const stepNav = (k) => {
    const i = steps.indexOf(k); const pv = steps[i - 1], nx = steps[i + 1];
    const back = pv ? `<button type="button" class="btn ghost sn-back" data-goto="${pv}">${icon('chevL')}${t(STEP_SHORT[pv])}</button>` : '<span></span>';
    const big = (small, label) => `<span class="sn-t"><small>${small}</small><b>${label}</b></span>${icon('chevR')}`;
    const fwd = nx ? `<button type="button" class="btn pri sn-next" data-goto="${nx}">${big(t('Next step'), t(STEP_TITLE[nx]))}</button>`
      : next ? `<a class="btn pri sn-next" href="#l-${next}">${big(t('Next lesson'), `${esc(lessonNum(next))} ${esc(L(C.lessons[next].title))}`)}</a>`
        : `<a class="btn pri sn-next" href="#course">${big(t('Course map'), t('Units 5 to 8 are coming soon'))}</a>`;
    return `<div class="stepnav">${back}${fwd}</div>`;
  };
  const extCard = (x) => `<a class="extc${x.big ? ' big' : ''}" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer"><span class="ex-src">${esc(x.src)}</span><b>${esc(x.t)}</b><small>${esc(x.note)}</small><span class="ex-go">${t('Open')}${icon('ext')}</span></a>`;
  const chatHtml = () => (chat.length ? chat.map((m) => `<div class="msg ${m.who}"><div class="w">${m.who === 'you' ? t('You') : 'Claude'}</div>${m.who === 'you' ? esc(m.text) : md(m.text)}</div>`).join('') : `<p class="muted">${t('Stuck on an idea? Ask in your own words, in any of the three languages.')}</p>`);
  const askBox = `<div class="claude" id="askbox">
        <div class="hd">${icon('chat')}${t('Ask Claude')}<span class="whoami">${cs === 'ready' ? t('Knows this lesson') : opensChat() ? t('Your own Claude') : t('Copy mode')}</span></div>
        <div class="body" id="chatlog">${chatHtml()}</div>
        <form id="askform"><label class="hide" for="askq">${t('Your question')}</label><textarea class="input" id="askq" placeholder="${t('For example: why do we add 1 to each exponent?')}"></textarea>
          <div class="btns">${cs === 'ready' ? `<button class="btn sm pri">${t('Ask')}</button>` : ''}<button type="button" class="btn sm${cs === 'ready' ? '' : ' pri'}" data-act="copy-ask">${icon(opensChat() ? 'ext' : 'copy')}${copyLabel()}</button></div></form>
        <div class="foot">${cs === 'ready' ? t('Runs on your own Claude account') : opensChat() ? t('Opens your own Claude chat in a new tab, with this lesson and your question ready.') : t('Claude answers in the online hub. Here you can copy the prompt into a Claude chat.')}</div>
      </div>`;
  const readMin = (ms) => Math.round((ms || 0) / 60000);
  const vids = Ls.videos || [];
  let ytCur = null;
  const watchHtml = () => {
    const LPw = P.lessons[lid].parts.watch; const watched = LPw.n === 1; const ud = udemyFor(lid);
    if (!vids.length && !ud) return '';
    const v0 = vids[0];
    const ext = 'target="_blank" rel="noopener noreferrer"';
    const yts = vids.filter((v) => v.src === 'yt');
    if (canEmbed() && yts.length) {
      const cur = yts.find((v) => v.id === ytCur) || yts[0];
      const player = `<div class="vplayer"><iframe src="https://www.youtube-nocookie.com/embed/${esc(cur.id)}?rel=0" title="${esc(cur.t)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>`;
      const chips = [...yts.map((v) => `<button type="button" class="vchip${v === cur ? ' on' : ''}" data-yt="${esc(v.id)}" aria-pressed="${v === cur}">${icon('play')}<span>${esc(v.t)}</span><small>YouTube</small></button>`),
        ...vids.filter((v) => v.src !== 'yt').map((v) => `<a class="vchip" href="${esc(videoUrl(v))}" ${ext}>${icon('play')}<span>${esc(v.t)}</span><small>${esc(videoSource(v))}</small>${icon('ext')}</a>`)].join('');
      const udE = ud ? `<a class="vchip ud" href="${esc(ud)}" ${ext}>${icon('play')}<span>${t('Matching lecture')}</span><small>Udemy</small>${icon('ext')}</a>` : '';
      return `${player}${yts.length > 1 || udE || vids.length > yts.length ? `<div class="vmore"><span class="vm-l">${t('Videos')}</span>${chips}${udE}</div>` : ''}`;
    }
    const hero = v0 ? `<a class="vhero cover" href="${esc(videoUrl(v0))}" ${ext} aria-label="${esc(t('Watch on {s}', { s: videoSource(v0) }) + ': ' + v0.t)}">
        <span class="vtags"><span class="yt">${icon('play')}${esc(videoSource(v0))}</span><span>${t('Free')}</span></span>
        <span class="glyph" aria-hidden="true">${glyphHtml(lid, esc)}</span>
        <span class="vsub" aria-hidden="true">${esc(L(Ls.title))}</span>
        <span class="play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 4.5v15l13-7.5z"/></svg></span>
        <span class="vfoot"><span class="t">${esc(v0.t)}<small>${t('Picked for lesson {n} · opens in a new tab', { n: lessonNum(lid) })}</small></span><span class="open">${icon('ext')}${t('Open on {s}', { s: videoSource(v0) })}</span></span>
      </a>` : '';
    // other videos: one compact row under the player, so the explanation follows the video right away
    const alts = vids.slice(1).map((v) => `<a class="vchip" href="${esc(videoUrl(v))}" ${ext}>${icon('play')}<span>${esc(v.t)}</span><small>${esc(videoSource(v))}</small>${icon('ext')}</a>`).join('');
    const udHtml = ud ? `<a class="vchip ud" href="${esc(ud)}" ${ext}>${icon('play')}<span>${t('Matching lecture')}</span><small>Udemy</small>${icon('ext')}</a>`
      : (isAdmin() ? `<button type="button" class="vchip add" data-act="udemy-add">${icon('plus')}<span>${t('Add your Udemy lecture')}</span></button>` : '');
    return `${hero}${alts || udHtml ? `<div class="vmore"><span class="vm-l">${t('More videos')}</span>${alts}${udHtml}</div>` : ''}`;
  };
  const actsHtml = () => {
    const LPw = P.lessons[lid].parts.watch; const watched = LPw.n === 1;
    const w = vids.length ? `<button type="button" class="btn${watched ? ' done' : ''}" data-act="watched" aria-pressed="${watched}" title="${t('The video opens on its own site. Come back here for the notes and the questions.')}">${icon('check')}${watched ? t('Video watched') : t('Mark the video as watched')}</button>` : '';
    return `${w}<button type="button" class="btn" data-act="goto-ask">${icon('spark')}${t('Ask Claude')}</button>`;
  };
  const html = `<div class="${studyClass()}" id="study">
    <aside class="cnav" id="cnav" aria-label="${t('Course')}">${sidebarHtml(P, { lid, part: startPart })}</aside>
    <div class="cnav-scrim" aria-hidden="true"></div>
    <div class="smain">
      <div class="lbar">
        <button type="button" class="iconbtn" data-sb="open" aria-label="${t('Open the course menu')}" aria-controls="cnav" aria-expanded="false">${icon('list')}</button>
        <div class="tt"><b>${esc(lessonNum(lid))} ${esc(L(Ls.title))}</b><small id="lbar-sub"></small></div>
        ${next ? `<a class="iconbtn" href="#l-${next}" aria-label="${esc(t('Next lesson') + ': ' + L(C.lessons[next].title))}">${icon('chevR')}</a>` : `<a class="iconbtn" href="#course" aria-label="${t('Course map')}">${icon('layers')}</a>`}
        <span class="lbar-line" aria-hidden="true"><i></i></span>
      </div>
      <article class="lcol">
        <nav class="crumb" aria-label="${t('Breadcrumb')}"><a href="#course">${t('Course')}</a><span aria-hidden="true">/</span><span>${t('Unit {u}', { u: u.id })} · ${esc(L(u.title))}</span><span aria-hidden="true">/</span><span aria-current="page">${t('Lesson {n} of {m}', { n: Ls.n, m: ready.length })}</span></nav>
        <div class="lhead"><div class="lh-t"><h1><span class="ln">${esc(lessonNum(lid))}</span> ${esc(L(Ls.title))}</h1></div><div class="lacts" id="lacts">${actsHtml()}</div></div>
        <div class="meta">
          <span class="chip" id="readchip" title="${t('Counts only while the page is open and you are active')}">${icon('clock')}<span id="readlbl">${t('Reading: {a} of {b} min', { a: readMin(LP.parts.learn.readMs), b: Ls.min })}</span></span>
          ${BOOKS && Ls.atq ? `<span class="chip">${icon('book')}${t('All the Quant ch. {c}', { c: Ls.atq.ch })}</span>` : ''}
          <button type="button" class="chip link" data-goto="check">${t('{a} + {b} questions', { a: quizN, b: pracN })}</button>
          ${bookN ? `<button type="button" class="chip link" data-goto="book">${t('{n} book questions', { n: bookN })}</button>` : ''}
          ${LP.status === 'done' ? `<span class="chip good">${icon('check')}${t('Mastered')}</span>` : ''}
        </div>
        <nav class="stepper" id="stepper" aria-label="${t('Lesson steps')}">${stepperHtml(lid, LP, pg0)}</nav>
        <section class="lpart watch" id="part-watch" data-part="watch"${(vids.length || udemyFor(lid)) && pg0 === 'learn' ? '' : ' hidden'}><div id="watchp">${watchHtml()}</div></section>

        <section class="lpart" id="part-learn" data-part="learn"${pg0 === 'learn' ? '' : ' hidden'}>
          <p class="stand">${mdi(L(Ls.stand))}</p>
          <div class="read">${secs.map(secHtml).join('')}</div>
          <div id="secmore">${moreHtml()}</div>
          <div id="askslot">${askBox}</div>
          ${stepNav('learn')}
        </section>

        <section class="lpart" id="part-check" data-part="check"${pg0 === 'check' ? '' : ' hidden'}>
          ${partHead('check', t('Check yourself'))}
          <div id="checkp">${checkHtml(lid, P)}</div>
          ${stepNav('check')}
        </section>

        <section class="lpart" id="part-prac" data-part="prac"${pg0 === 'prac' ? '' : ' hidden'}>
          ${partHead('prac', t('Practice questions'))}
          <p class="part-lead">${t('{n} original questions on this lesson, from easy to hard. Each one shows its explanation right after you answer. Wrong answers come back in Review.', { n: pracN })}</p>
          <div id="bank" class="bank">${bankHtml(lid, P)}</div>
          ${stepNav('prac')}
        </section>

        ${steps.includes('book') ? `<section class="lpart" id="part-book" data-part="book"${pg0 === 'book' ? '' : ' hidden'}>
          ${partHead('book', t('Real questions from your books'))}
          <p class="part-lead">${t('The question text stays in the book. Solve on paper, then log your answer here.')}</p>
          <div id="bookp">${bookHtml(lid, P)}</div>
          ${stepNav('book')}
        </section>` : ''}

        ${steps.includes('review') ? `<section class="lpart" id="part-review" data-part="review"${pg0 === 'review' ? '' : ' hidden'}>
          ${partHead('review', t(BOOKS ? 'Cards and next reading' : 'Formula cards'))}
          ${(Ls.cards || []).length ? `<p class="part-lead">${t('Say each formula out loud before you flip the card. They come back in Review on a 1, 3, 7, 14, 30 day rhythm.')}</p><div id="cardsp">${cardsHtml(lid, P)}</div>` : ''}
          ${BOOKS && Ls.next ? `<div class="card pad readnext"><h3>${icon('book')}${t('Read next in the book')}</h3><div class="md">${md(L(Ls.next))}</div></div>` : ''}
          ${stepNav('review')}
        </section>` : ''}

        <section class="lpart" id="part-more" data-part="more"${pg0 === 'more' ? '' : ' hidden'}>
          ${partHead('more', t('Test yourself elsewhere'))}
          <p class="part-lead">${t('Finished here? Try the same topic on other free sites. They open in a new tab, so this lesson stays where you left it.')}</p>
          ${(Ls.ext || []).length ? `<h3 class="ext-h">${t('On this topic')}</h3><div class="extl">${Ls.ext.map(extCard).join('')}</div>` : ''}
          <h3 class="ext-h">${BOOKS ? t('Full exams and help with book questions') : t('Full exams and more practice')}</h3><div class="extl">${(C.extAll || []).map(extCard).join('')}</div>
          ${stepNav('more')}
        </section>
      </article>
    </div>
  </div>
  <div class="readline" aria-hidden="true"><i></i></div>
  <div id="sheet-slot"></div>`;

  let active = pg0;
  let evSig = '';
  const sig = () => { let n = 0; for (const d of Object.values(S.ev)) if (d && d.pid === S.pid) n += (d.e || []).length; return String(n); };
  const view = {
    title: L(Ls.title), ctx: `L:${lid}`, keepScroll: true, html,
    jump: null, onData: null,
    mount(root) {
      evSig = sig();
      const offset = () => { const sp = $('#stepper', root); const r = sp ? sp.getBoundingClientRect() : null; return (r ? r.bottom : 120) + 8; };
      const partEl = (k) => document.getElementById(`part-${k}`);
      // smooth for short hops, instant for long jumps (a long smooth scroll feels slow and can be cut short)
      const scrollToEl = (el, smooth) => { if (!el) return; const far = Math.abs(el.getBoundingClientRect().top) > window.innerHeight * 2.5; el.scrollIntoView({ behavior: smooth && !far && !reduced() ? 'smooth' : 'auto', block: 'start' }); };
      // one step on screen: show its section, hide the rest, and bring the step's top under the step bar
      const hasWatch = !!(vids.length || udemyFor(lid));
      const showPage = (pg) => {
        $$('.lpart', root).forEach((el) => { const k = el.dataset.part; el.hidden = !(k === pg || (pg === 'learn' && k === 'watch' && hasWatch)); });
      };
      const toTop = () => {
        const m = $('.meta', root), sp = $('#stepper', root); if (!m || !sp) return;
        const y = m.getBoundingClientRect().bottom + window.scrollY - (parseFloat(getComputedStyle(sp).top) || 0);
        if (window.scrollY > y + 2) window.scrollTo({ top: Math.max(0, y), behavior: 'auto' });
      };
      const gotoPart = (k) => {
        const pg = pageOf(k);
        showPage(pg); toTop();
        const el = partEl(k === 'watch' && hasWatch ? 'watch' : pg); if (!el) return;
        const h = $('.part-h,[data-h]', el) || el; h.focus?.({ preventScroll: true });
        setActive(pg);
        setTimeout(onScroll, 60);
      };
      view.jump = (k) => gotoPart(k);
      const cleanSide = mountSidebar(root, { onGoto: (k) => gotoPart(k), getP: () => P });

      // restore the place: a jump from elsewhere, else the step or block you left
      const j = app.jump && app.jump.lid === lid ? app.jump.part : null; app.jump = null;
      requestAnimationFrame(() => {
        const bEl = pos.b > 0 ? document.getElementById(`b${pos.b}`) : null;
        if (!j && pg0 === 'learn' && bEl && !bEl.closest('[hidden]')) bEl.scrollIntoView({ block: 'start' });
        else window.scrollTo(0, 0);
        saveLast();
      });

      // ---- the notes: open the next section, or all of them
      const openTo = (n2, jump) => {
        const from = open; open = Math.max(open, Math.min(nSec, n2));
        $$('.lsec', root).forEach((el) => { el.hidden = +el.dataset.sec >= open; });
        $('#secmore', root).innerHTML = moreHtml();
        savePos();
        if (jump && open > from) { const el = $(`.lsec[data-sec="${from}"]`, root); scrollToEl(el, true); $('[data-h]', el)?.focus({ preventScroll: true }); }
        setTimeout(onScroll, 60);
      };

      // ---- scroll: active part, active heading, reading progress
      const lsub = $('#lbar-sub', root);
      const lines = [$('.readline i', root), $('.lbar-line i', root)];
      let maxR = pos.r || 0; let curB = pos.b || 0;
      let ms = LP.parts.learn.readMs || 0;
      const savePos = debounce(() => {
        const cur = myState().lessonPos || {}; const o = cur[lid] || {};
        const r2 = Math.round(maxR * 20) / 20;
        if (o.b === curB && (o.r || 0) >= r2 && (o.part || 'learn') === active && (o.sec || 0) >= open) return;
        patchState({ lessonPos: { ...cur, [lid]: { ...o, b: curB, r: Math.max(o.r || 0, r2), part: active, sec: Math.max(o.sec || 0, open), at: Date.now() } } }, 2000);
      }, 1500);
      const saveLast = debounce(() => {
        const last = myState().last || {};
        if (last.lid === lid && last.part === active && !last.q) return;
        patchState({ last: { ...last, lid, part: active, q: null, of: null } }, 4000);
      }, 1200);
      function setActive(k) {
        if (!k) return;
        const changed = k !== active; active = k;
        $$('#stepper .stp', root).forEach((b) => { const on = b.dataset.goto === k; b.classList.toggle('on', on); if (on) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
        $$('#cnav .steps [data-goto]', root).forEach((b) => b.classList.toggle('on', b.dataset.goto === k));
        $$('.toc .tp', root).forEach((b) => b.classList.toggle('on', b.dataset.goto === k));
        const on = $('#stepper .stp.on', root); const sp = $('#stepper', root);
        if (on && sp && sp.scrollWidth > sp.clientWidth) sp.scrollTo({ left: on.offsetLeft - 16, behavior: reduced() ? 'auto' : 'smooth' });
        if (changed) { savePos(); saveLast(); }
        drawSub();
      }
      const learnEl = partEl('learn');
      function drawSub() {
        if (!lsub) return;
        const i = steps.indexOf(active) + 1;
        lsub.textContent = `${t('Step {n} of {m}', { n: i, m: steps.length })} · ${t(STEP_SHORT[active] || 'Learn')}${active === 'learn' ? ' · ' + t('{p} read', { p: pct(readShare(maxR, ms, LP.parts.learn.expMs)) }) : ''}`;
      }
      let ticking = false;
      const onScroll = () => {
        if (ticking) return; ticking = true;
        requestAnimationFrame(() => {
          ticking = false;
          if (active !== 'learn' || !learnEl || learnEl.hidden) return;
          const off = offset();
          // first block at the top, and how far Learn has been read
          const bs = $$('[data-b]', learnEl).filter((el) => !el.closest('[hidden]'));
          let b = 0; for (const el of bs) { if (el.getBoundingClientRect().top <= off + 4) b = +el.dataset.b; else break; }
          const rd = $('.read', learnEl) || learnEl; const lr = rd.getBoundingClientRect();
          const seen = Math.max(0, Math.min(1, (window.innerHeight * 0.6 - lr.top) / Math.max(1, lr.height)));
          const frac = nSec ? seen * (open / nSec) : seen;
          lines.forEach((x) => { if (x) x.style.width = `${frac * 100}%`; });
          let dirty = false;
          if (frac > maxR + 0.02) { maxR = frac; dirty = true; }
          if (b !== curB) { curB = b; dirty = true; }
          if (dirty) { savePos(); drawSub(); }
        });
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
      setTimeout(onScroll, 120);

      // ---- Ask Claude lives in the rail on wide screens, at the end of the lesson otherwise
      const box = $('#askbox', root);
      // (the Ask box now sits right after the notes at every width)
      const mqRail = { addEventListener() {}, removeEventListener() {} }; const placeAsk = () => {};

      // ---- worked examples
      $$('[data-ex]', root).forEach((ex) => {
        const steps = $$('.step', ex); const ans = $('.ans', ex); const sb = $('[data-step]', ex);
        const showNext = () => { const h = steps.find((s) => s.hidden); if (h) h.hidden = false; if (!steps.some((s) => s.hidden)) { ans.hidden = false; sb.disabled = true; } sb.textContent = t('Show the next step'); };
        sb.addEventListener('click', showNext);
        $('[data-all]', ex).addEventListener('click', () => { steps.forEach((s) => { s.hidden = false; }); ans.hidden = false; sb.disabled = true; });
      });

      // ---- re-draw the parts after new answers (here, or synced from another device)
      const refresh = () => {
        P = courseProgress();
        const L2 = P.lessons[lid];
        const sp = $('#stepper', root); if (sp) sp.innerHTML = stepperHtml(lid, L2, active);
        const set = (id, h) => { const el = document.getElementById(id); if (el) el.innerHTML = h; };
        set('checkp', checkHtml(lid, P)); set('bank', bankHtml(lid, P)); set('bookp', bookHtml(lid, P)); set('watchp', watchHtml()); set('lacts', actsHtml());
        if ((Ls.cards || []).length) set('cardsp', cardsHtml(lid, P));
        refreshSidebar(root, P, { lid, part: active });
      };
      view.onData = (kind) => { if (kind === 'time') return; const s2 = sig(); if (s2 !== evSig) { evSig = s2; refresh(); } };

      // ---- runs from the lesson
      const sub = `${lessonNum(lid)} ${L(Ls.title)}`;
      const pracRun = (qids, extra = {}) => {
        if (!qids.length) return;
        startRun({ kind: 'prac', lid, part: 'prac', title: t('Practice'), sub, items: qids.map((qid) => ({ qid })), feedback: 'now', back: `#l-${lid}`, ...extra });
      };
      const keyedRun = (qids) => {
        if (!qids.length) { toast(t('You have logged every question in this list.')); return; }
        const src = C.questions[qids[0]]?.book;
        startRun({ kind: 'og', lid, part: 'book', title: sourceTitle(src), sub, items: qids.map((qid) => ({ qid })), back: `#l-${lid}` });
      };

      // ---- self-marked sheet
      const slot = $('#sheet-slot', root);
      let sheetOpener = null;
      const closeSheet = () => { if (!slot.innerHTML) return; slot.innerHTML = ''; document.body.classList.remove('sheet-open'); sheetOpener?.focus?.(); };
      const openSheet = (btn) => {
        sheetOpener = btn;
        const { bs: qid, src, ch, n } = btn.dataset;
        const a = P.att.get(qid);
        slot.innerHTML = `<div class="sheet-scrim" data-sheet="close"></div>
          <div class="sheet" role="dialog" aria-modal="true" aria-labelledby="sheet-t">
            <span class="label">${esc(sourceTitle(src))}</span>
            <h3 id="sheet-t">${t('Chapter {c}, problem {n}', { c: ch, n })}</h3>
            <p>${t('Solve it on paper, then check your answer in the book and mark it here.')}</p>
            ${a ? `<p class="note">${a.last ? t('Last time you marked it right.') : t('Last time you marked it wrong.')}</p>` : ''}
            <div class="sheet-btns"><button type="button" class="btn mark-ok" data-mark="1">${icon('check')}${t('Right')}</button><button type="button" class="btn mark-no" data-mark="0">${icon('x')}${t('Wrong')}</button></div>
            <button type="button" class="btn ghost sm" data-sheet="close">${t('Cancel')}</button>
          </div>`;
        document.body.classList.add('sheet-open');
        $('[data-mark="1"]', slot)?.focus();
        slot.dataset.qid = qid; slot.dataset.tag = (Ls.tags || [])[0] || '';
      };
      const onSheetKey = (e) => {
        if (!slot.innerHTML) return;
        if (e.key === 'Escape') { e.preventDefault(); closeSheet(); }
        if (e.key === 'Tab') { const f = $$('button', slot); const i = f.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } }
      };
      document.addEventListener('keydown', onSheetKey);

      // ---- clicks
      const onClick = (e) => {
        const g = e.target.closest('[data-goto]');
        if (g && !g.closest('#cnav')) { gotoPart(g.dataset.goto, true); return; }
        const gb = e.target.closest('[data-gob]');
        if (gb) { if (active !== 'learn') gotoPart('learn'); openTo(secOfBlock(+gb.dataset.gob) + 1, false); const h = document.getElementById(`b${gb.dataset.gob}`); scrollToEl(h, true); h?.focus({ preventScroll: true }); return; }
        const yb = e.target.closest('[data-yt]');
        if (yb) { ytCur = yb.dataset.yt; set2('watchp', watchHtml()); $(`[data-yt="${yb.dataset.yt}"]`, root)?.focus(); return; }
        const qb = e.target.closest('[data-qcc]');
        if (qb) {
          const box = qb.closest('[data-qc]'); if (!box || box.dataset.done) return;
          const qid = box.dataset.qc; const q = C.questions[qid]; if (!q) return;
          const c = +qb.dataset.qcc; const ok = c === q.a;
          box.dataset.done = '1'; box.classList.add(ok ? 'ok' : 'no');
          $$('[data-qcc]', box).forEach((bt) => {
            const i = +bt.dataset.qcc; bt.disabled = true;
            if (i === q.a) { bt.classList.add('good'); bt.insertAdjacentHTML('beforeend', `<span class="nt">${icon('check')}${t('Correct answer')}</span>`); }
            else if (i === c) { bt.classList.add('bad'); bt.insertAdjacentHTML('beforeend', `<span class="nt">${icon('x')}${t('Your answer')}</span>`); }
          });
          const ev = addEvent({ q: qid, c, ok: ok ? 1 : 0, s: 'prac', ...answerSnap(q) });
          const ex = $('.qc-ex', box);
          const solution = (res) => `<div class="expl"><h3>${ok ? t('Correct') : t('Not quite')}</h3>${res?.nt ? `<p class="mynext">${icon('flag')}<span><b>${t('Next time I will')}</b> ${esc(res.nt)}</span></p>` : ''}<div class="md">${md(L(q.ex))}</div>${ok ? '' : `<div class="plan fix">${icon('repeat')}<span>${BOOKS ? t('Fix <b>{idea}</b> now with 3 new questions on it, official ones from your book first. Get 2 of 3 right and it comes back after 1, 3 and 7 days.', { idea: esc(ideaLabel(ideaOf(qid))) }) : t('Fix <b>{idea}</b> now with 3 new questions on it. Get 2 of 3 right and it comes back after 1, 3 and 7 days.', { idea: esc(ideaLabel(ideaOf(qid))) })}</span></div><div class="btns"><button type="button" class="btn pri sm" data-qcfix="${esc(qid)}">${icon('repeat')}${t('Fix it now')}</button><span class="note">${t('Or later from Review.')}</span></div>`}</div>`;
          if (ok) ex.innerHTML = solution();
          else {
            // first say what went wrong and what to do next time, then the solution
            const res = { c, ok: false, eid: ev?.i };
            const idea = ideaOf(qid); const prev = idea ? ideaStates(S.pid)[idea]?.note || '' : '';
            ex.innerHTML = `<div class="expl reflect"><h3>${t('Not quite. The right answer is {a}.', { a: LETTERS[q.a] })}</h3><p class="muted">${t('Before you see the solution, look back at your work and find where it went off.')}</p>${reflectFields(res, prev, { input: `nt-${qid}` })}<div class="btns"><button type="button" class="btn pri sm" data-qcref disabled>${t('Show the solution')}</button></div></div>`;
            const rb = $('.reflect', ex); const go2 = $('[data-qcref]', ex);
            const refl = mountReflect(rb, res, (r2) => { go2.disabled = !r2; });
            const done = () => { if (!refl.ready()) return; res.nt = refl.value(); if (res.eid) patchEvent(res.eid, { et: res.et, nt: res.nt }); ex.innerHTML = solution(res); };
            go2.addEventListener('click', done);
            $('.ntin', rb)?.addEventListener('keydown', (ke) => { if (ke.key === 'Enter') { ke.preventDefault(); done(); } });
          }
          evSig = sig(); refresh();
          return;
        }
        const qf = e.target.closest('[data-qcfix]');
        if (qf) {
          const st = ideaStates(S.pid)[ideaOf(qf.dataset.qcfix)];
          if (st && st.phase === 'repair') startFix([st], { lid, part: 'learn', back: `#l-${lid}` }); else toast(t('This idea is already fixed for today.'));
          return;
        }
        if (e.target.closest('[data-sheet="close"]')) { closeSheet(); return; }
        const mk = e.target.closest('[data-mark]');
        if (mk) {
          addEvent({ q: slot.dataset.qid, s: 'book', ok: +mk.dataset.mark, ...bookRefSnap(slot.dataset.qid), ...(slot.dataset.tag ? { tp: slot.dataset.tag } : {}) });
          const qid = slot.dataset.qid; closeSheet(); evSig = sig(); refresh();
          toast(+mk.dataset.mark ? t('Marked right.') : t('Marked wrong. It stays red until you get it right.'));
          $(`[data-bs="${qid}"]`, root)?.focus();
          return;
        }
        const fl = e.target.closest('[data-filter]');
        if (fl) { bankFilter[lid] = fl.dataset.filter; $('#bank', root).innerHTML = bankHtml(lid, P); $(`[data-filter="${fl.dataset.filter}"]`, root)?.focus(); return; }
        const pq = e.target.closest('[data-pq]');
        if (pq) {
          const f = bankFilter[lid] || 'all';
          const vis = bankItems(lid, P).filter((x) => passes(f, x));
          const at = vis.findIndex((x) => x.i === +pq.dataset.pq);
          const set = vis.slice(at, at + 5);
          pracRun(set.map((x) => x.qid), { sub: `${sub} · ${set.length > 1 ? t('questions {a}–{b}', { a: set[0].i + 1, b: set[set.length - 1].i + 1 }) : t('question {n}', { n: set[0].i + 1 })}` });
          return;
        }
        const bq = e.target.closest('[data-bq]');
        if (bq) {
          const grp = bookGroups(lid)[+bq.dataset.g];
          const at = grp.items.findIndex((x) => x.qid === bq.dataset.bq);
          const rest = grp.items.slice(at + 1).filter((x) => !P.att.has(x.qid)).slice(0, 4);
          keyedRun([grp.items[at].qid, ...rest.map((x) => x.qid)]);
          return;
        }
        const bs = e.target.closest('[data-bs]');
        if (bs) { openSheet(bs); return; }
        const cd = e.target.closest('[data-card]');
        if (cd && e.target.closest('[data-flip]')) { (cardOpen[lid] ||= {})[cd.dataset.card] = true; $('#cardsp', root).innerHTML = cardsHtml(lid, P); $(`[data-card="${cd.dataset.card}"] [data-cardok="1"]`, root)?.focus(); return; }
        const ck = e.target.closest('[data-cardok]');
        if (ck && cd) { addEvent({ q: `card:${lid}:${cd.dataset.card}`, s: 'card', ok: +ck.dataset.cardok }); cardOpen[lid][cd.dataset.card] = 'done'; evSig = sig(); refresh(); return; }
        const a = e.target.closest('[data-act]');
        if (!a) return;
        const act = a.dataset.act;
        if (act === 'sec-next') { openTo(open + 1, true); return; }
        if (act === 'sec-all') { openTo(nSec, false); return; }
        if (act === 'quiz') startRun({ kind: 'quiz', lid, part: 'check', title: `${t('Quiz')}: ${L(Ls.title)}`, items: (Ls.quiz || []).map((qid) => ({ qid })), feedback: 'now' });
        else if (act === 'prac-next') { const fresh = bankItems(lid, P).filter((x) => x.s === 'new').slice(0, 5); pracRun(fresh.map((x) => x.qid), { sub: `${sub} · ${t('not tried yet')}` }); }
        else if (act === 'prac-fix') { const st = ideaStates(S.pid)[lid]; if (st) startFix([st], { lid, part: 'prac', back: `#l-${lid}` }); }
        else if (act === 'prac-timed') {
          const all = bankItems(lid, P);
          const fresh = shuffle(all.filter((x) => x.s === 'new')); const old = shuffle(all.filter((x) => x.s !== 'new'));
          const items = [...fresh, ...old].slice(0, 10).map((x) => ({ qid: x.qid }));
          startRun({ kind: 'timed', lid, part: 'prac', title: t('Timed practice'), sub: `${sub} · ${t('{n} questions in {m} min', { n: items.length, m: 20 })}`, items, feedback: 'end', limitMs: 20 * 60000, back: `#l-${lid}` });
        } else if (act === 'book-next') {
          const items = bookGroups(lid).filter((g) => g.keyed).flatMap((g) => g.items).filter((x) => !P.att.has(x.qid));
          const src = items[0]?.src; keyedRun(items.filter((x) => x.src === src).slice(0, 5).map((x) => x.qid));
        } else if (act === 'watched') {
          addEvent({ q: `video:${lid}`, s: 'video', ok: P.lessons[lid].parts.watch.n === 1 ? 0 : 1 }); evSig = sig(); refresh();
          $('#lacts [data-act="watched"]', root)?.focus();
        } else if (act === 'goto-ask') {
          const bx = $('#askbox', root); scrollToEl(bx, true); setTimeout(() => $('#askq')?.focus({ preventScroll: true }), 350);
        } else if (act === 'udemy-add') {
          a.outerHTML = `<form class="vchip add" id="udform"><label class="hide" for="udurl">${t('Udemy lecture link')}</label><input class="input" id="udurl" type="url" required placeholder="https://www.udemy.com/course/…/learn/lecture/…"><button class="btn sm pri">${t('Save')}</button></form>`;
          const f = $('#udform', root); $('#udurl', root)?.focus();
          f?.addEventListener('submit', (ev) => { ev.preventDefault(); const v = $('#udurl', root).value.trim(); if (!/^https:\/\/([a-z0-9-]+\.)*udemy\.com\//i.test(v)) { toast(t('Paste a link that starts with https://www.udemy.com/')); return; } setUdemyLink(lid, v); toast(t('Saved. Everyone in the group now sees this lecture.')); set2('watchp', watchHtml()); });
        } else if (act === 'copy-ask') { const q = $('#askq').value.trim() || '(type your question here)'; toClaude(lessonPrompt(Ls, chat, q)); }
      };
      const set2 = (id, h) => { const el = document.getElementById(id); if (el) el.innerHTML = h; };
      const host = $('#main', root) || root;
      host.addEventListener('click', onClick);

      const form = $('#askform');
      form?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const ta = $('#askq'); const q = ta.value.trim(); if (!q || claudeState() !== 'ready') return;
        chat.push({ who: 'you', text: q }); ta.value = '';
        const log = $('#chatlog');
        const draw = () => { log.innerHTML = chatHtml(); };
        draw();
        const live = document.createElement('div'); live.className = 'msg'; live.innerHTML = `<div class="w">Claude</div><span class="thinking">${t('Thinking…')}</span>`; log.appendChild(live);
        try {
          const ans = await ask(lessonPrompt(Ls, chat.slice(0, -1), q), { onText: ({ text }) => { live.innerHTML = `<div class="w">Claude</div>${esc(text)}`; } });
          chat.push({ who: 'claude', text: ans });
        } catch (err) { chat.push({ who: 'claude', text: errorText(err, t) }); }
        draw();
      });

      // ---- reading timer
      const lbl = $('#readlbl'), bar = $('#readbar');
      const off = onTick((ctx, dt) => { if (ctx !== `L:${lid}`) return; ms += dt; if (lbl) lbl.textContent = t('Reading: {a} of {b} min', { a: readMin(ms), b: Ls.min }); if (bar) bar.style.width = `${Math.min(100, (ms / (Ls.min * 60000)) * 100)}%`; });
      drawSub();
      return () => {
        window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll);
        mqRail.removeEventListener?.('change', placeAsk);
        document.removeEventListener('keydown', onSheetKey); document.body.classList.remove('sheet-open');
        host.removeEventListener('click', onClick);
        cleanSide(); off();
      };
    },
  };
  return view;
}

export function quiz(lid) {
  const r = getRun();
  if (!r || r.kind !== 'quiz' || r.lid !== lid) {
    const Ls = C.lessons[lid];
    if (!Ls) { go('course'); return { html: '' }; }
    return { html: `<div class="page narrow"><div class="card pad"><h2 style="margin-bottom:8px">${t('Quiz')}: ${esc(L(Ls.title))}</h2><p style="margin-bottom:14px">${t('{n} questions on this lesson. You need 70% or more to master it. Your first attempt is the one that counts for your accuracy.', { n: Ls.quiz.length })}</p><div class="btns"><button class="btn pri" id="startq">${t('Start the quiz')}</button><a class="btn" href="#l-${lid}" data-part="check">${t('Back to the lesson')}</a></div></div></div>`, mount() { $('#startq').addEventListener('click', () => startRun({ kind: 'quiz', lid, part: 'check', title: `${t('Quiz')}: ${L(Ls.title)}`, items: Ls.quiz.map((qid) => ({ qid })), feedback: 'now' })); } };
  }
  const v = runnerView(r, { inLesson: false });
  return { ...v, title: r.title };
}
