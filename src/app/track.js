import { addTime } from './store.js';

// Focused time: counts only while the page is visible and there was input in the last 2 minutes.
const IDLE_MS = 120000;
const TICK = 5000;
let ctx = null;
let lastInput = Date.now();
let lastTick = Date.now();
let started = false;
const listeners = new Set();

export function setContext(c) { tick(); ctx = c; }
export function getContext() { return ctx; }
export function onTick(fn) { listeners.add(fn); return () => listeners.delete(fn); }
export const activeNow = () => document.visibilityState === 'visible' && Date.now() - lastInput < IDLE_MS;

function tick() {
  const now = Date.now();
  const dt = Math.min(now - lastTick, TICK * 3);
  lastTick = now;
  if (ctx && document.visibilityState === 'visible' && now - lastInput < IDLE_MS) {
    addTime(ctx, dt);
    listeners.forEach((fn) => fn(ctx, dt));
  }
}
export function startTracking() {
  if (started) return; started = true;
  const mark = () => { lastInput = Date.now(); };
  ['pointerdown', 'pointermove', 'keydown', 'wheel', 'scroll', 'touchstart'].forEach((ev) => window.addEventListener(ev, mark, { passive: true, capture: true }));
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') { lastTick = Date.now(); mark(); } else tick(); });
  setInterval(tick, TICK);
}
