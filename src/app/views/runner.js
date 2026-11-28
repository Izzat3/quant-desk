import { S, addEvent, patchEvent, patchState, myState } from '../store.js';
import { C, bookLabel, sourceShort, sourceTitle, lessonNum } from '../course.js';
import { t, L } from '../i18n.js';
import { esc, icon, $, $$, ls, mmss, uid, LETTERS, pct, msShort, copyText, toast } from '../util.js';
import { md, mdi, plain, snip } from '../md.js';
import { go, render } from '../main.js';
import { TARGET_MS, RUSH_MS } from '../metrics.js';
import { claudeState, ask, errorText, langLine, toClaude, copyLabel, opensChat } from '../claude.js';
import { onTick } from '../track.js';
import { writeFeedback, runMilestone } from '../feedback.js';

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

const SRC = { quiz: 'quiz', prac: 'prac', set: 'set', rev: 'rev', ai: 'ai', og: 'og', timed: 'prac' };
const ERR = [['concept', 'Concept'], ['careless', 'Careless'], ['timing', 'Timing'], ['misread', 'Misread']];

function itemQ(it) {
  if (it.ai) return { ...it.ai, id: it.ai.id, d: it.ai.d || 'm', tag: it.ai.tag, isAI: true };
  return C.questions[it.qid];
}
function qTags(q) {
  const tags = [];
  if (q.book) tags.push(`<span class="chip">${icon('book')}${esc(sourceShort(q.book))} · PS #${q.n}</span>`);
  if (q.book && q.page) tags.push(`<span class="chip">${t('page {p}', { p: q.page })}</span>`);
  if (q.isAI) tags.push(`<span class="chip ai">${icon('spark')}${t('AI practice, not official')}</span>`);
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
  const answered = Object.keys(r.res).length;
  const okN = Object.values(r.res).filter((x) => x.ok).length;
  const dots = r.items.map((_, i) => { const x = r.res[i]; let c = ''; if (i === r.idx) c = 'c'; else if (x) c = r.feedback === 'now' ? (x.ok ? 'g' : 'b') : 'c'; return `<i class="${c}"></i>`; }).join('');
  const timerSub = r.limitMs ? t('left for the set') : t('this question · target {t}', { t: mmss(TARGET_MS) });
  const qtext = q.book
    ? `<div class="qtext book-q"><p>${q.book === 'og22' ? t('Open the Official Guide 2022, Problem Solving question {n}, solve it on paper, then choose your letter here. The timer is running.', { n: q.n }) : t('Open {book}, Problem Solving question {n} on page {p}, solve it on paper, then choose your letter here. The timer is running.', { book: sourceTitle(q.book), n: q.n, p: q.page || '?' })}</p></div>`
    : `<div class="qtext">${md(L(q.q))}</div>`;
  const choices = q.book
    ? `<div class="letters">${LETTERS.map((_, i) => choiceHtml({ ...q, ch: [] }, r, i, revealed)).join('')}</div>`
    : `<div class="choices">${(q.ch || []).map((_, i) => choiceHtml(q, r, i, revealed)).join('')}</div>`;
  let expl = '';
  if (revealed) {
    const wrong = !res.ok;
    expl = `<div class="expl">
      <h3>${res.ok ? t('Correct') : t('Not quite')}${res.ms ? ` · ${msShort(res.ms)}` : ''}${res.ok && res.ms < RUSH_MS ? ` · <span class="muted small">${t('fast')}</span>` : ''}</h3>
      ${q.book ? `<div class="md"><p>${t('The answer key says {a}. Read the explanation for question {n} in the book’s answer explanations section.', { a: LETTERS[q.a], n: q.n })}</p></div>` : `<div class="md">${md(L(q.ex))}</div>`}
      ${wrong ? `<div class="why-pick" role="group" aria-label="${t('What went wrong?')}"><span class="label" style="margin-right:4px">${t('What went wrong?')}</span>${ERR.map(([k, lab]) => `<button data-err="${k}" class="${res.et === k ? 'on' : ''}" aria-pressed="${res.et === k}">${t(lab)}</button>`).join('')}</div>` : ''}
      ${wrong && inLesson && !q.book ? explainBox(q, res.c, true) : ''}
    </div>`;
  }
  const canSubmit = r.sel != null && !res;
  const lastQ = r.idx === r.items.length - 1;
  const nextLabel = lastQ ? t('See results') : t('Next question');
  const actions = `<div class="ractions">
    <span class="note">${res && !res.ok && r.kind !== 'ai' ? t('Saved to your error log. It comes back in 1, 3 and 7 days.') : (r.feedback === 'end' ? t('Exam mode: answers are checked at the end.') : '')}</span>
    <div class="btns">${!res ? `<button class="btn pri" data-act="submit" ${canSubmit ? '' : 'disabled'}>${t('Submit')} <span class="kbd" style="color:inherit;background:transparent;border-color:currentColor">Enter</span></button>` : `<button class="btn pri" data-act="next">${nextLabel} <span class="kbd" style="color:inherit;background:transparent;border-color:currentColor">Enter</span></button>`}</div>
  </div>`;
  const side = inLesson ? '' : `<div class="rside">
      ${revealed && !res.ok && !q.book ? explainBox(q, res.c, false) : ''}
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
        <div class="qtags">${qTags(q)}</div>
        ${qtext}${choices}${expl}${actions}
      </div>
      ${side}
    </div>
  </div>`;
  return { html, ctx: r.kind === 'quiz' ? `Q:${r.lid}` : (r.kind === 'og' ? 'B' : 'P'), keepScroll: false, mount: (root) => mountRunner(root, r, inLesson) };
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
    const ev = addEvent({ q: q.id, c: r.sel, ok: ok ? 1 : 0, ms, s: SRC[r.kind] || 'prac', run: r.id, ...(q.isAI || q.book ? { tp: q.tag, d: q.d } : {}), ...(r.week ? { wk: r.week } : {}), ...(r.unit != null ? { ut: r.unit } : {}) });
    r.res[r.idx] = { c: r.sel, ok, ms, eid: ev?.i };
    r.sel = null; saveRun(r);
    if (r.feedback === 'end') next(); else render();
  };
  const next = () => {
    if (r.idx >= r.items.length - 1) { finish(r); render(); return; }
    r.idx++; r.qStart = Date.now(); r.sel = null; saveRun(r); render();
  };
  const onKey = (e) => {
    if (e.target.closest('textarea,input')) return;
    const k = e.key.toUpperCase();
    const li = LETTERS.indexOf(k); const ni = ['1', '2', '3', '4', '5'].indexOf(e.key);
    if (li >= 0 || ni >= 0) { choose(li >= 0 ? li : ni); e.preventDefault(); }
    else if (e.key === 'Enter') { e.preventDefault(); if (r.res[r.idx]) next(); else submit(); }
    else if (k === 'N' && r.res[r.idx]) { e.preventDefault(); next(); }
  };
  // remember the place for "Continue": lesson, part and question
  if (r.lid && r.part) {
    const last = myState().last || {};
    if (last.lid !== r.lid || last.part !== r.part || last.q !== r.idx + 1) patchState({ last: { ...last, lid: r.lid, part: r.part, q: r.idx + 1, of: r.items.length } }, 4000);
  }
  document.addEventListener('keydown', onKey);
  root.querySelector('#main').addEventListener('click', (e) => {
    const c = e.target.closest('[data-choice]'); if (c) { choose(+c.dataset.choice); return; }
    const er = e.target.closest('[data-err]');
    if (er) {
      const res = r.res[r.idx]; if (!res) return;
      res.et = er.dataset.err; saveRun(r); if (res.eid) patchEvent(res.eid, { et: res.et });
      $$('[data-err]', root).forEach((b) => { const on = b.dataset.err === res.et; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
      return;
    }
    const a = e.target.closest('[data-act]'); if (!a) return;
    const act = a.dataset.act;
    if (act === 'submit') submit();
    else if (act === 'next') next();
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

function resultsView(r, inLesson) {
  const n = r.items.length;
  const ans = Object.entries(r.res);
  const ok = ans.filter(([, x]) => x.ok).length;
  const totalMs = ans.reduce((s, [, x]) => s + x.ms, 0);
  const score = ans.length ? ok / ans.length : 0;
  let verdict = '';
  if (r.kind === 'quiz') verdict = score >= 0.7 ? t('Mastered. This lesson now counts as done on the dashboard.') : t('Not mastered yet: you need 70%. Reread the sections behind your misses, then retake the quiz tomorrow.');
  const list = r.items.map((it, i) => {
    const q = itemQ(it); const x = r.res[i];
    const title = q?.book ? bookLabel(q.id, t) : (q ? snip(L(q.q), 90) : '?');
    return `<div class="row"><span style="display:flex;gap:10px;align-items:flex-start;min-width:0">${x ? (x.ok ? `<span style="color:var(--good)">${icon('check')}</span>` : `<span style="color:var(--bad)">${icon('x')}</span>`) : `<span class="muted">${icon('clock')}</span>`}<span style="min-width:0">${i + 1}. ${esc(title)}</span></span><span class="muted small" style="white-space:nowrap">${x ? msShort(x.ms) : t('skipped')}${x && !x.ok ? ` · ${LETTERS[x.c]}→${LETTERS[q.a]}` : ''}</span></div>`;
  }).join('');
  const missesExplained = r.feedback === 'end' ? r.items.map((it, i) => {
    const q = itemQ(it); const x = r.res[i];
    if (!x || x.ok || !q || q.book) return '';
    return `<details class="card pad" style="margin-top:12px"><summary style="cursor:pointer;font-weight:600">${t('Question {n}: explanation', { n: i + 1 })}</summary><div class="md" style="margin-top:10px">${md(L(q.q))}<p><b>${t('Correct answer')}: ${LETTERS[q.a]}</b> · ${t('Your answer')}: ${LETTERS[x.c]}</p>${md(L(q.ex))}</div>
      <div class="why-pick" data-idx="${i}"><span class="label">${t('What went wrong?')}</span>${ERR.map(([k, lab]) => `<button data-err2="${k}" data-idx="${i}" class="${x.et === k ? 'on' : ''}">${t(lab)}</button>`).join('')}</div></details>`;
  }).join('') : '';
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
      <div class="list" style="padding:0">${list}</div>
      <div class="btns" style="margin-top:18px">
        ${r.kind === 'quiz' ? `<a class="btn pri" href="#l-${r.lid}" data-part="check">${t('Back to the lesson')}</a><button class="btn" data-act="again">${t('Retake the quiz')}</button>` : r.lid ? `<a class="btn pri" href="${back}"${partAttr}>${t('Back to the lesson')}</a>` : `<a class="btn pri" href="${back}">${t('Done')}</a>`}
        <a class="btn" href="#review">${t('Open review')}</a>
      </div>
    </div>
    ${fbBox}
    ${missesExplained}
  </div>`;
  return {
    html, ctx: 'P', title: t('Results'),
    mount(root) {
      root.querySelector('#main').addEventListener('click', (e) => {
        const b = e.target.closest('[data-err2]');
        if (b) { const x = r.res[b.dataset.idx]; x.et = b.dataset.err2; saveRun(r); if (x.eid) patchEvent(x.eid, { et: x.et }); $$(`[data-err2][data-idx="${b.dataset.idx}"]`, root).forEach((y) => y.classList.toggle('on', y === b)); }
        const fb = e.target.closest('[data-act="fbrun"]');
        if (fb) { writeFeedback(S.pid, runMilestone(r), fb.closest('.fbbox').querySelector('.fbout'), fb).then((d) => { if (d) fb.remove(); }); return; }
        const a = e.target.closest('[data-act="again"]');
        if (a) startRun({ kind: 'quiz', lid: r.lid, part: 'check', title: r.title, items: r.items, feedback: 'now' });
      });
    },
  };
}
