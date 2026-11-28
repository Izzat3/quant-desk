// Own-address copy of Quant Desk (QD_MODE 'web', e.g. on GitHub Pages): the same shared data as the hub, kept in a
// Firebase Firestore database. Firestore's web API is the one the hub's db already speaks (collection, doc, set,
// delete, onSnapshot), so store.initHub runs on it unchanged. Sign-in is Firebase Authentication, one user per
// person, created by the admin in the Firebase console (sign-ups turned off there); firestore.rules guards writes.
import { S, initHub, put } from './store.js';

let auth = null, fdb = null;
const people = () => globalThis.QD_PEOPLE || [];
export const isWeb = () => globalThis.QD_MODE === 'web';
export const pidOfEmail = (email) => people().find((p) => p.email.toLowerCase() === String(email || '').toLowerCase())?.id || null;

// show the people to choose from before anyone has signed in (names and colours only: no secrets here)
function loginOnly() {
  S.mode = 'web';
  for (const p of people()) S.profiles[p.id] = { id: p.id, name: p.name, color: p.color, role: p.role, order: p.order };
  S.loaded = true; S.status = 'local';
}

export async function initWeb() {
  S.web = true;
  const cfg = globalThis.QD_FIREBASE;
  if (!cfg || !globalThis.firebase) { loginOnly(); S.webMissing = true; return; }
  firebase.initializeApp(cfg);
  auth = firebase.auth(); fdb = firebase.firestore();
  const user = await new Promise((resolve) => { const off = auth.onAuthStateChanged((u) => { off(); resolve(u); }); });
  const pid = user ? pidOfEmail(user.email) : null;
  if (!pid) { loginOnly(); return; }
  await initHub(fdb); S.mode = 'hub';
  ensureProfile(pid);
  S.pid = pid;
}

function ensureProfile(pid) {
  const p = people().find((x) => x.id === pid);
  if (p && !S.profiles[pid]) put('profiles', pid, { id: p.id, name: p.name, color: p.color, role: p.role, order: p.order, created: Date.now() }, 300);
}

// resolves true when Firebase accepts this person's password; the shared data then loads
export async function webSignIn(pid, pw) {
  const p = people().find((x) => x.id === pid);
  if (!p || !auth) return { ok: false, why: auth ? 'nope' : 'setup' };
  try { await auth.signInWithEmailAndPassword(p.email, pw); } catch (e) {
    const c = e && e.code;
    return { ok: false, why: c === 'auth/too-many-requests' ? 'wait' : c === 'auth/network-request-failed' ? 'net' : 'nope' };
  }
  if (S.mode !== 'hub') {
    for (const k of Object.keys(S.profiles)) delete S.profiles[k]; // the login list; the real profiles come from the database
    await initHub(fdb); S.mode = 'hub';
  }
  ensureProfile(pid);
  return { ok: true };
}

export async function webSignOut() {
  try { await auth?.signOut(); } catch (e) { /* signed out anyway */ }
  location.hash = ''; location.reload();
}
