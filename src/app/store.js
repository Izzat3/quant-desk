import { ls, uid, dayKey } from './util.js';

const PREFIX = 'qd1/';
export const COLS = ['profiles', 'ev', 'state', 'coach'];

export const S = {
  mode: 'local',
  dev: null,
  profiles: {}, ev: {}, state: {}, coach: {},
  loaded: false,
  readOnly: false,
  status: 'local', // local | loading | synced | saving | offline | error | readonly
  statusAt: 0,
  pid: null,
  uidClaude: null,
};

const subs = new Set();
export const onChange = (fn) => { subs.add(fn); return () => subs.delete(fn); };
let notifyTimer = null;
export function notify(kind = 'data') {
  if (notifyTimer) return;
  notifyTimer = setTimeout(() => { notifyTimer = null; subs.forEach((fn) => { try { fn(kind); } catch (e) { console.error(e); } }); }, 30);
}
function setStatus(st) { S.status = st; S.statusAt = Date.now(); notify('status'); }

/* ---------- adapters ---------- */
let db = null;
const dirty = new Map(); // path -> {data, timer, inflight, retried}

function localSave(col, id, data) { ls.set(`${PREFIX}${col}/${id}`, data); }
function localDel(col, id) { ls.del(`${PREFIX}${col}/${id}`); }

async function hubSave(col, id, data, attempt = 0) {
  try {
    await db.collection(col).doc(id).set(data);
  } catch (e) {
    const code = e && e.code;
    if (code === 'invalid_argument') { S.readOnly = true; setStatus('readonly'); throw e; }
    if (code === 'quota_exceeded') { setStatus('error'); throw e; }
    if ((code === 'unavailable' || !code) && attempt === 0) {
      await new Promise((r) => setTimeout(r, 600 + Math.random() * 1400));
      return hubSave(col, id, data, 1);
    }
    setStatus('offline');
    throw e;
  }
}

function schedule(col, id, delay) {
  const path = `${col}/${id}`;
  let d = dirty.get(path);
  if (!d) { d = { col, id, timer: null, inflight: null }; dirty.set(path, d); }
  // never push an earlier deadline later: frequent time ticks must not starve a pending answer
  const due = Date.now() + delay;
  if (!(d.timer && d.due <= due)) { clearTimeout(d.timer); d.due = due; d.timer = setTimeout(() => flushOne(path), delay); }
  if (S.mode === 'hub' && S.status !== 'readonly') setStatus('saving');
}

async function flushOne(path) {
  const d = dirty.get(path);
  if (!d) return;
  clearTimeout(d.timer); d.timer = null; d.due = 0;
  const data = S[d.col][d.id];
  if (S.mode === 'local') {
    if (data === undefined) localDel(d.col, d.id); else localSave(d.col, d.id, data);
    dirty.delete(path); return;
  }
  if (S.readOnly) { dirty.delete(path); return; }
  if (d.inflight) { d.again = true; return; }
  d.inflight = (async () => {
    try {
      if (data === undefined) await db.collection(d.col).doc(d.id).delete();
      else await hubSave(d.col, d.id, JSON.parse(JSON.stringify(data)));
    } catch (e) { console.warn('save failed', path, e && e.code); }
  })();
  await d.inflight;
  d.inflight = null;
  if (d.again) { d.again = false; return flushOne(path); }
  dirty.delete(path);
  if (!dirty.size && S.status === 'saving') setStatus('synced');
}

export async function flushAll() { await Promise.all([...dirty.keys()].map(flushOne)); }

/* ---------- public writes ---------- */
export function put(col, id, data, delay = 1200) { S[col][id] = data; schedule(col, id, delay); notify(); }
export function remove(col, id) { delete S[col][id]; schedule(col, id, 50); notify(); }

export const evDocId = (pid, ts = Date.now()) => `${pid}_${dayKey(ts)}_${S.dev}`;
function todayDoc(pid) {
  const id = evDocId(pid);
  let d = S.ev[id];
  if (!d) { d = { pid, day: dayKey(), dev: S.dev, e: [], t: {} }; S.ev[id] = d; }
  return [id, d];
}
export function addEvent(ev) {
  if (!S.pid) return null;
  const [id, d] = todayDoc(S.pid);
  const e = { i: uid(8), ts: Date.now(), ...ev };
  d.e = [...d.e, e];
  S.ev[id] = { ...d };
  schedule('ev', id, 900); notify();
  return e;
}
export function patchEvent(eid, patch) {
  for (const [id, d] of Object.entries(S.ev)) {
    if (!d || d.pid !== S.pid || d.dev !== S.dev) continue;
    const k = d.e.findIndex((x) => x.i === eid);
    if (k >= 0) { const e = [...d.e]; e[k] = { ...e[k], ...patch }; S.ev[id] = { ...d, e }; schedule('ev', id, 900); notify(); return true; }
  }
  return false;
}
export function addTime(ctx, ms) {
  if (!S.pid || ms <= 0) return;
  const [id, d] = todayDoc(S.pid);
  const t = { ...d.t, [ctx]: (d.t[ctx] || 0) + Math.round(ms) };
  S.ev[id] = { ...d, t };
  schedule('ev', id, S.mode === 'hub' ? 15000 : 3000);
  notify('time');
}
export function myState() { return S.state[S.pid] || {}; }
export function patchState(patch, delay = 2500) {
  if (!S.pid) return;
  const cur = S.state[S.pid] || {};
  put('state', S.pid, { ...cur, ...patch, at: Date.now() }, delay);
}

/* ---------- init ---------- */
export async function initLocal(seedProfiles) {
  S.mode = 'local';
  S.dev = ls.get('qd1:dev') || (() => { const d = 'off-' + uid(6); ls.set('qd1:dev', d); return d; })();
  for (const k of ls.keys(PREFIX)) {
    const [, col, id] = k.match(/^qd1\/([^/]+)\/(.+)$/) || [];
    if (col && S[col] && typeof S[col] === 'object') S[col][id] = ls.get(k);
  }
  if (!Object.keys(S.profiles).length && seedProfiles) {
    for (const p of seedProfiles) { S.profiles[p.id] = { ...p }; localSave('profiles', p.id, S.profiles[p.id]); }
  }
  S.loaded = true; setStatus('local');
}

export async function initHub(dbNs) {
  db = dbNs; S.mode = 'hub';
  S.dev = ls.get('qd1:dev-hub') || (() => { const d = 'hub-' + uid(6); ls.set('qd1:dev-hub', d); return d; })();
  setStatus('loading');
  let firstCount = 0;
  const seen = new Set();
  // after 10 s: if every collection answered at least from cache, show what we have; otherwise say the hub is unreachable
  const timer = setTimeout(() => { if (!S.loaded) { S.loaded = true; setStatus(seen.size === COLS.length ? 'synced' : 'offline'); notify(); } }, 10000);
  await new Promise((resolve) => {
    let resolved = false;
    const done = () => { if (!resolved) { resolved = true; resolve(); } };
    for (const col of COLS) {
      let first = true;
      db.collection(col).onSnapshot((snap) => {
        seen.add(col);
        for (const ch of snap.docChanges()) {
          const id = ch.doc.id;
          if (dirty.has(`${col}/${id}`)) continue;
          if (ch.type === 'removed') delete S[col][id];
          else S[col][id] = JSON.parse(JSON.stringify(ch.doc.data()));
        }
        if (first && !snap.metadata.fromCache) { first = false; firstCount++; if (firstCount === COLS.length) { clearTimeout(timer); S.loaded = true; setStatus('synced'); done(); } }
        else if (first && snap.metadata.fromCache && !S.loaded) { /* wait for server */ }
        notify();
      }, (err) => {
        console.warn('listener', col, err && err.code);
        if (first) { first = false; firstCount++; if (firstCount === COLS.length) { clearTimeout(timer); S.loaded = true; done(); } }
        setStatus('offline'); notify();
      });
    }
    setTimeout(done, 10000);
  });
}

/* ---------- export / import ---------- */
export function exportFor(pid) {
  const docs = { ev: {}, state: {}, coach: {} };
  for (const [id, d] of Object.entries(S.ev)) if (d && d.pid === pid) docs.ev[id] = d;
  if (S.state[pid]) docs.state[pid] = S.state[pid];
  for (const [id, d] of Object.entries(S.coach)) if (d && d.pid === pid) docs.coach[id] = d;
  return { app: 'quant-desk', v: 1, from: S.mode, exportedAt: Date.now(), pid, profile: S.profiles[pid] || null, docs };
}
export function importData(obj, validateEvent) {
  if (!obj || obj.app !== 'quant-desk' || !obj.docs) throw new Error('bad_file');
  const pid = obj.pid;
  let added = 0, docs = 0;
  // the own-address copy signs in with Firebase, so a hub profile's password hash and Claude link are left behind
  const prof = obj.profile && S.web ? (({ salt, hash, linked, ...rest }) => rest)(obj.profile) : obj.profile;
  if (prof && !S.profiles[pid]) put('profiles', pid, prof, 300);
  for (const [id, d] of Object.entries(obj.docs.ev || {})) {
    if (!d || d.pid !== pid || !Array.isArray(d.e)) continue;
    const cur = S.ev[id];
    const seen = new Set((cur?.e || []).map((x) => x.i));
    const incoming = d.e.filter((x) => x && x.i && !seen.has(x.i)).map((x) => (validateEvent ? validateEvent(x) : x)).filter(Boolean);
    const t = { ...(cur?.t || {}) };
    for (const [k, v] of Object.entries(d.t || {})) t[k] = Math.max(t[k] || 0, +v || 0);
    const changed = incoming.length || JSON.stringify(t) !== JSON.stringify(cur?.t || {});
    if (!changed) continue;
    added += incoming.length; docs++;
    put('ev', id, { pid, day: d.day, dev: d.dev, e: [...(cur?.e || []), ...incoming].sort((a, b) => a.ts - b.ts), t }, 400 + docs * 250);
  }
  const st = obj.docs.state?.[pid];
  if (st) {
    const cur = S.state[pid] || {};
    const mocks = [...(cur.mocks || [])];
    for (const m of st.mocks || []) if (!mocks.some((x) => x.id === m.id)) mocks.push(m);
    const lessonPos = { ...(cur.lessonPos || {}) };
    for (const [k, v] of Object.entries(st.lessonPos || {})) { const c = lessonPos[k]; if (!c || (v?.at || 0) > (c.at || 0)) lessonPos[k] = v; }
    const newer = (st.at || 0) > (cur.at || 0);
    const guideSeen = cur.guideSeen || st.guideSeen;
    put('state', pid, { ...cur, ...(newer ? { last: st.last } : {}), ...(guideSeen ? { guideSeen } : {}), mocks, lessonPos, at: Math.max(st.at || 0, cur.at || 0) }, 600);
  }
  for (const [id, c] of Object.entries(obj.docs.coach || {})) {
    if (!c || c.pid !== pid) continue;
    if (!S.coach[id] || (S.coach[id].at || 0) < (c.at || 0)) put('coach', id, c, 800);
  }
  return { pid, added, docs };
}

export function resetProgress(pid) {
  for (const [id, d] of Object.entries(S.ev)) if (d && d.pid === pid) remove('ev', id);
  for (const [id, d] of Object.entries(S.coach)) if (d && d.pid === pid) remove('coach', id);
  if (S.state[pid]) remove('state', pid);
}

window.addEventListener('pagehide', () => { flushAll(); });
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flushAll(); });
