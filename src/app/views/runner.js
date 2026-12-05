import { S, addEvent, patchEvent, patchState, myState } from '../store.js';
import { C, bookLabel, sourceShort, sourceTitle, lessonNum, answerSnap, BOOKS } from '../course.js';
import { t, L } from '../i18n.js';
import { esc, icon, $, $$, ls, mmss, uid, LETTERS, pct, msShort, copyText, toast } from '../util.js';
import { md, mdi, plain, snip } from '../md.js';
import { go, render } from '../main.js';
import { TARGET_MS, RUSH_MS } from '../metrics.js';
import { claudeState, ask, errorText, langLine, toClaude, copyLabel, opensChat } from '../claude.js';
import { onTick } from '../track.js';
import { writeFeedback, runMilestone } from '../feedback.js';
import { ideaOf, ideaStates, ideaLabel, pickFor, ROUND, GAPS, ERR_TYPES, NEXT_LINES, fixItems, setUseBooks, booksAsked } from '../repair.js';

const KEY = () => `qd1:run:${S.pid}`;
export function getRun() { const r = ls.get(KEY()); return r && r.items ? r : null; }
export function saveRun(r) { ls.set(KEY(), r); }
export function clearRun() { ls.del(KEY()); }

export function startRun(opts) {
  const r = {
    id: uid(8), kind: opts.kind, title: opts.title, sub: opts.sub || '', lid: opts.lid || null,
    items: opts.items, feedback: opts.feedback || 'now', limitMs: opts.limitMs || null, back: opts.back || '#practice',
    idx: 0, res: {}, started: Date.now(), qStart: Date.now(), sel: null, done: false, tag: opts.tag || null, week: opts.week || null,
    part: opts.part || (opts.kind === 'quiz' ? 'check' : null), unit: opts.unit ?? null,
  };
  saveRun(r);
  go(opts.kind === 'quiz' ? `q-${opts.lid}` : 'run');
  return r;
}

const SRC = { quiz: 'quiz', prac: 'prac', set: 'set', rev: 'rev', fix: 'fix', ai: 'ai', og: 'og', timed: 'prac' };
// repair and review questions keep their own source whatever set they sit in
const srcOf = (r, it) => (it.ai ? 'ai' : it.fix ? 'fix' : it.rev ? 'rev' : SRC[r.kind] || 'prac');
const extra = (it) => !!(it.fix || it.rev);

function itemQ(it) {
  if (it.ai) return { ...it.ai, id: it.ai.id, d: it.ai.d || 'm', tag: it.ai.tag, isAI: true };
  return C.questions[it.qid];
}
function qTags(q) {
  const tags = [];
  if (q.book) tags.push(`<span class="chip off">${icon('book')}${t('Official')} · ${esc(sourceShort(q.book))} · PS #${q.n}</span>`);
  if (q.book && q.page) tags.push(`<span class="chip">${t('page {p}', { p: q.page })}</span>`);
  if (q.book && q.code) tags.push(`<span class="chip" title="${t('The ID printed above the question in the book')}">ID ${esc(q.code)}</span>`);
  if (q.isAI) tags.push(`<span class="chip ai">${icon('spark')}${t('AI practice, not official')}</span>`);
  else if (!q.book) tags.push(`<span class="chip course" title="${BOOKS ? t('Written for this course. Official questions from your books come first.') : t('Written for this course in GMAT style.')}">${t('Course question, not official')}</span>`);
  if (q.tag && C.topics[q.tag]) tags.push(`<span class="chip">${esc(L(C.topics[q.tag]))}</span>`);
  if (q.d) tags.push(`<span class="diff ${q.d}">${q.d === 'e' ? t('Easy') : q.d === 'm' ? t('Medium') : t('Hard')}</span>`);
  if (q.shape && C.shapes[q.shape]) tags.push(`<span class="chip">${esc(L(C.shapes[q.shape]))}</span>`);
  return tags.join('');
}
function choiceHtml(q, r, i, revealed) {
  const res = r.res[r.idx];
  const sel = res ? res.c : r.sel;
  let cls = '', note = '';
  if (revealed) {
    if (i === q.a) { cls = 'good'; note = `<span class="nt">${icon('check')}${t('Correct answer')}</span>`; }
    else if (i === sel) { cls = 'bad'; note = `<span class="nt">${icon('x')}${t('Your answer')}</span>`; }
  } else if (i === sel) cls = 'sel';
  const body = q.book ? '' : `<span class="v">${mdi(L(q.ch[i]))}</span>`;
  return `<button class="ch ${cls}" data-choice="${i}" ${revealed ? 'disabled' : ''} aria-pressed="${i === sel}"><span class="k">${LETTERS[i]}</span>${body}${note}</button>`;
}

export function explainPrompt(q, chosen) {
  const ch = (q.ch || []).map((c, i) => `${LETTERS[i]}. ${plain(L(c))}`).join('\n');
  return `You are a patient GMAT Quant tutor for a beginner. ${langLine()}
A student answered this GMAT Problem Solving question wrong.

Question: ${plain(q.q?.en || L(q.q))}
Choices:
${ch}
Correct answer: ${LETTERS[q.a]}
Student's answer: ${LETTERS[chosen]}
Official explanation: ${plain(q.ex?.en || L(q.ex))}

In at most 120 words: name the most likely misstep that leads to answer ${LETTERS[chosen]} (show the wrong calculation if you can reconstruct it), explain the right idea in one or two sentences, and end with one line that starts with "Next time:" giving a habit that prevents this mistake.`;
}

// Renders the runner; used by #run and #q-<lid>
export function runnerView(r, { inLesson = false } = {}) {
  if (!r) return { html: `<div class="page"><div class="empty"><b>${t('No practice set is open')}</b>${t('Choose a set on the Practice page.')}<div class="btns" style="justify-content:center;margin-top:14px"><a class="btn pri" href="#practice">${t('Go to Practice')}</a></div></div></div>` };
  if (r.done) return resultsView(r, inLesson);
  const it = r.items[r.idx];
  const q = itemQ(it);
  if (!q) { r.idx = Math.min(r.idx + 1, r.items.length - 1); return { html: `<div class="page"><div class="notice">${icon('alert')}${t('This question is missing from the course files.')}</div></div>` }; }
  const res = r.res[r.idx];
  const revealed = !!res && r.feedback === 'now';
  // a wrong answer: first say what went wrong and what to do next time, then the solution
  const reflecting = revealed && !res.ok && !res.ref;
  const answered = Object.keys(r.res).length;
  const okN = Object.values(r.res).filter((x) => x.ok).length;
  const dots = r.items.map((x0, i) => { const x = r.res[i]; let c = ''; if (i === r.idx) c = 'c'; else if (x) c = r.feedback === 'now' ? (x.ok ? 'g' : 'b') : 'c'; return `<i class="${c}${extra(x0) ? ' x' : ''}"></i>`; }).join('');
  const timerSub = r.limitMs ? t('left for the set') : t('this question · target {t}', { t: mmss(TARGET_MS) });
  // the first official question on this device: make sure the student has this exact book, or the letters will not match
  const asking = !!q.book && !res && !booksAsked();
  const qtext = q.book
    ? `<div class="qtext book-q"><p>${bookWhere(q)}</p>${asking ? '' : `<p class="note">${editionNote(q)}</p>`}</div>`
    : `<div class="qtext">${md(L(q.q))}</div>`;
  const choices = asking ? bookAskHtml(q)
    : q.book
      ? `<div class="letters">${LETTERS.map((_, i) => choiceHtml({ ...q, ch: [] }, r, i, revealed)).join('')}</div>`
      : `<div class="choices">${(q.ch || []).map((_, i) => choiceHtml(q, r, i, revealed)).join('')}</div>`;
  let expl = '';
  if (reflecting) expl = reflectHtml(q, res);
  else if (revealed) {
    const wrong = !res.ok;
    expl = `<div class="expl">
      <h3>${res.ok ? t('Correct') : t('Not quite')}${res.ms ? ` · ${msShort(res.ms)}` : ''}${res.ok && res.ms < RUSH_MS ? ` · <span class="muted small">${t('fast')}</span>` : ''}</h3>
      ${wrong && res.nt ? `<p class="mynext">${icon('flag')}<span><b>${t('Next time I will')}</b> ${esc(res.nt)}</span></p>` : ''}
      ${q.book ? `<div class="md"><p>${t('The answer key says {a}. Read the explanation for question {n} in the book’s answer explanations section.', { a: LETTERS[q.a], n: q.n })}</p></div>` : `<div class="md">${md(L(q.ex))}</div>`}
      ${planHtml(r.plan?.[r.idx])}
      ${wrong && inLesson && !q.book ? explainBox(q, res.c, true) : ''}
    </div>`;
  }
  const canSubmit = r.sel != null && !res;
  const lastQ = r.idx === r.items.length - 1;
  const nx = r.items[r.idx + 1];
  const nextLabel = lastQ ? t('See results') : nx?.fix && !it.fix ? t('Start fixing') : t('Next question');
  const kbd = `<span class="kbd" style="color:inherit;background:transparent;border-color:currentColor">Enter</span>`;
  const actions = `<div class="ractions">
    <span class="note">${r.feedback === 'end' ? t('Exam mode: answers are checked at the end.') : ''}</span>
    <div class="btns">${asking ? '' : !res ? `<button class="btn pri" data-act="submit" ${canSubmit ? '' : 'disabled'}>${t('Submit')} ${kbd}</button>` : reflecting ? '' : `<button class="btn pri" data-act="next">${nextLabel} ${kbd}</button>`}</div>
  </div>`;
  const side = inLesson ? '' : `<div class="rside">
      ${revealed && !reflecting && !res.ok && !q.book ? explainBox(q, res.c, false) : ''}
      <div class="card stats"><div class="label" style="margin-bottom:6px">${t('This set so far')}</div>
        <div class="r"><span>${t('Answered')}</span><b>${answered} / ${r.items.length}</b></div>
        ${r.feedback === 'now' ? `<div class="r"><span>${t('Correct')}</span><b>${okN} / ${answered}</b></div>` : ''}
        <div class="r"><span>${t('Average time')}</span><b>${answered ? msShort(Object.values(r.res).reduce((s, x) => s + x.ms, 0) / answered) : '—'}</b></div>
        <div class="r"><span>${t('Rushed answers (under 30 s)')}</span><b>${Object.values(r.res).filter((x) => x.ms < RUSH_MS).length}</b></div>
      </div>
      <div class="note">${t('Keys')}: <span class="kbd">A</span>–<span class="kbd">E</span> ${t('choose')}, <span class="kbd">Enter</span> ${t('submit')}, <span class="kbd">N</span> ${t('next')}</div>
      <button class="btn ghost sm" data-act="quit" style="align-self:flex-start">${icon('x')}${t('Stop this set')}</button>
    </div>`;
  const backLink = r.lid && C.lessons[r.lid] ? `<a class="runback" href="#l-${r.lid}" data-part="${r.part || 'learn'}">${icon('chevL')}${esc(lessonNum(r.lid))} ${esc(L(C.lessons[r.lid].title))}</a>` : '';
  const html = `<div class="${inLesson ? '' : 'page runpage'}">
    ${backLink}
    <div class="runbar">
      <div class="setname">${esc(r.title)}<small>${t('Question {a} of {b}', { a: r.idx + 1, b: r.items.length })}${r.sub ? ' · ' + esc(r.sub) : ''}</small></div>
      <div class="prog" aria-label="${t('Progress')}">${dots}</div>
      <div class="timer"><span class="t" id="rtimer">${r.limitMs ? mmss(Math.max(0, r.limitMs - (Date.now() - r.started))) : mmss(res ? res.ms : Date.now() - r.qStart)}</span><small>${timerSub}</small></div>
    </div>
    <div class="${inLesson ? '' : 'rwrap'}">
      <div class="card q" id="qcard">
        ${bannerHtml(it)}
        <div class="qtags">${qTags(q)}</div>
        ${qtext}${choices}${expl}${actions}
      </div>
      ${side}
    </div>
  </div>`;
  return { html, ctx: r.kind === 'quiz' ? `Q:${r.lid}` : (r.kind === 'og' ? 'B' : 'P'), keepScroll: false, mount: (root) => mountRunner(root, r, inLesson) };
}

// where to find an official question, named by its exact edition
function bookWhere(q) {
  if (q.book === 'og22') return q.code
    ? t('Open the GMAT Official Guide 2022, Problem Solving question {n} (ID {id}), solve it on paper, then choose your letter here. The timer is running.', { n: q.n, id: esc(q.code) })
    : t('Open the GMAT Official Guide 2022, Problem Solving question {n}, solve it on paper, then choose your letter here. The timer is running.', { n: q.n });
  return t('Open {book}, Problem Solving question {n} on page {p}, solve it on paper, then choose your letter here. The timer is running.', { book: sourceTitle(q.book), n: q.n, p: q.page || '?' });
}
function editionNote(q) {
  return t('The answer key is for this exact book. Other editions and the online question bank number their questions differently.') + (q.code ? ' ' + t('In another edition, look for the ID {id}.', { id: esc(q.code) }) : '');
}
function bookAskHtml(q) {
  return `<div class="bookask" id="bookask">
    <h3>${t('Do you have this book?')}</h3>
    <p>${t('This question is in the <b>{book}</b>, and the site checks your letter against that book’s answer key. Other editions (2023–2024, 2024–2025 Focus) and the online question bank number their questions differently, so with them a right answer can show as wrong.', { book: esc(sourceTitle(q.book)) })}</p>
    <div class="btns"><button type="button" class="btn pri" data-act="books-yes">${t('Yes, I have this book')}</button><button type="button" class="btn" data-act="books-no">${t('No, give me course questions')}</button></div>
    <p class="note">${t('This choice covers both official books the site uses, the Official Guide 2022 and the Quantitative Review 2019. You can change it on the Practice page.')}</p>
  </div>`;
}
// no books: the official questions still ahead in this set become course questions on the same idea (or drop out)
function dropBookItems(r) {
  const used = new Set(r.items.map((x) => x.qid));
  const keep = r.items.slice(0, r.idx);
  for (const it of r.items.slice(r.idx)) {
    const q = C.questions[it.qid];
    if (!q?.book || it.ai) { keep.push(it); continue; }
    const idea = it.fix || it.rev || ideaOf(it.qid);
    const alt = idea ? pickFor(S.pid, idea, 1, { books: false, avoid: used, d: q.d || 'm' })[0] : null;
    if (alt) { used.add(alt.qid); keep.push({ ...it, qid: alt.qid, ...(it.fix || it.rev ? { k: alt.kind } : {}) }); }
  }
  r.items = keep;
}

// a strip on top of repair and review questions: which idea, and why this question
const KIND_NOTE = {
  off: 'A new official question on the same idea', course: 'A new question on the same idea',
  'near-off': 'Same topic from another lesson: no new ones left on this exact idea', 'near-course': 'Same topic from another lesson: no new ones left on this exact idea',
  again: 'You tried this one before: there are no new questions left on this idea',
};
function bannerHtml(it) {
  if (it.fix) return `<div class="rbanner fix">${icon('repeat')}<div><b>${t('Fixing')}: ${esc(ideaLabel(it.fix))}</b><small>${t(KIND_NOTE[it.k] || KIND_NOTE.course)} · ${t('get 2 of 3 right to fix it for today')}</small></div></div>`;
  if (it.rev) return `<div class="rbanner rev">${icon('clock')}<div><b>${t('Review')}: ${esc(ideaLabel(it.rev))}</b><small>${t(KIND_NOTE[it.k] || KIND_NOTE.course)} · ${t('day {d} check', { d: GAPS[it.stage ?? 0] })}</small></div></div>`;
  return '';
}

// the step between a wrong answer and its solution
export function reflectFields(res, prev, ids = {}) {
  const et = res.et || '';
  const val = res.nt ?? prev ?? '';
  return `<div class="label">${t('What went wrong?')}</div>
    <div class="etypes" role="group" aria-label="${t('What went wrong?')}">${ERR_TYPES.map(([k, lab, hint]) => `<button type="button" data-et="${k}" class="${et === k ? 'on' : ''}" aria-pressed="${et === k}"><b>${t(lab)}</b><small>${t(hint)}</small></button>`).join('')}</div>
    <label class="label" for="${ids.input || 'ntin'}">${t('Next time I will…')}</label>
    <input class="input ntin" id="${ids.input || 'ntin'}" maxlength="140" autocomplete="off" value="${esc(val)}" placeholder="${t('One line, for example: write the labels next to the ratio')}">
    <div class="ntlines">${linesHtml(et)}</div>`;
}
export const linesHtml = (et) => (NEXT_LINES[et] || []).map((x) => `<button type="button" class="fchip" data-line="${esc(x)}">${esc(t(x))}</button>`).join('');
function reflectHtml(q, res) {
  const idea = ideaOf(q.id);
  const prev = idea ? ideaStates(S.pid)[idea]?.note || '' : '';
  const ready = res.et && String(res.nt ?? prev).trim().length >= 3;
  return `<div class="expl reflect" id="reflect">
    <h3>${t('Not quite. The right answer is {a}.', { a: LETTERS[q.a] })}</h3>
    <p class="muted">${q.book ? t('Before you read the explanation in the book, look back at your work and find where it went off.') : t('Before you see the solution, look back at your work and find where it went off.')}</p>
    ${reflectFields(res, prev)}
    <div class="btns"><button type="button" class="btn pri" data-act="reflect" ${ready ? '' : 'disabled'}>${t('Show the solution')}</button>${prev && res.nt == null ? `<span class="note">${t('Your line from last time on this idea is filled in. Keep it or change it.')}</span>` : ''}</div>
  </div>`;
}
// what happens next for the idea of the question just answered
function planHtml(p) {
  if (!p) return '';
  const name = esc(ideaLabel(p.idea));
  const box = (ic, cls, txt) => `<div class="plan ${cls}">${icon(ic)}<span>${txt}</span></div>`;
  if (p.k === 'added') return box('repeat', 'fix', `${t('Next: {n} new questions on <b>{idea}</b>. Get 2 of 3 right to fix it for today.', { n: p.n, idea: name })}${p.near ? ' ' + t('Some come from the same topic in another lesson, because this idea has no new ones left.') : ''}`);
  if (p.k === 'more') return box('repeat', 'fix', t('Not fixed yet. Here are {n} more on <b>{idea}</b>.', { n: p.n, idea: name }));
  if (p.k === 'fixed') return box('check', 'ok', t('Fixed for today: <b>{idea}</b>. It comes back as one question tomorrow, then after 3 and 7 days.', { idea: name }));
  if (p.k === 'stage') return box('clock', 'ok', t('Right. <b>{idea}</b> comes back in {d} days.', { idea: name, d: p.days }));
  if (p.k === 'clear') return box('check', 'ok', t('<b>{idea}</b> is clear: right after 1, 3 and 7 days.', { idea: name }));
  if (p.k === 'none') return box('alert', 'warn', t('No more questions on <b>{idea}</b> right now. Reread the lesson part and come back.', { idea: name }));
  return '';
}
// after an answer: add new questions on the same idea right after this one, or say it is fixed
function planAfter(r, idx) {
  if (r.feedback !== 'now') return;
  const it = r.items[idx]; const res = r.res[idx];
  if (!it || it.ai || !res) return;
  const idea = ideaOf(it.qid); if (!idea) return;
  const st = ideaStates(S.pid)[idea];
  r.plan ||= {};
  if (st?.phase === 'repair') {
    if (res.ok && !it.fix) return; // a right answer outside a repair round changes nothing
    const pending = r.items.slice(idx + 1).filter((x) => x.fix === idea).length;
    const need = ROUND - st.res.length - pending;
    if (need <= 0) return;
    const q = itemQ(it);
    const add = pickFor(S.pid, idea, need, { d: q?.d || 'm', avoid: new Set(r.items.map((x) => x.qid)) }).map((x) => ({ qid: x.qid, fix: idea, k: x.kind }));
    if (!add.length) { r.plan[idx] = { k: 'none', idea }; return; }
    r.items.splice(idx + 1, 0, ...add);
    r.plan[idx] = { k: it.fix && st.rounds > 0 && !st.res.length ? 'more' : 'added', idea, n: add.length, near: add.some((x) => x.k !== 'off' && x.k !== 'course') };
  } else if (st?.phase === 'spaced' && it.fix && st.stage === 0 && Date.now() - st.base < 120000) r.plan[idx] = { k: 'fixed', idea };
  else if (it.rev && res.ok && st) r.plan[idx] = st.phase === 'clear' ? { k: 'clear', idea } : { k: 'stage', idea, days: GAPS[st.stage] };
}

function explainBox(q, chosen, inline) {
  const st = claudeState();
  const available = st === 'ready';
  return `<div class="claude" id="xbox" style="${inline ? 'margin-top:18px' : ''}">
    <div class="hd">${icon('chat')}${t('Explain my mistake')}<span class="whoami">${available ? t('Your own Claude') : t('Claude')}</span></div>
    <div class="body" id="xbody"><p class="muted">${available ? t('Claude compares your answer with the right one and names the exact misstep.') : (opensChat() ? t('Opens your own Claude in a new tab with this question and your answer ready.') : t('Claude is not connected in this copy. Copy the prompt and paste it into a Claude chat.'))}</p></div>
    <div class="foot btns">${available ? `<button class="btn sm pri" data-act="explain">${icon('spark')}${t('Explain my mistake')}</button>` : ''}<button class="btn sm${available ? '' : ' pri'}" data-act="copy-explain">${icon(opensChat() ? 'ext' : 'copy')}${copyLabel()}</button></div>
  </div>`;
}

// wires the reflection fields in `box` to the answer record `res`; onReady(bool) when the button may be used
export function mountReflect(box, res, onChange) {
  const inp = box.querySelector('.ntin');
  const ready = () => !!res.et && String(inp?.value || '').trim().length >= 3;
  const fire = () => onChange?.(ready());
  box.addEventListener('click', (e) => {
    const b = e.target.closest('[data-et]');
    if (b) {
      res.et = b.dataset.et;
      $$('[data-et]', box).forEach((x) => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
      const lines = box.querySelector('.ntlines'); if (lines) lines.innerHTML = linesHtml(res.et);
      fire(); return;
    }
    const l = e.target.closest('[data-line]');
    if (l && inp) { inp.value = t(l.dataset.line); res.nt = inp.value; inp.focus(); fire(); }
  });
  inp?.addEventListener('input', () => { res.nt = inp.value; fire(); });
  return { ready, value: () => String(inp?.value || '').trim() };
}

function mountRunner(root, r, inLesson) {
  const it = r.items[r.idx];
  const q = itemQ(it);
  const timerEl = $('#rtimer');
  let iv = setInterval(() => {
    if (!timerEl) return;
    const res = r.res[r.idx];
    if (r.limitMs) {
      const left = r.limitMs - (Date.now() - r.started);
      timerEl.textContent = mmss(Math.max(0, left));
      timerEl.classList.toggle('over', left < 5 * 60000);
      if (left <= 0 && !r.done) { finish(r); clearInterval(iv); render(); }
    } else if (!res) {
      const el = Date.now() - r.qStart;
      timerEl.textContent = mmss(el); timerEl.classList.toggle('over', el > TARGET_MS);
    }
  }, 500);
  const choose = (i) => {
    if (r.res[r.idx]) return;
    r.sel = i; saveRun(r);
    $$('.ch', root).forEach((b) => { const on = +b.dataset.choice === i; b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on); });
    const sb = root.querySelector('[data-act="submit"]'); if (sb) sb.disabled = false;
  };
  const submit = () => {
    if (r.sel == null || r.res[r.idx]) return;
    const ms = Math.min(Date.now() - r.qStart, 20 * 60000);
    const ok = r.sel === q.a;
    const ev = addEvent({ q: q.id, c: r.sel, ok: ok ? 1 : 0, ms, s: srcOf(r, it), run: r.id, ...answerSnap(q), ...(q.isAI || q.book ? { tp: q.tag, d: q.d } : {}), ...(r.week ? { wk: r.week } : {}), ...(r.unit != null ? { ut: r.unit } : {}) });
    r.res[r.idx] = { c: r.sel, ok, ms, eid: ev?.i, ...(ok ? { ref: true } : {}) };
    r.sel = null;
    if (ok) planAfter(r, r.idx);
    saveRun(r);
    if (r.feedback === 'end') next(); else render();
  };
  // the reflection step after a wrong answer
  const rbox = $('#reflect', root);
  let refl = null;
  if (rbox) {
    const res = r.res[r.idx];
    const btn = rbox.querySelector('[data-act="reflect"]');
    refl = mountReflect(rbox, res, (ok) => { if (btn) btn.disabled = !ok; saveRun(r); });
    if (!res.et) rbox.querySelector('[data-et]')?.focus({ preventScroll: true });
  }
  const reflectDone = () => {
    const res = r.res[r.idx]; if (!res || res.ref || !refl?.ready()) return;
    res.nt = refl.value(); res.ref = true;
    if (res.eid) patchEvent(res.eid, { et: res.et, nt: res.nt });
    planAfter(r, r.idx);
    saveRun(r); render();
  };
  const next = () => {
    if (r.idx >= r.items.length - 1) { finish(r); render(); return; }
    r.idx++; r.qStart = Date.now(); r.sel = null; saveRun(r); render();
  };
  const asking = !!$('#bookask', root);
  const booksAnswer = (has) => {
    const lost = Date.now() - r.qStart; r.qStart = Date.now(); if (r.limitMs) r.started += lost;
    setUseBooks(has);
    if (has) { saveRun(r); render(); return; }
    if (r.kind === 'og') { clearRun(); toast(t('Book questions are off. Practice uses course questions now.')); go((r.back || '#practice').replace(/^#/, '')); return; }
    dropBookItems(r);
    toast(t('Book questions are off. The rest of this set uses course questions.'));
    if (!r.items.length) { clearRun(); go((r.back || '#practice').replace(/^#/, '')); return; }
    if (r.idx >= r.items.length) finish(r);
    saveRun(r); render();
  };
  const onKey = (e) => {
    const res = r.res[r.idx];
    if (asking) return;
    if (e.target.closest('textarea,input')) { if (e.key === 'Enter' && e.target.id === 'ntin') { e.preventDefault(); reflectDone(); } return; }
    const k = e.key.toUpperCase();
    const li = LETTERS.indexOf(k); const ni = ['1', '2', '3', '4', '5'].indexOf(e.key);
    if (li >= 0 || ni >= 0) { if (!res) { choose(li >= 0 ? li : ni); e.preventDefault(); } }
    else if (e.key === 'Enter') { if (e.target.closest('button,a') && !e.target.closest('[data-choice]')) return; e.preventDefault(); if (res && !res.ref && r.feedback === 'now') reflectDone(); else if (res) next(); else submit(); }
    else if (k === 'N' && res && (res.ref || r.feedback !== 'now')) { e.preventDefault(); next(); }
  };
  // remember the place for "Continue": lesson, part and question
  if (r.lid && r.part) {
    const last = myState().last || {};
    if (last.lid !== r.lid || last.part !== r.part || last.q !== r.idx + 1) patchState({ last: { ...last, lid: r.lid, part: r.part, q: r.idx + 1, of: r.items.length } }, 4000);
  }
  document.addEventListener('keydown', onKey);
  root.querySelector('#main').addEventListener('click', (e) => {
    const c = e.target.closest('[data-choice]'); if (c) { choose(+c.dataset.choice); return; }
    const a = e.target.closest('[data-act]'); if (!a) return;
    const act = a.dataset.act;
    if (act === 'submit') submit();
    else if (act === 'books-yes') booksAnswer(true);
    else if (act === 'books-no') booksAnswer(false);
    else if (act === 'next') next();
    else if (act === 'reflect') reflectDone();
    else if (act === 'quit') { if (a.dataset.sure) { finish(r); render(); } else { a.dataset.sure = '1'; a.innerHTML = `${icon('x')}${t('Press again to stop and see results')}`; } }
    else if (act === 'explain') runExplain(q, r.res[r.idx].c, a);
    else if (act === 'copy-explain') toClaude(explainPrompt(q, r.res[r.idx].c));
  });
  return () => { clearInterval(iv); document.removeEventListener('keydown', onKey); };
}

let xCtl = null;
async function runExplain(q, chosen, btn) {
  const body = $('#xbody'); if (!body) return;
  if (xCtl) xCtl.abort();
  xCtl = new AbortController();
  btn.disabled = true;
  body.innerHTML = `<p class="thinking">${t('Thinking…')}</p>`;
  try {
    const text = await ask(explainPrompt(q, chosen), { signal: xCtl.signal, onText: ({ text }) => { body.textContent = text; } });
    body.innerHTML = md(text);
  } catch (e) { body.innerHTML = `<p>${esc(errorText(e, t))}</p>`; }
  btn.disabled = false;
}

function finish(r) {
  r.done = true; r.ended = Date.now(); saveRun(r);
}

// where the ideas touched by this set stand now
function repairSummary(r) {
  const ideas = [...new Set(r.items.map((it, i) => (r.res[i] && !it.ai && (extra(it) || !r.res[i].ok) ? ideaOf(it.qid) : null)).filter(Boolean))];
  if (!ideas.length) return { html: '', fix: [] };
  const st = ideaStates(S.pid);
  const fix = ideas.map((k) => st[k]).filter((s) => s?.phase === 'repair');
  const row = (k) => {
    const s = st[k] || {};
    const chip = s.phase === 'repair' ? `<span class="chip bad">${t('to fix')}</span>`
      : s.phase === 'spaced' ? `<span class="chip good">${s.stage === 0 ? t('fixed today, back tomorrow') : t('next check in {d} days', { d: GAPS[s.stage] })}</span>`
        : s.phase === 'clear' ? `<span class="chip good">${t('clear')}</span>` : '';
    return `<div class="row"><span style="min-width:0">${esc(ideaLabel(k))}</span>${chip}</div>`;
  };
  return {
    fix,
    html: `<div class="card pad repsum"><span class="label">${t('Mistake repair')}</span>
      <div class="list" style="padding:0;margin-top:8px">${ideas.map(row).join('')}</div>
      ${fix.length ? `<div class="btns" style="margin-top:12px"><button class="btn pri" data-act="fixnow">${icon('repeat')}${r.feedback === 'end' ? t('Fix these ideas now') : t('Fix the rest now')}</button><span class="note">${(BOOKS ? t('New questions on each idea, official ones from your books first.') : t('New questions on each idea.'))}</span></div>` : ''}
    </div>`,
  };
}

function resultsView(r, inLesson) {
  // repair and review questions added during the set are shown, but the score counts only the set itself
  const own = r.kind === 'fix' || r.kind === 'rev';
  const main = r.items.map((it, i) => i).filter((i) => own || !extra(r.items[i]));
  const n = main.length;
  const ans = main.filter((i) => r.res[i]).map((i) => [i, r.res[i]]);
  const ok = ans.filter(([, x]) => x.ok).length;
  const totalMs = ans.reduce((s, [, x]) => s + x.ms, 0);
  const score = ans.length ? ok / ans.length : 0;
  let verdict = '';
  if (r.kind === 'quiz') verdict = score >= 0.7 ? t('Mastered. This lesson now counts as done on the dashboard.') : t('Not mastered yet: you need 70%. Reread the sections behind your misses, then retake the quiz tomorrow.');
  const list = r.items.map((it, i) => {
    const q = itemQ(it); const x = r.res[i];
    const title = q?.book ? bookLabel(q.id, t) : (q ? snip(L(q.q), 90) : '?');
    const tag = !own && extra(it) ? `<span class="chip acc" style="margin-left:6px">${it.fix ? t('repair') : t('review')}</span>` : '';
    return `<div class="row"><span style="display:flex;gap:10px;align-items:flex-start;min-width:0">${x ? (x.ok ? `<span style="color:var(--good)">${icon('check')}</span>` : `<span style="color:var(--bad)">${icon('x')}</span>`) : `<span class="muted">${icon('clock')}</span>`}<span style="min-width:0">${i + 1}. ${esc(title)}${tag}</span></span><span class="muted small" style="white-space:nowrap">${x ? msShort(x.ms) : t('skipped')}${x && !x.ok ? ` · ${LETTERS[x.c]}→${LETTERS[q.a]}` : ''}</span></div>`;
  }).join('');
  // exam mode: the explanations, and the reflection for each miss, come at the end
  const missesExplained = r.feedback === 'end' ? r.items.map((it, i) => {
    const q = itemQ(it); const x = r.res[i];
    if (!x || x.ok || !q) return '';
    const body = q.book ? `<p>${t('The answer key says {a}. Read the explanation for question {n} in the book’s answer explanations section.', { a: LETTERS[q.a], n: q.n })}</p>` : `${md(L(q.q))}<p><b>${t('Correct answer')}: ${LETTERS[q.a]}</b> · ${t('Your answer')}: ${LETTERS[x.c]}</p>${md(L(q.ex))}`;
    const idea = ideaOf(q.id);
    return `<details class="card pad" style="margin-top:12px"${x.nt ? '' : ' open'}><summary style="cursor:pointer;font-weight:600">${q.book ? bookLabel(q.id, t) : t('Question {n}: explanation', { n: i + 1 })}${x.nt ? ` <span class="chip good">${t('reflected')}</span>` : ''}</summary>
      <div class="refl2" data-idx="${i}">${reflectFields(x, idea ? ideaStates(S.pid)[idea]?.note || '' : '', { input: `nt-${i}` })}<div class="btns"><button type="button" class="btn sm" data-save="${i}">${t('Save')}</button><span class="note" data-saved="${i}"></span></div></div>
      <div class="md" style="margin-top:14px">${body}</div></details>`;
  }).join('') : '';
  const rep = repairSummary(r);
  const fbDoc = S.coach[`${S.pid}_fb_run-${r.id}`];
  const fbBox = ans.length >= 5 && r.kind !== 'ai' ? `<div class="card fbbox"><span class="fbic">${icon('spark')}</span><div class="fbt"><span class="label">${t('Claude feedback')}</span><b>${t('What this set says about you')}</b><small>${t('Claude reads every answer here plus your whole study record, then names the pattern behind the misses and what to do next.')}</small>
      <div class="md fbout"${fbDoc ? '' : ' hidden'}>${fbDoc ? md(fbDoc.text) : ''}</div>
      ${fbDoc ? '' : `<div class="btns"><button type="button" class="btn pri" data-act="fbrun">${icon('spark')}${claudeState() === 'ready' ? t('Get feedback') : opensChat() ? t('Ask in my Claude') : t('Copy prompt for Claude')}</button></div>`}</div></div>` : '';
  const back = r.lid ? `#l-${r.lid}` : r.back;
  const partAttr = r.lid ? ` data-part="${r.part || 'learn'}"` : '';
  const html = `<div class="${inLesson ? '' : 'page narrow'}">
    <div class="card result">
      <span class="label">${esc(r.title)}</span>
      <div style="display:flex;align-items:flex-end;gap:18px;flex-wrap:wrap;margin:10px 0 8px"><span class="bigscore">${ok} / ${n}</span><span class="muted">${pct(ans.length ? ok / n : 0)} · ${t('average {t} per question', { t: msShort(ans.length ? totalMs / ans.length : 0) })}</span></div>
      ${verdict ? `<p style="margin-bottom:12px">${verdict}</p>` : ''}
      ${!own && r.items.length > n ? `<p class="note" style="margin-bottom:10px">${t('The score counts the set itself. The repair questions added after your misses are listed too.')}</p>` : ''}
      <div class="list" style="padding:0">${list}</div>
      <div class="btns" style="margin-top:18px">
        ${r.kind === 'quiz' ? `<a class="btn pri" href="#l-${r.lid}" data-part="check">${t('Back to the lesson')}</a><button class="btn" data-act="again">${t('Retake the quiz')}</button>` : r.lid ? `<a class="btn pri" href="${back}"${partAttr}>${t('Back to the lesson')}</a>` : `<a class="btn pri" href="${back}">${t('Done')}</a>`}
        <a class="btn" href="#review">${t('Open review')}</a>
      </div>
    </div>
    ${rep.html}
    ${fbBox}
    ${missesExplained}
  </div>`;
  return {
    html, ctx: 'P', title: t('Results'),
    mount(root) {
      $$('.refl2', root).forEach((box) => { const x = r.res[box.dataset.idx]; mountReflect(box, x, () => saveRun(r)); });
      root.querySelector('#main').addEventListener('click', (e) => {
        const sv = e.target.closest('[data-save]');
        if (sv) {
          const x = r.res[sv.dataset.save]; const box = sv.closest('.refl2');
          const nt = String(box.querySelector('.ntin')?.value || '').trim(); x.nt = nt;
          if (x.eid) patchEvent(x.eid, { ...(x.et ? { et: x.et } : {}), ...(nt ? { nt } : {}) });
          saveRun(r); const m = $(`[data-saved="${sv.dataset.save}"]`, root); if (m) m.textContent = t('Saved.');
          return;
        }
        const fb = e.target.closest('[data-act="fbrun"]');
        if (fb) { writeFeedback(S.pid, runMilestone(r), fb.closest('.fbbox').querySelector('.fbout'), fb).then((d) => { if (d) fb.remove(); }); return; }
        const fx = e.target.closest('[data-act="fixnow"]');
        if (fx) { const items = fixItems(S.pid, repairSummary(r).fix); if (!items.length) { toast(t('No new questions left on these ideas.')); return; } startRun({ kind: 'fix', title: t('Fix my mistakes'), sub: t('{n} ideas', { n: repairSummary(r).fix.length }), items, feedback: 'now', lid: r.lid, part: r.part, back: r.lid ? `#l-${r.lid}` : r.back }); return; }
        const a = e.target.closest('[data-act="again"]');
        if (a) startRun({ kind: 'quiz', lid: r.lid, part: 'check', title: r.title, items: r.items.filter((x) => !extra(x)), feedback: 'now' });
      });
    },
  };
}
