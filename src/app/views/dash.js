import { S, put, myState, patchState, exportFor, importData } from '../store.js';
import { C } from '../course.js';
import { t, L, getLang, fmtDate, fmtDateTime } from '../i18n.js';
import { esc, icon, $, $$, pct, hours, msShort, dayKey, dayFromKey, weekKey, uid, copyText, toast, LETTERS } from '../util.js';
import { md } from '../md.js';
import { people, me, avatar, personColor, render, app, isAdmin } from '../main.js';
import { changeUsername, usernameOf, mailPasswordLink, changePassword, changeEmail, authEmail } from '../webhost.js';
// password box with an eye button (own-address copy settings)
const pwBox = (id, ac) => `<div class="pwwrap"><input class="input" id="${id}" type="password" autocomplete="${ac}" required><button type="button" class="pweye" data-eye-for="${id}" aria-label="${t('Show password')}" aria-pressed="false">${icon('eye')}</button></div>`;
import { unameError } from './admin.js';
import { feedbackSectionHtml, mountFeedbackSection, pasteBack } from '../feedback.js';
import { toClaude, copyLabel, opensChat } from '../claude.js';
import { saveExport } from '../exportzip.js';
import { personMetrics, ranks, eventsOf, weakestTopics, reviewQueue, studyByWeek } from '../metrics.js';
import { hbars, lines, legend, mountTips } from '../charts.js';
import { courseProgress, masteryLevel, LEVELS } from '../progress.js';
import { writeFeedback, fbDocs } from '../feedback.js';
import { claudeState, ask, errorText, langLine } from '../claude.js';

let period = 'week';
const periodSeg = () => `<div class="seg periods" role="group" aria-label="${t('Period')}">${[['week', t('This week')], ['4w', t('4 weeks')], ['all', t('All time')]].map(([k, l]) => `<button data-period="${k}" class="${period === k ? 'on' : ''}" aria-pressed="${period === k}">${l}</button>`).join('')}</div>`;
const pts = (x) => Math.round(x).toLocaleString();
const FLAG_TEXT = {
  skim: (f) => t('Skimmed {n} lessons: under 40% of the reading time and under 60% on the first quiz.', { n: f.n }),
  rushed: (f) => t('{p} of answers were wrong in under 30 seconds. That looks like guessing, not solving.', { p: pct(f.r) }),
  review: (f) => t('Fixed only {p} of misses within 7 days. Misses that are never redone keep costing points.', { p: pct(f.r) }),
  gap: (f) => t('Opened {a} lessons but mastered {b}. Opening topics faster than passing them.', { a: f.opened, b: f.mastered }),
  retake: (f) => t('{n} lessons mastered only on a retake. The first try is the honest score.', { n: f.n }),
  zero: (f) => t('No study for the last {n} days.', { n: f.n }),
  stuck: (f) => t('{p} of answers took more than 3:30. Practice the 2-minute guess rule.', { p: pct(f.r) }),
};
export const flagText = (f) => FLAG_TEXT[f.k]?.(f) || '';

function lineChart(ps, ms) {
  const days = []; for (let i = 13; i >= 0; i--) days.push(dayKey(Date.now() - i * 864e5));
  const series = ps.map((p, k) => ({ p, vals: days.map((d) => Math.round((ms[k].byDay[d] || 0) / 60000)) }));
  const max = Math.max(60, ...series.flatMap((s) => s.vals));
  const top = Math.ceil(max / 60) * 60;
  const W = 640, H = 220, l = 34, r = 70, tp = 12, b = 26;
  const x = (i) => l + (i * (W - l - r)) / (days.length - 1);
  const y = (v) => tp + (H - tp - b) * (1 - v / top);
  const ticks = [0, top / 2, top];
  const grid = ticks.map((v) => `<line x1="${l}" x2="${W - r}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)" stroke-width="1"/><text x="${l - 6}" y="${y(v) + 4}" text-anchor="end">${v / 60}h</text>`).join('');
  const xl = days.map((d, i) => (i % 2 === 1 || i === days.length - 1 ? '' : `<text x="${x(i)}" y="${H - 6}" text-anchor="middle">${dayFromKey(d).getDate()}</text>`)).join('') + `<text x="${x(days.length - 1)}" y="${H - 6}" text-anchor="middle">${t('today')}</text>`;
  // direct labels at the right end, nudged apart
  const ends = series.map((s) => ({ s, yy: y(s.vals[s.vals.length - 1]) })).sort((a, b2) => a.yy - b2.yy);
  for (let i = 1; i < ends.length; i++) if (ends[i].yy - ends[i - 1].yy < 14) ends[i].yy = ends[i - 1].yy + 14;
  const over = ends.length ? ends[ends.length - 1].yy - (H - b - 4) : 0;
  if (over > 0) ends.forEach((e) => { e.yy -= over; });
  const lines = series.map((s) => `<polyline fill="none" stroke="${personColor(s.p)}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" points="${s.vals.map((v, i) => `${x(i)},${y(v)}`).join(' ')}"/>
    <circle cx="${x(s.vals.length - 1)}" cy="${y(s.vals[s.vals.length - 1])}" r="4" fill="${personColor(s.p)}" stroke="var(--surface)" stroke-width="2"/>`).join('');
  const labels = ends.map(({ s, yy }) => `<text x="${W - r + 10}" y="${yy + 4}" style="fill:var(--ink-2);font-weight:600">${esc(s.p.name)}</text>`).join('');
  const hit = days.map((d, i) => `<rect class="hit" x="${x(i) - (W - l - r) / 26}" y="${tp}" width="${(W - l - r) / 13}" height="${H - tp - b}" fill="transparent" data-i="${i}"/>`).join('');
  return { svg: `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${t('Focused time per day, last 14 days')}">${grid}${xl}${lines}${labels}<line id="xh" x1="0" x2="0" y1="${tp}" y2="${H - b}" stroke="var(--ink-3)" stroke-width="1" stroke-dasharray="3 3" visibility="hidden"/>${hit}</svg>`, days, series, x };
}

function heat(v) {
  if (!v || !v.n) return `<td class="cell" style="background:var(--sunk);color:var(--ink-3)" title="${t('no answers yet')}">—</td>`;
  const a = v.r;
  const mix = Math.round(15 + a * 85);
  const dark = a > 0.55;
  return `<td class="cell" style="background:color-mix(in oklab, var(--hm1) ${mix}%, var(--hm0));color:${dark ? 'var(--on-accent)' : 'var(--ink)'}" title="${v.ok} / ${v.n}">${Math.round(a * 100)}</td>`;
}

// ---- v3 group charts: who studies most, who scores best, how much of the course each person covered
function groupCharts(ps, byPid) {
  const per = { week: t('this week'), '4w': t('last 4 weeks'), all: t('all time') }[period];
  const nm = (p) => `${avatar(p, 26)}<b>${esc(p.name)}</b>`;
  const timeItems = ps.map((p) => ({ p, m: byPid[p.id] })).sort((a, b) => b.m.focusedMs - a.m.focusedMs)
    .map(({ p, m }) => ({ name: nm(p), value: m.focusedMs, color: personColor(p), label: `${hours(m.focusedMs).toFixed(1)} h`, sub: t('{a} of {d} days active', { a: m.activeDays, d: m.spanDays }), tip: `${p.name}\n${t('Focused time')}: ${hours(m.focusedMs).toFixed(1)} h\n${t('Active days (15+ min)')}: ${m.activeDays} / ${m.spanDays}` }));
  const accItems = ps.map((p) => ({ p, m: byPid[p.id] })).sort((a, b) => (b.m.allFirst.n >= 5 ? b.m.allFirst.r : -1) - (a.m.allFirst.n >= 5 ? a.m.allFirst.r : -1))
    .map(({ p, m }) => ({ name: nm(p), value: m.allFirst.n >= 5 ? m.allFirst.r : 0, color: personColor(p), label: m.allFirst.n >= 5 ? pct(m.allFirst.r) : '—', sub: m.allFirst.n >= 5 ? t('{n} first tries · medium and hard {h}', { n: m.allFirst.n, h: pct(m.mh.r) }) : t('needs 5 answers'), tip: `${p.name}\n${t('All questions')}: ${m.allFirst.ok} / ${m.allFirst.n}\n${t('Medium and hard')}: ${m.mh.ok} / ${m.mh.n}` }));
  const courseTopics = new Set(Object.values(C.lessons).flatMap((l) => l.tags || []));
  const cov = ps.map((p) => {
    const P = courseProgress(p.id);
    const lv = [0, 0, 0, 0, 0]; for (const id of C.order) lv[masteryLevel(P.lessons[id])]++;
    const tried = [...P.att.keys()].filter((q) => C.questions[q]?.lesson).length;
    const allQ = Object.values(C.questions).filter((q) => q.lesson).length;
    const topics = new Set([...P.att.keys()].map((q) => C.questions[q]?.tag).filter((x) => x && courseTopics.has(x))).size;
    return { p, lv, tried, allQ, topics, share: (lv[4] * 100 + lv[3] * 80 + lv[2] * 50) / (C.order.length * 100) };
  }).sort((a, b) => b.share - a.share);
  const seg = (n, cls, label, p) => (n ? `<i class="${cls}" style="flex:${n}" data-tip="${esc(`${p.name}\n${label}: ${n} ${t('lessons')}`)}"></i>` : '');
  const covHtml = cov.map(({ p, lv, tried, allQ, topics, share }) => `<div class="cov"><div class="cov-h">${nm(p)}<span class="muted small">${pct(share)}</span></div>
    <div class="covbar" role="img" aria-label="${esc(`${p.name}: ${lv[4]} ${t('Mastered')}, ${lv[3]} ${t('Proficient')}, ${lv[2]} ${t('Familiar')}, ${lv[1]} ${t('Attempted')}`)}">${seg(lv[4], 'm4', t('Mastered'), p)}${seg(lv[3], 'm3', t('Proficient'), p)}${seg(lv[2], 'm2', t('Familiar'), p)}${seg(lv[1], 'm1', t('Attempted'), p)}${seg(lv[0], 'm0', t('Not started'), p)}</div>
    <small class="muted">${t('{a} of {b} lessons mastered · {q} of {Q} course questions tried · {k} of {K} topics', { a: lv[4], b: C.order.length, q: tried, Q: allQ, k: topics, K: courseTopics.size })}</small></div>`).join('');
  // weekly time, 8 weeks
  const wk = ps.map((p) => ({ p, w: studyByWeek(p.id, 8) }));
  const labels = wk[0] ? wk[0].w.map((x) => fmtDate(x.from)) : [];
  const lineSvg = wk.length ? lines(wk.map(({ p, w }) => ({ name: p.name, color: personColor(p), v: w.map((x) => Math.round(x.ms / 6e4) / 60) })), labels, { width: 600, height: 230, fmt: (v) => `${Math.round(v)}h`, tipFmt: (v) => `${v.toFixed(1)} h`, max: Math.max(6, Math.ceil(Math.max(...wk.flatMap(({ w }) => w.map((x) => x.ms / 36e5)), 0) / 3) * 3) }) : '';
  // accuracy by unit, first try, all time
  const units = C.units.filter((u) => u.lessons.some((id) => C.lessons[id]));
  const unitAcc = (pid, u) => { const qs = new Set(u.lessons.filter((id) => C.lessons[id]).flatMap((id) => [...(C.lessons[id].quiz || []), ...(C.lessons[id].prac || [])])); const seen = new Map(); for (const e of eventsOf(pid)) if (qs.has(e.q) && !seen.has(e.q)) seen.set(e.q, e.ok ? 1 : 0); const n = seen.size; return { n, r: n ? [...seen.values()].reduce((a, b) => a + b, 0) / n : null }; };
  const unitHtml = units.map((u) => `<div class="ua"><div class="ua-h"><b>${t('Unit {u}', { u: u.id })}</b><small>${esc(L(u.title))}</small></div>${ps.map((p) => { const a = unitAcc(p.id, u); return `<div class="ua-r" data-tip="${esc(`${p.name} · ${t('Unit {u}', { u: u.id })}\n${a.n ? `${pct(a.r)} ${t('right on the first try')} (${a.n})` : t('no answers yet')}`)}" tabindex="0"><span class="ua-t"><i style="width:${a.r == null ? 0 : Math.round(a.r * 100)}%;background:${personColor(p)}"></i></span><span class="ua-v">${a.n ? pct(a.r) : '—'}</span></div>`; }).join('')}</div>`).join('');
  const admin = isAdmin() ? `<section class="card panel adm-ai"><h3>${icon('spark')}${t('Claude analysis of each student')}</h3><div class="sub">${t('Claude reads one person’s whole record and names their precise problems with the evidence and a fix. Only you see these buttons; the result is saved in that person’s feedback.')}</div>
    <div class="adm-row">${ps.map((p) => { const d = fbDocs(p.id).find(([, c]) => c.kind === 'deep'); return `<button type="button" class="btn" data-deeppid="${esc(p.id)}">${avatar(p, 22)}${t('Analyse {name}', { name: esc(p.name) })}${d ? `<small class="muted">${fmtDate(d[1].at)}</small>` : ''}</button>`; }).join('')}</div>
    <div class="md fbout" id="admout" hidden></div></section>` : '';
  return `<div class="grid3 gcharts">
      <section class="card panel"><h3>${t('Who studies most')}</h3><div class="sub">${t('Focused time, {p}. Idle time never counts.', { p: per })}</div>${hbars(timeItems)}</section>
      <section class="card panel"><h3>${t('Who scores best')}</h3><div class="sub">${t('Right on the first try, {p}. Retakes do not count.', { p: per })}</div>${hbars(accItems, { max: 1 })}</section>
      <section class="card panel"><h3>${t('Course coverage')}</h3><div class="sub">${t('How much of Units 0 to 4 each person covered, all time.')}</div>${covHtml}<div class="mleg">${[4, 3, 2, 1, 0].map((lv) => `<span><i class="m${lv}"></i>${t(LEVELS[lv])}</span>`).join('')}</div></section>
    </div>
    <div class="grid2 gcharts">
      <section class="card panel"><h3>${t('Study time per week')}</h3><div class="sub">${t('Hours of focused time, last 8 weeks.')}</div>${legend(ps.map((p) => ({ name: esc(p.name), color: personColor(p) })))}${lineSvg}</section>
      <section class="card panel"><h3>${t('Accuracy by unit')}</h3><div class="sub">${t('First try on each unit’s quiz and practice questions, all time.')}</div>${legend(ps.map((p) => ({ name: esc(p.name), color: personColor(p) })))}<div class="uagrid">${unitHtml}</div></section>
    </div>
    ${admin}`;
}

export function dash() {
  const ps = people();
  const { ms, effort, perf } = ranks(ps.map((p) => p.id), period);
  const byPid = Object.fromEntries(ms.map((m) => [m.pid, m]));
  const P = Object.fromEntries(ps.map((p) => [p.id, p]));
  const rr = (list, kind) => list.map((m, i) => {
    const p = P[m.pid];
    // ties share a place; no score yet means no place
    const val = (x) => (kind === 'e' ? x.effort : x.perf);
    const v = val(m);
    const place = v == null || (kind === 'e' && !(Math.round(v) > 0)) ? '–' : 1 + list.filter((o) => (val(o) ?? -1) > v).length;
    const sub = kind === 'e'
      ? (m.discipline == null
        ? t('{h} h focused · no misses to fix yet · {a} of {d} days', { h: hours(m.focusedMs).toFixed(1), a: m.activeDays, d: m.spanDays })
        : t('{h} h focused · fixed {r} of misses · {a} of {d} days', { h: hours(m.focusedMs).toFixed(1), r: pct(m.discipline), a: m.activeDays, d: m.spanDays }))
      : (m.perf == null ? t('needs 10 first tries on medium or hard ({n} so far)', { n: m.mh.n }) : t('{p} first try on medium/hard ({n}) · {k} of {N} lessons mastered', { p: pct(m.mh.r), n: m.mh.n, k: m.mastered, N: C.order.length }));
    const score = kind === 'e' ? `${pts(m.effort)}<small>${t('points')}</small>` : (m.perf == null ? `—<small>${t('not yet')}</small>` : `${Math.round(m.perf * 100)}%<small>${t('score')}</small>`);
    return `<div class="rr ${place === 1 ? 'first' : ''}"><span class="pos">${place}</span>${avatar(p, 34)}<div class="nm">${esc(p.name)}<small>${esc(sub)}</small></div><div class="score">${score}</div></div>`;
  }).join('');
  const col = (fn, warn) => ps.map((p) => { const m = byPid[p.id]; const v = fn(m); const w = warn && warn(m); return `<td class="${w ? 'w' : ''}">${w ? icon('alert') : ''}${v}</td>`; }).join('');
  const row = (label, fn, warn) => `<tr><th>${label}</th>${col(fn, warn)}</tr>`;
  const sec = (label) => `<tr class="sec"><th colspan="${ps.length + 1}">${label}</th></tr>`;
  const et = (m) => { const e = m.errTypes; const tot = e.concept + e.careless + e.timing + e.misread; return tot ? `${t('Concept')} ${e.concept} · ${t('Careless')} ${e.careless} · ${t('Timing')} ${e.timing} · ${t('Misread')} ${e.misread}` : '<span class="muted">—</span>'; };
  const mock = (m) => { const l = m.lastMock; if (!l) return `<span class="muted">${t('none logged')}</span>`; const prev = m.mocks[m.mocks.length - 2]; const d = prev ? l.quant - prev.quant : null; return `Q${l.quant}${d != null ? `<small>${d >= 0 ? '+' : ''}${d} ${t('since the last one')}</small>` : `<small>${esc(l.date)}</small>`}`; };
  const og = (m) => { const v = m.bySource.og; return v ? `${pct(v.r)}<small>${v.ok} / ${v.n}</small>` : '<span class="muted">—</span>'; };
  const bk = (m) => (m.book?.n ? `${m.book.n}<small>${t('{k} marked right', { k: m.book.ok })}</small>` : '<span class="muted">—</span>');
  const table = `<table class="cmp"><thead><tr><th></th>${ps.map((p) => `<th><span class="p">${avatar(p)}${esc(p.name)}</span></th>`).join('')}</tr></thead><tbody>
    ${sec(t('Effort'))}
    ${row(t('Focused time'), (m) => `${hours(m.focusedMs).toFixed(1)} h<small>${t('{h} h count after the 3 h/day cap', { h: hours(m.cappedMs).toFixed(1) })}</small>`)}
    ${row(t('Active days (15+ min)'), (m) => `${m.activeDays} / ${m.spanDays}`, (m) => m.zeroStreak >= 3)}
    ${row(t('Misses fixed within 7 days'), (m) => (m.discipline == null ? '<span class="muted">—</span>' : `${pct(m.discipline)}<small>${m.fixed} / ${m.eligible}</small>`), (m) => m.eligible >= 5 && m.discipline < 0.5)}
    ${sec(t('Learning'))}
    ${row(t('Lessons opened / mastered'), (m) => `${m.opened} / ${m.mastered}`, (m) => m.opened - m.mastered >= 4)}
    ${row(t('Skimmed lessons'), (m) => (m.skimmed.length ? `${m.skimmed.length}<small>${m.skimmed.map((id) => esc(L(C.lessons[id].title))).join(', ')}</small>` : '0'), (m) => m.skimmed.length > 0)}
    ${row(t('Mastered only on a retake'), (m) => String(m.retakeOnly.length), (m) => m.retakeOnly.length >= 2)}
    ${sec(t('Accuracy, first try only'))}
    ${row(t('Questions answered'), (m) => String(m.answers))}
    ${row(t('All questions'), (m) => (m.allFirst.n ? `${pct(m.allFirst.r)}<small>${m.allFirst.ok} / ${m.allFirst.n}</small>` : '<span class="muted">—</span>'))}
    ${row(t('Medium and hard'), (m) => (m.mh.n ? `${pct(m.mh.r)}<small>${m.mh.ok} / ${m.mh.n}</small>` : '<span class="muted">—</span>'))}
    ${row(t('Official Guide books'), og)}
    ${row(t('Other books, self-marked'), bk)}
    ${sec(t('Pace'))}
    ${row(t('Median time per question'), (m) => (m.median ? `${msShort(m.median)}<small>${t('target 2:08')}</small>` : '<span class="muted">—</span>'))}
    ${row(t('Rushed: wrong in under 30 s'), (m) => (m.timedN ? `${m.rushed}<small>${pct(m.rushed / m.timedN)}</small>` : '0'), (m) => m.timedN >= 10 && m.rushed / m.timedN >= 0.1)}
    ${row(t('Stuck: over 3:30'), (m) => (m.timedN ? `${m.stuck}<small>${pct(m.stuck / m.timedN)}</small>` : '0'), (m) => m.timedN >= 10 && m.stuck / m.timedN >= 0.15)}
    ${sec(t('Mistakes and mocks'))}
    ${row(t('Why misses happened'), et)}
    ${row(t('Latest Official Practice Exam'), mock)}
  </tbody></table>`;
  const flags = ps.flatMap((p) => byPid[p.id].flags.map((f) => ({ p, f })));
  const ok = ps.filter((p) => !byPid[p.id].flags.length && byPid[p.id].answers > 0);
  const flagHtml = `<div class="flags">${flags.map(({ p, f }) => `<div class="flag">${icon('alert')}<span><b>${esc(p.name)}:</b> ${esc(flagText(f))}</span></div>`).join('')}${ok.map((p) => `<div class="flag ok">${icon('check')}<span><b>${esc(p.name)}:</b> ${t('no warning signs in this period.')}</span></div>`).join('')}${!flags.length && !ok.length ? `<div class="flag ok">${icon('check')}<span>${t('Warning signs appear here when time, quiz results and pace do not match.')}</span></div>` : ''}</div>`;
  // topic heatmap (all time, first try)
  const allMs = ps.map((p) => personMetrics(p.id, 'all'));
  const tags = [...new Set(allMs.flatMap((m) => Object.keys(m.byTopic)))].filter((k) => k && C.topics[k]);
  const heatHtml = tags.length ? `<div class="scroll-x"><table class="hm"><thead><tr><th>${t('Topic')}</th>${ps.map((p) => `<th class="c">${esc(p.name)}</th>`).join('')}</tr></thead><tbody>${tags.map((tg) => `<tr><th>${esc(L(C.topics[tg]))}</th>${allMs.map((m) => heat(m.byTopic[tg])).join('')}</tr>`).join('')}</tbody></table></div>` : `<div class="empty"><b>${t('No answers yet')}</b>${t('Accuracy by topic appears after the first quizzes.')}</div>`;
  const ch = lineChart(ps, ms.length === ps.length && period !== 'all' ? allMs : allMs);
  // group set
  const wk = weekKey();
  const setRows = ps.map((p) => {
    const ev = eventsOf(p.id).filter((e) => e.wk === wk);
    const runs = [...new Set(ev.map((e) => e.run))];
    const first = ev.filter((e) => e.run === runs[0]);
    return { p, n: first.length, ok: first.filter((e) => e.ok).length, ms: first.reduce((s, e) => s + (e.ms || 0), 0) };
  });
  const coach = ps.map((p) => { const docs = Object.values(S.coach).filter((c) => c && c.pid === p.id && c.shared).sort((a, b) => b.at - a.at); return docs[0] ? { p, c: docs[0] } : null; }).filter(Boolean);
  const html = `<div class="page">
    <div class="head"><div><h1>${t('Study group')}</h1><p>${t('Two separate ranks, never one blended score, so heavy clicking cannot hide weak results. Every number comes from what each of you actually did in the app.')}</p></div>${periodSeg()}</div>
    ${S.mode === 'local' ? `<div class="notice info" style="margin-bottom:18px">${icon('alert')}<div>${t('This is the offline copy: it shows only the profiles used on this laptop. The shared dashboard lives in the online hub.')}</div></div>` : ''}
    <section class="card standings" style="margin-bottom:20px">
      <div class="rank"><h2>${t('Effort')}</h2><div class="how">${t('Focused minutes (max 3 h a day) × misses fixed × active days')}</div>${rr(effort, 'e')}</div>
      <div class="div"></div>
      <div class="rank"><h2>${t('Performance')}</h2><div class="how">${t('First-try accuracy on medium and hard questions × lessons mastered, plus the latest mock')}</div>${rr(perf, 'p')}</div>
    </section>
    ${groupCharts(ps, byPid)}
    <section class="card" style="margin-bottom:20px"><div class="scroll-x">${table}</div>${flagHtml}</section>
    <div class="grid2" style="margin-bottom:20px">
      <section class="card panel chart"><h3>${t('Focused time per day')}</h3><div class="sub">${t('Last 14 days. Idle time never counts.')}</div>
        <div class="legend">${ps.map((p) => `<span><i style="background:${personColor(p)}"></i>${esc(p.name)}</span>`).join('')}</div>
        <div style="position:relative" id="chartwrap">${ch.svg}<div id="tip" class="card" style="position:absolute;pointer-events:none;padding:8px 10px;font-size:12.5px;display:none;min-width:120px"></div></div></section>
      <section class="card panel"><h3>${t('First-try accuracy by topic')}</h3><div class="sub">${t('All time, in percent. Darker is better; hover a cell for the count.')}</div>${heatHtml}</section>
    </div>
    <div class="grid2">
      <section class="card panel"><h3>${t('Weekly group set')}</h3><div class="sub">${t('Same 21 questions for everyone, week {w}. First try only.', { w: wk })}</div>
        <div class="list" style="padding:0">${setRows.map((s) => `<div class="row"><span style="display:flex;gap:10px;align-items:center">${avatar(s.p, 26)}${esc(s.p.name)}</span><span>${s.n ? `<b>${s.ok} / ${s.n}</b> <span class="muted small">${msShort(s.ms)}</span>` : `<span class="muted">${t('not taken yet')}</span>`}</span></div>`).join('')}</div>
        <div class="btns" style="margin-top:12px"><a class="btn" href="#practice">${t('Take this week’s set')}</a></div></section>
      <section class="card panel coachcard"><h3>${t('Coach notes shared with the group')}</h3><div class="sub">${t('Each person chooses whether to share their Claude coach report.')}</div>
        ${coach.length ? coach.map(({ p, c }) => `<div style="border-top:1px solid var(--line);padding-top:10px;margin-top:10px"><div style="display:flex;gap:8px;align-items:center;margin-bottom:6px">${avatar(p, 24)}<b>${esc(p.name)}</b><span class="muted small">${fmtDate(c.at)}</span></div><div class="md">${md(c.text)}</div></div>`).join('') : `<div class="empty" style="padding:14px 0"><b>${t('No shared notes yet')}</b>${t('Run your coach report in My analysis and switch on sharing.')}</div>`}</section>
    </div>
  </div>`;
  return {
    title: t('Group'), ctx: 'D', html, keepScroll: true,
    onData: debounceRender,
    mount(root) {
      const cleanTips = mountTips(root.querySelector('#main'));
      root.querySelector('#main').addEventListener('click', (e) => {
        const b = e.target.closest('[data-period]'); if (b) { period = b.dataset.period; render(); return; }
        const d = e.target.closest('[data-deeppid]'); if (d) writeFeedback(d.dataset.deeppid, null, document.getElementById('admout'), d);
      });
      const wrap = $('#chartwrap'); const tip = $('#tip'); const xh = wrap?.querySelector('#xh');
      wrap?.querySelectorAll('.hit').forEach((h) => {
        const show = () => {
          const i = +h.dataset.i; const d = dayFromKey(ch.days[i]);
          tip.innerHTML = `<b>${fmtDate(d, { weekday: 'short', day: 'numeric', month: 'short' })}</b>${ch.series.map((s) => `<div style="display:flex;justify-content:space-between;gap:12px"><span><i style="display:inline-block;width:10px;height:3px;background:${personColor(s.p)};vertical-align:middle;margin-right:6px"></i>${esc(s.p.name)}</span><b>${s.vals[i]} min</b></div>`).join('')}`;
          tip.style.display = 'block';
          const box = wrap.getBoundingClientRect(); const px = (ch.x(i) / 640) * box.width;
          tip.style.left = `${Math.min(px + 12, box.width - 150)}px`; tip.style.top = '8px';
          xh.setAttribute('x1', ch.x(i)); xh.setAttribute('x2', ch.x(i)); xh.setAttribute('visibility', 'visible');
        };
        h.addEventListener('pointerenter', show); h.addEventListener('pointerdown', show);
      });
      wrap?.addEventListener('pointerleave', () => { tip.style.display = 'none'; xh.setAttribute('visibility', 'hidden'); });
      return cleanTips;
    },
  };
}
let drt = null;
function debounceRender(kind) { if (kind === 'time') return; clearTimeout(drt); drt = setTimeout(() => { if (location.hash.startsWith('#dash')) render(); }, 1500); }

/* ---------- My analysis ---------- */
function coachPrompt(m, p) {
  const topics = Object.entries(m.byTopic).filter(([k]) => C.topics[k]).map(([k, v]) => `${C.topics[k].en}: ${v.ok}/${v.n}`).join('; ');
  const shapes = Object.entries(m.byShape).filter(([k]) => C.shapes[k]).map(([k, v]) => `${C.shapes[k].en}: ${v.ok}/${v.n}`).join('; ');
  const diffs = Object.entries(m.byDiff).map(([k, v]) => `${k}: ${v.ok}/${v.n}`).join('; ');
  const lessons = C.order.map((id) => { const l = m.lessons[id]; return `${C.lessons[id].title.en}: read ${Math.round(l.readMs / 60000)}/${C.lessons[id].min} min, quiz first ${l.firstScore == null ? '-' : Math.round(l.firstScore * 100) + '%'}, best ${l.best == null ? '-' : Math.round(l.best * 100) + '%'}`; }).join('\n');
  const mocks = m.mocks.map((x) => `${x.date}: Quant ${x.quant}${x.total ? `, total ${x.total}` : ''}`).join('; ') || 'none yet';
  const misses = eventsOf(p.id).filter((e) => !e.ok && C.questions[e.q]?.q).slice(-6).map((e) => `- ${C.questions[e.q].q.en.slice(0, 160)} (chose ${LETTERS[e.c]}, correct ${LETTERS[C.questions[e.q].a]}, reason: ${e.et || 'not given'})`).join('\n');
  return `You are a direct, encouraging GMAT Quant coach. ${langLine()}
Student: ${p.name}. Goal: GMAT Focus Quant 85+, first attempt about 6 February 2027, deadline 1 March 2027. Today is ${new Date().toDateString()}.
Data from the last 4 weeks of study in the app:
- Focused time: ${hours(m.focusedMs).toFixed(1)} h, active days ${m.activeDays}/${m.spanDays}, zero-day streak now ${m.zeroStreak}
- First-try accuracy: all ${m.allFirst.ok}/${m.allFirst.n}, medium+hard ${m.mh.ok}/${m.mh.n}
- By topic: ${topics || 'no data'}
- By question shape: ${shapes || 'no data'}
- By difficulty: ${diffs || 'no data'}
- Median time per question ${m.median ? Math.round(m.median / 1000) + 's' : '-'} (target 128 s); rushed wrong answers ${m.rushed}; stuck over 3:30 ${m.stuck}
- Error types: ${JSON.stringify(m.errTypes)}
- Misses fixed within 7 days: ${m.discipline == null ? '-' : Math.round(m.discipline * 100) + '%'}
- Warning flags: ${m.flags.map((f) => f.k).join(', ') || 'none'}
- Official Practice Exams: ${mocks}
Lessons:
${lessons}
Recent misses:
${misses || '- none'}

Write a weekly coach report in at most 250 words with these headings: "What to repeat" (3 numbered items, each tied to the data), "What to study next" (1-2 items), "One habit to fix" (1 item). Be specific and honest: if the data shows skimming, guessing or skipped reviews, say so plainly. No greeting.`;
}

export function meView() {
  const p = me();
  const m = personMetrics(S.pid, period === 'week' ? '4w' : period);
  const m4 = personMetrics(S.pid, '4w');
  const st = myState();
  const weak = weakestTopics(m).slice(0, 3);
  const wk = weekKey();
  const myCoach = Object.entries(S.coach).filter(([, c]) => c && c.pid === S.pid && c.week).sort((a, b) => b[1].at - a[1].at);
  const latest = myCoach[0];
  const cs = claudeState();
  const bars = (obj, names, empty = true) => Object.entries(obj).filter(([k]) => names[k]).sort((a, b) => b[1].n - a[1].n).map(([k, v]) => `<div class="row"><span>${esc(L(names[k]))}</span><span style="display:flex;align-items:center;gap:10px;min-width:150px;justify-content:flex-end"><span class="bar" style="width:80px"><i style="width:${(v.r || 0) * 100}%"></i></span><b style="min-width:42px;text-align:right">${pct(v.r)}</b><span class="muted small" style="min-width:40px">${v.ok}/${v.n}</span></span></div>`).join('') || (empty ? `<div class="note">${t('No answers yet.')}</div>` : '');
  const DIFF = { e: { en: 'Easy', uz: 'Oson', ru: 'Лёгкие' }, m: { en: 'Medium', uz: 'O‘rta', ru: 'Средние' }, h: { en: 'Hard', uz: 'Qiyin', ru: 'Сложные' } };
  const html = `<div class="page">
    <div class="head"><div><h1>${t('My analysis')}</h1><p>${t('Your own numbers in detail. Only first tries count for accuracy.')}</p></div><div class="seg periods" role="group" aria-label="${t('Period')}">${[['4w', t('4 weeks')], ['all', t('All time')]].map(([k, l]) => `<button data-period="${k}" class="${(period === 'all' ? 'all' : '4w') === k ? 'on' : ''}">${l}</button>`).join('')}</div></div>
    <section class="card kpis" style="margin-bottom:20px">
      <div><div class="v">${hours(m.focusedMs).toFixed(1)} h</div><div class="k">${t('Focused time')}</div></div>
      <div><div class="v">${pct(m.allFirst.r)}</div><div class="k">${t('First-try accuracy ({n})', { n: m.allFirst.n })}</div></div>
      <div><div class="v">${m.median ? msShort(m.median) : '—'}</div><div class="k">${t('Median time per question')}</div></div>
      <div><div class="v">${m.discipline == null ? '—' : pct(m.discipline)}</div><div class="k">${t('Misses fixed within 7 days')}</div></div>
    </section>
    ${m.flags.length ? `<section class="card" style="margin-bottom:20px"><div class="flags" style="border-top:0">${m.flags.map((f) => `<div class="flag">${icon('alert')}<span>${esc(flagText(f))}</span></div>`).join('')}</div></section>` : ''}
    ${feedbackSectionHtml(S.pid)}
    <div class="grid2" style="margin-bottom:20px">
      <section class="card panel"><h3>${t('By topic')}</h3><div class="sub">${weak.length ? t('Weakest: {list}', { list: weak.map((w) => L(C.topics[w.tag])).join(', ') }) : t('First-try accuracy per topic.')}</div><div class="list" style="padding:0">${bars(m.byTopic, C.topics)}</div></section>
      <section class="card panel"><h3>${t('By question shape and difficulty')}</h3><div class="sub">${t('Shapes tell you which kinds of questions cost points.')}</div><div class="list" style="padding:0">${bars(m.byShape, C.shapes)}${bars(m.byDiff, DIFF, false)}</div></section>
    </div>
    <div class="grid2" style="margin-bottom:20px">
      <section class="card panel claude coachcard" style="background:var(--claude-bg)">
        <h3 style="display:flex;gap:8px;align-items:center">${icon('chat')}${t('Weekly coach report')}</h3><div class="sub">${t('Claude reads your last 4 weeks and gives 3 things to repeat, what to study next and 1 habit to fix. Run it every Sunday and after each mock.')}</div>
        <div class="md" id="coachout">${latest ? md(latest[1].text) : `<p class="muted">${t('No report yet.')}</p>`}</div>
        ${latest ? `<p class="note" style="margin-top:8px">${t('Written {d}', { d: fmtDateTime(latest[1].at) })}</p>` : ''}
        <div class="btns" style="margin-top:12px">${cs === 'ready' ? `<button class="btn pri sm" data-act="coach">${icon('spark')}${latest && latest[0].endsWith(wk) ? t('Write it again') : t('Write this week’s report')}</button>` : ''}<button class="btn sm${cs === 'ready' ? '' : ' pri'}" data-act="copy-coach">${icon(opensChat() ? 'ext' : 'copy')}${copyLabel()}</button>
        ${latest ? `<label class="small" style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="share" ${latest[1].shared ? 'checked' : ''}>${t('Share with the group')}</label>` : ''}</div>
        ${cs !== 'ready' ? `<div class="md" id="coachpaste" hidden></div><p class="note" style="margin-top:8px">${opensChat() ? t('Opens your own Claude chat in a new tab with your last 4 weeks ready. Paste the answer back here to keep it and share it with the group.') : t('Claude answers in the online hub. Here you can copy the prompt into a Claude chat.')}</p>` : ''}
      </section>
      <section class="card panel"><h3>${t('Official Practice Exams')}</h3><div class="sub">${t('Log the Quant score of each mock. It is the only true score check, so the trend shows on the dashboard.')}</div>
        <div class="list" style="padding:0">${(st.mocks || []).slice().sort((a, b) => (a.date < b.date ? 1 : -1)).map((x) => `<div class="row"><span>${esc(x.date)} · <b>Q${x.quant}</b>${x.total ? ` · ${t('total')} ${x.total}` : ''}${x.note ? ` · <span class="muted">${esc(x.note)}</span>` : ''}</span><button class="btn ghost sm" data-delmock="${esc(x.id)}" aria-label="${t('Delete')}">${icon('trash')}</button></div>`).join('') || `<div class="note">${t('No mocks logged yet. Practice Exam 1 is the baseline: take it cold and timed.')}</div>`}</div>
        <form id="mockform" class="inline-form f4">
          <div class="field" style="margin:0"><label for="mdate">${t('Date')}</label><input class="input" id="mdate" type="date" required value="${new Date().toISOString().slice(0, 10)}"></div>
          <div class="field" style="margin:0"><label for="mq">${t('Quant score')}</label><input class="input" id="mq" type="number" min="60" max="90" required placeholder="60–90"></div>
          <div class="field" style="margin:0"><label for="mt">${t('Total (optional)')}</label><input class="input" id="mt" type="number" min="205" max="805" placeholder="205–805"></div>
          <button class="btn">${t('Add')}</button>
        </form>
      </section>
    </div>
    <section class="card panel datasec" id="data"><h3>${icon('download')}${t('Profile settings and your data')}</h3>
      <div class="sub">${t('Download everything you did here in one file: your progress (it imports back into Quant Desk), every answer and study minute as spreadsheets, all Claude feedback, a summary to continue with any tutor or AI, and the whole course as text. Do it any time you want a copy.')}</div>
      ${S.web ? `<form class="setrow" id="unameform"><label for="myuname">${t('Username')}</label><input class="input" id="myuname" value="${esc(usernameOf(p))}" maxlength="24" autocomplete="off" autocapitalize="none" spellcheck="false" required style="width:auto;min-width:160px"><button class="btn sm">${t('Save')}</button><span class="small muted">${t('What you type to sign in.')}</span></form>
      <div class="setrow"><span class="label">${t('Email')}</span><span>${esc(authEmail() || p.email || '')}</span>${p.emailNext ? `<span class="small muted">${t('Waiting for you to open the link sent to {e}.', { e: esc(p.emailNext) })}</span>` : ''}</div>
      <div class="acct">
        <details class="acctbox"><summary>${icon('key')}${t('Change my password')}</summary>
          <form id="pwchform" class="acctform">
            <div class="field"><label for="curpw">${t('Current password')}</label>${pwBox('curpw', 'current-password')}</div>
            <div class="field"><label for="newpw">${t('New password, 6 or more characters')}</label>${pwBox('newpw', 'new-password')}</div>
            <div class="field"><label for="newpw2">${t('New password again')}</label>${pwBox('newpw2', 'new-password')}</div>
            <div class="btns"><button class="btn sm pri">${t('Save the new password')}</button></div>
            <p class="small" id="pwchmsg" role="status"></p>
            <p class="small muted">${t('Forgot the current one?')} <button type="button" class="linkbtn" data-act="pw-mail">${t('Email me a link instead')}</button> <span id="pwmsg" role="status"></span></p>
          </form></details>
        <details class="acctbox"><summary>${icon('mail')}${t('Change my email')}</summary>
          <form id="emailform" class="acctform">
            <div class="field"><label for="newem">${t('New email')}</label><input class="input" id="newem" type="email" autocomplete="email" autocapitalize="none" spellcheck="false" required></div>
            <div class="field"><label for="empw">${t('Your current password')}</label>${pwBox('empw', 'current-password')}</div>
            <div class="btns"><button class="btn sm pri">${t('Send the confirmation link')}</button></div>
            <p class="small" id="emmsg" role="status"></p>
            <p class="small muted">${t('Firebase sends a link to the new email. The change happens when you open it; then sign in again with your username. Your progress stays.')}</p>
          </form></details>
      </div>` : ''}
      <div class="setrow"><label for="goalh">${t('Weekly study goal')}</label><select class="input" id="goalh">${[4, 5, 6, 7, 8, 10, 12, 15].map((h) => `<option value="${h}"${+(st.goalH || 7) === h ? ' selected' : ''}>${t('{h} hours', { h })}</option>`).join('')}</select></div>
      <div class="btns">
        <button class="btn pri" data-act="dl-me">${icon('download')}${t('Download everything')}</button>
        ${isAdmin() ? `<button class="btn" data-act="dl-all">${icon('users')}${t('Download everyone (admin)')}</button>` : ''}
      </div>
      <div id="dlmsg" class="note" style="margin-top:10px" role="status"></div>
    </section>
    <section class="card panel" id="sync"><h3>${t('Sync between the offline copy and the hub')}</h3>
      <div class="sub">${S.mode === 'hub' ? t('Studied offline on your laptop? Export the file there, then import it here. Nothing is counted twice.') : t('This is the offline copy. Export your progress when you are online and import the file in the hub, so the dashboard counts it. You can also import a file exported from the hub.')}</div>
      <div class="btns">
        <button class="btn" data-act="export">${icon('download')}${S.mode === 'hub' ? t('Export for the offline copy') : t('Export my progress')}</button>
        <label class="btn" for="importfile" style="cursor:pointer">${icon('upload')}${t('Import a progress file')}</label><input type="file" id="importfile" accept=".json,application/json" class="hide">
        <button class="btn ghost" data-act="copy-export">${icon('copy')}${t('Copy as text')}</button>
      </div>
      <details style="margin-top:12px"><summary class="small" style="cursor:pointer">${t('Paste progress text instead')}</summary><textarea class="input" id="pastebox" style="margin-top:8px" placeholder="{&quot;app&quot;:&quot;quant-desk&quot;…}"></textarea><button class="btn sm" data-act="paste-import" style="margin-top:8px">${t('Import pasted text')}</button></details>
      <div id="syncmsg" class="note" style="margin-top:10px"></div>
    </section>
  </div>`;
  return {
    title: t('My analysis'), ctx: 'M', html, keepScroll: true,
    mount(root) {
      const main = root.querySelector('#main');
      main.addEventListener('click', async (e) => {
        const b = e.target.closest('[data-period]'); if (b) { period = b.dataset.period; render(); return; }
        const dm = e.target.closest('[data-delmock]'); if (dm) { patchState({ mocks: (myState().mocks || []).filter((x) => x.id !== dm.dataset.delmock) }, 500); render(); return; }
        const a = e.target.closest('[data-act]'); if (!a) return;
        const act = a.dataset.act;
        if (act === 'coach') {
          const out = $('#coachout'); a.disabled = true; out.innerHTML = `<p class="thinking">${t('Thinking…')}</p>`;
          try {
            const text = await ask(coachPrompt(m4, p), { onText: ({ text: tx }) => { out.textContent = tx; }, tier: 'default' });
            const id = `${S.pid}_${wk}`;
            put('coach', id, { pid: S.pid, week: wk, text, at: Date.now(), shared: S.coach[id]?.shared ?? false, lang: getLang() }, 300);
            render();
          } catch (err) { out.innerHTML = `<p>${esc(errorText(err, t))}</p>`; a.disabled = false; }
        } else if (act === 'copy-coach') {
          toClaude(coachPrompt(m4, p));
          const box = $('#coachpaste');
          if (opensChat() && box) pasteBack(box, (text) => { const id = `${S.pid}_${wk}`; put('coach', id, { pid: S.pid, week: wk, text, at: Date.now(), shared: S.coach[id]?.shared ?? false, lang: getLang() }, 300); render(); });
        } else if (act === 'export') doExport();
        else if (act === 'copy-export') copyText(JSON.stringify(exportFor(S.pid))).then((ok) => toast(ok ? t('Progress copied as text.') : t('Copy did not work here. Select the text by hand.')));
        else if (act === 'dl-me' || act === 'dl-all') {
          const msg = $('#dlmsg'); a.disabled = true; msg.textContent = t('Preparing the file…');
          const pids = act === 'dl-all' ? people().map((x) => x.id) : [S.pid];
          try { const r = await saveExport(pids, act === 'dl-all' ? 'everyone' : (p.name || S.pid)); msg.textContent = r.msg + (r.size ? ` (${(r.size / 1048576).toFixed(1)} MB)` : ''); } catch (err) { msg.textContent = t('Something went wrong while making the file. Try again.'); }
          a.disabled = false;
        }
        else if (act === 'pw-mail') { a.disabled = true; const r = await mailPasswordLink(); a.disabled = false; $('#pwmsg').textContent = r.ok ? t('Sent. Open the email and choose a new password.') : t('That did not work. Check the connection and try again.'); }
        else if (act === 'paste-import') { try { doImport(JSON.parse($('#pastebox').value)); } catch (err) { $('#syncmsg').textContent = t('That text is not a Quant Desk progress file.'); } }
      });
      mountFeedbackSection($('#fb'));
      root.querySelectorAll('[data-eye-for]').forEach((b) => {
        b.addEventListener('mousedown', (e) => e.preventDefault());
        b.addEventListener('click', () => { const f = document.getElementById(b.dataset.eyeFor); const show = f.type === 'password'; f.type = show ? 'text' : 'password'; b.innerHTML = icon(show ? 'eyeOff' : 'eye'); b.setAttribute('aria-pressed', String(show)); b.setAttribute('aria-label', show ? t('Hide password') : t('Show password')); });
      });
      const say = (id, msg, ok) => { const el = $(id); if (el) { el.textContent = msg; el.classList.toggle('okmsg', !!ok); el.classList.toggle('badmsg', !ok); } };
      const why = (w) => ({ pw: t('The current password is not right.'), short: t('The new password needs 6 or more characters.'), wait: t('Too many tries. Wait a few minutes, then try again.'), net: t('No connection. Check the internet and try again.'), email: t('That does not look like an email address.'), same: t('That is already your email.'), used: t('That email already belongs to another account.'), again: t('Sign out, sign in again, then try once more.') }[w] || t('That did not work. Try again in a minute.'));
      $('#pwchform')?.addEventListener('submit', async (e) => {
        e.preventDefault(); const f = e.target;
        const a = $('#newpw').value, b2 = $('#newpw2').value;
        if (a !== b2) { say('#pwchmsg', t('The two new passwords are different.')); return; }
        const btn = f.querySelector('.btns button'); btn.disabled = true;
        const r = await changePassword($('#curpw').value, a); btn.disabled = false;
        if (r.ok) { f.reset(); say('#pwchmsg', t('Password changed. Use the new one next time you sign in.'), true); } else say('#pwchmsg', why(r.why));
      });
      $('#emailform')?.addEventListener('submit', async (e) => {
        e.preventDefault(); const f = e.target; const btn = f.querySelector('.btns button'); btn.disabled = true;
        const r = await changeEmail($('#newem').value, $('#empw').value); btn.disabled = false;
        if (r.ok) { f.reset(); say('#emmsg', t('Sent. Open the link in {e} to finish. Until then everything works as before.', { e: r.email }), true); } else say('#emmsg', why(r.why));
      });
      $('#unameform')?.addEventListener('submit', async (e) => {
        e.preventDefault(); const btn = e.target.querySelector('button'); btn.disabled = true;
        const r = await changeUsername(S.pid, $('#myuname').value); btn.disabled = false;
        if (r.ok) { if (!r.same) toast(t('Saved. Next time sign in as {u}.', { u: usernameOf(S.profiles[S.pid]) })); render(); } else toast(unameError(r.why));
      });
      $('#goalh')?.addEventListener('change', (e) => { patchState({ goalH: +e.target.value }, 500); toast(t('Weekly goal saved.')); });
      if (app.param === 'data' || app.param === 'fb') setTimeout(() => document.getElementById(app.param)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
      $('#share')?.addEventListener('change', (e) => { const [id, c] = latest; put('coach', id, { ...c, shared: e.target.checked }, 300); toast(e.target.checked ? t('Shared with the group.') : t('Now private.')); });
      $('#mockform').addEventListener('submit', (e) => {
        e.preventDefault();
        const q = +$('#mq').value; if (q < 60 || q > 90) return;
        const tot = +$('#mt').value || null;
        patchState({ mocks: [...(myState().mocks || []), { id: uid(6), date: $('#mdate').value, quant: q, total: tot }] }, 500);
        render();
      });
      $('#importfile').addEventListener('change', async (e) => {
        const f = e.target.files[0]; if (!f) return;
        try { doImport(JSON.parse(await f.text())); } catch (err) { $('#syncmsg').textContent = t('That file is not a Quant Desk progress file.'); }
        e.target.value = '';
      });
    },
  };
}

function validateEvent(e) {
  // answers are re-checked against the answer key, so an edited file cannot add fake right answers
  const q = C.questions[e.q];
  if (q && typeof e.c === 'number' && e.s !== 'card' && e.s !== 'video') return { ...e, ok: e.c === q.a ? 1 : 0 };
  return e;
}
function doImport(obj) {
  const msg = $('#syncmsg');
  try {
    if (!obj || obj.app !== 'quant-desk') throw new Error('bad');
    // the admin may bring in anyone's file (moving data to a new copy); everyone else only their own
    if (obj.pid !== S.pid && !isAdmin()) { msg.textContent = t('This file belongs to {name}. Sign in as {name} to import it.', { name: obj.profile?.name || obj.pid }); return; }
    const r = importData(obj, validateEvent);
    msg.textContent = r.added ? t('Imported {n} new answers and study time. Already-imported items were skipped.', { n: r.added }) : r.docs ? t('Imported study time and lesson places. Already-imported items were skipped.') : t('Nothing new in this file: it was already imported.');
    toast(t('Import finished.'));
  } catch (e) { msg.textContent = t('That file is not a Quant Desk progress file.'); }
}
async function doExport() {
  const data = JSON.stringify(exportFor(S.pid));
  const name = `quant-desk-${(me()?.name || S.pid).replace(/[^\w-]+/g, '')}-${dayKey()}.json`;
  const msg = $('#syncmsg');
  if (S.mode === 'hub' && !S.web) {
    const dl = globalThis.claude?.use ? await claude.use('downloads') : null;
    if (!dl) { msg.textContent = t('Saving files is not available here. Use “Copy as text” and paste it into the offline copy.'); return; }
    try { await dl.save({ filename: name, data }); msg.textContent = t('Saved {f}.', { f: name }); } catch (e) { msg.textContent = e?.code === 'declined' ? t('Saving was cancelled.') : t('Saving did not work here. Use “Copy as text” instead.'); }
    return;
  }
  const blob = new Blob([data], { type: 'application/json' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  msg.textContent = t('Saved {f} to your downloads folder. Import it in the hub when you are online.', { f: name });
}
