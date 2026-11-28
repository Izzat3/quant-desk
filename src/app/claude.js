import { getLang, t } from './i18n.js';
import { copyText, toast } from './util.js';

// Claude runs on the viewer's own claude.ai account through the `sample` capability.
let sample = null;
let state = 'unknown'; // unknown | ready | none | denied
const waiters = new Set();
export function initClaude() {
  if (!(globalThis.claude && typeof claude.use === 'function')) { state = 'none'; return; }
  claude.use('sample').then((s) => { sample = s; state = s ? 'ready' : 'none'; waiters.forEach((f) => f()); }).catch(() => { state = 'none'; waiters.forEach((f) => f()); });
}
export const claudeState = () => state;

// Without the hub's built-in Claude: on the own-address copy (a normal website) one button copies the prompt and opens
// the person's own Claude chat in a new tab with it filled in; elsewhere (offline copy) it only copies.
const CHAT = 'https://claude.ai/new';
export const opensChat = () => globalThis.QD_MODE === 'web';
export const copyLabel = () => (opensChat() ? t('Ask in my Claude') : t('Copy prompt'));
function copyNow(text) {
  // synchronous, so it still counts as part of the click and the page keeps focus before the new tab opens
  try {
    const ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select(); const ok = document.execCommand('copy'); ta.remove(); return ok;
  } catch (e) { return false; }
}
export function toClaude(prompt) {
  if (!opensChat()) {
    copyText(prompt).then((ok) => toast(ok ? t('Prompt copied. Paste it into a Claude chat.') : t('Copy did not work here. Select the text by hand.')));
    return;
  }
  const copied = copyNow(prompt);
  if (!copied) navigator.clipboard?.writeText(prompt).catch(() => {});
  const q = encodeURIComponent(prompt);
  const w = window.open(q.length <= 6000 ? `${CHAT}?q=${q}` : CHAT, '_blank');
  if (w) { try { w.opener = null; } catch (e) { /* fine */ } }
  toast(w ? t('Your Claude opened in a new tab. If the message box is empty, paste (Ctrl+V, or press and hold on a phone) and send.')
    : t('Copied. Open claude.ai, paste it into a new chat and send.'), 7000);
}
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
