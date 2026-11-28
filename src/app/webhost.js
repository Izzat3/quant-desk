// Own-address copy of Quant Desk (QD_MODE 'web', e.g. on GitHub Pages): the same shared data as the hub, kept in a
// Firebase Firestore database. Firestore's web API is the one the hub's db already speaks (collection, doc, set,
// delete, onSnapshot), so store.initHub runs on it unchanged.
// Sign-in is Firebase Authentication with each person's own email and password (accounts made by the admin in the
// Firebase console, sign-ups turned off). Emails are never in the site's files: on first sign-in a person picks their
// profile, and the profile keeps their email (readable only by signed-in members). firestore.rules guards writes.
import { S, initHub } from './store.js';

let auth = null, fdb = null;
const people = () => globalThis.QD_PEOPLE || [];
const norm = (e) => String(e || '').trim().toLowerCase();
export const isWeb = () => globalThis.QD_MODE === 'web';
export const authEmail = () => auth?.currentUser?.email || '';

const pidOfEmail = (email) => Object.values(S.profiles).find((p) => p && p.email && norm(p.email) === norm(email))?.id || null;

export async function initWeb() {
  S.web = true; S.mode = 'web'; S.loaded = true; S.status = 'local';
  const cfg = globalThis.QD_FIREBASE;
  if (!cfg || !globalThis.firebase) { S.webMissing = true; return; }
  firebase.initializeApp(cfg);
  auth = firebase.auth(); fdb = firebase.firestore();
  const user = await new Promise((resolve) => { const off = auth.onAuthStateChanged((u) => { off(); resolve(u); }); });
  if (user) await afterAuth(user.email);
}

async function afterAuth(email) {
  if (S.mode !== 'hub') { await initHub(fdb); S.mode = 'hub'; }
  const pid = pidOfEmail(email);
  if (pid) { S.pid = pid; S.needClaim = false; return pid; }
  S.needClaim = true; return null;
}

// resolves { ok, pid } once Firebase accepts the email and password; pid is null until the person picks their profile
export async function webSignIn(email, pw) {
  if (!auth) return { ok: false, why: 'setup' };
  try { await auth.signInWithEmailAndPassword(norm(email), pw); } catch (e) {
    const c = e && e.code;
    return { ok: false, why: c === 'auth/too-many-requests' ? 'wait' : c === 'auth/network-request-failed' ? 'net' : c === 'auth/invalid-email' ? 'email' : 'nope' };
  }
  return { ok: true, pid: await afterAuth(auth.currentUser.email) };
}

// first sign-in: link this email to a profile that nobody has linked yet. The write goes straight to Firestore and is
// awaited, so a profile the rules refuse (the admin's, or one just taken) is never opened.
// the built-in people plus any the admin added on the site, minus removed ones and ones already linked to an email
const allPeople = () => {
  const out = new Map(people().map((p) => [p.id, { ...p, ...(S.profiles[p.id] || {}) }]));
  for (const [id, p] of Object.entries(S.profiles)) if (p && !out.has(id)) out.set(id, { ...p, id });
  return [...out.values()].filter((p) => !p.removed).sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
};
export const freeProfiles = () => allPeople().filter((p) => !p.email);
export async function claimProfile(pid) {
  const base = allPeople().find((x) => x.id === pid); if (!base || !fdb) return { ok: false, why: 'gone' };
  const cur = S.profiles[pid];
  if (cur?.email && norm(cur.email) !== norm(authEmail())) return { ok: false, why: 'taken' };
  const doc = { ...(cur || { id: base.id, name: base.name, color: base.color, role: base.role, order: base.order, created: Date.now() }), email: norm(authEmail()) };
  try { await fdb.collection('profiles').doc(pid).set(doc); } catch (e) {
    return { ok: false, why: e?.code === 'permission-denied' ? (base.role === 'admin' ? 'admin' : 'taken') : 'net' };
  }
  S.profiles[pid] = doc; S.pid = pid; S.needClaim = false;
  return { ok: true };
}

export async function webResetPassword(email) {
  if (!auth) return { ok: false, why: 'setup' };
  try { await auth.sendPasswordResetEmail(norm(email)); return { ok: true }; } catch (e) { return { ok: false, why: e?.code === 'auth/invalid-email' ? 'email' : 'net' }; }
}

export async function webSignOut() {
  try { await auth?.signOut(); } catch (e) { /* signed out anyway */ }
  location.hash = ''; location.reload();
}
