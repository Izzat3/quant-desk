import { T } from './meta.js';
export { T };
export const h = (en, uz, ru) => ({ k: 'h', t: T(en, uz, ru) });
export const p = (en, uz, ru) => ({ k: 'p', t: T(en, uz, ru) });
export const why = (en, uz, ru) => ({ k: 'why', t: T(en, uz, ru) });
export const trap = (en, uz, ru) => ({ k: 'trap', t: T(en, uz, ru) });
export const tip = (en, uz, ru) => ({ k: 'tip', t: T(en, uz, ru) });
export const f = (t, label) => ({ k: 'f', t: typeof t === 'string' ? T(t, t, t) : t, label });
export const ex = (o) => ({ k: 'ex', ...o });
export const Q = (o) => o;
export const card = (f, b) => ({ f, b });
// same text in all languages (math only)
export const M = (s) => T(s, s, s);
