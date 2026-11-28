import { getLang } from './i18n.js';

// Claude runs on the viewer's own claude.ai account through the `sample` capability.
let sample = null;
let state = 'unknown'; // unknown | ready | none | denied
const waiters = new Set();
export function initClaude() {
  if (!(globalThis.claude && typeof claude.use === 'function')) { state = 'none'; return; }
  claude.use('sample').then((s) => { sample = s; state = s ? 'ready' : 'none'; waiters.forEach((f) => f()); }).catch(() => { state = 'none'; waiters.forEach((f) => f()); });
}
export const claudeState = () => state;
export const onClaude = (fn) => { waiters.add(fn); return () => waiters.delete(fn); };
export const LANG_NAME = { en: 'English', uz: 'Uzbek (Latin script)', ru: 'Russian' };
export const langLine = () => `Answer in ${LANG_NAME[getLang()]}. Keep GMAT math terms in English in brackets the first time you use them, for example "maxraj (denominator)". Write math in LaTeX between $...$.`;

export async function ask(prompt, { onText, signal, tier = 'default', json = false } = {}) {
  if (state !== 'ready') throw { code: 'unavailable' };
  try {
    if (json) return await sample.json(prompt, { modelTier: tier, signal });
    const r = await sample(prompt, { onText, signal, modelTier: tier, cache: false });
    return r.text;
  } catch (e) {
    if (e && (e.code === 'not_granted' || e.code === 'sampling_disabled')) state = 'denied';
    throw e;
  }
}
export function errorText(e, t) {
  const c = e && e.code;
  if (c === 'rate_limited') return t('Your Claude usage limit is reached for now. Try again later.');
  if (c === 'not_granted' || c === 'sampling_disabled') return t('Claude is turned off for this page. You can still copy the prompt and paste it into a Claude chat.');
  if (c === 'aborted' || c === 'AbortError') return t('Stopped.');
  if (c === 'invalid_json') return t('Claude’s answer could not be read. Try again.');
  return t('Claude could not answer right now. Try again in a minute.');
}
