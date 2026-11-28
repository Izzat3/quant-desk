// Own-address copy of Quant Desk (QD_MODE 'web', e.g. on GitHub Pages): the same shared data as the hub, kept in a
// Firebase Firestore database. Firestore's web API is the one the hub's db already speaks (collection, doc, set,
// delete, onSnapshot), so store.initHub runs on it unchanged.
// Sign-in is Firebase Authentication with each person's own email and password (accounts made by the admin in the
// Firebase console, sign-ups turned off). People type a short username: logins/<username> = { email, pid } turns it
// into the email (one document at a time, never listed). The username starts as the profile id (izzat, sardor, ...);
// the admin (admin panel) or the person (My analysis > Profile settings) can change it. Emails are never in the site's
// files: the admin types each person's email once in the admin panel. firestore.rules guards writes.
import { S, initHub, put } from './store.js';

let auth = null, fdb = null;
const people = () => globalThis.QD_PEOPLE || [];
const norm = (e) => String(e || '').trim().toLowerCase();
export const isWeb = () => globalThis.QD_MODE === 'web';
export const authEmail = () => auth?.currentUser?.email || '';
export const validEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(norm(e));
// usernames: 2 to 24 small letters, digits, dots, dashes or underscores, starting with a letter or digit
const UNAME = /^[a-z0-9][a-z0-9._-]{1,23}$/;
export const validUsername = (u) => UNAME.test(norm(u));
export const usernameOf = (p) => (p && (p.username || p.id)) || '';

const pidOfEmail = (email) => Object.values(S.profiles).find((p) => p && p.email && norm(p.email) === norm(email))?.id || null;
const baseDoc = (p) => ({ id: p.id, name: p.name, color: p.color, role: p.role, order: p.order, created: Date.now() });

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
  const pid = pidOfEmail(email) || await finishEmailChange(email);
  if (!pid) { S.needClaim = true; return null; }
  S.pid = pid; S.needClaim = false;
  saveLogin(pid, email).catch(() => { /* next sign-in tries again */ });
  seedPeople(pid);
  return pid;
}
// the admin's visit puts every built-in person in the database, so the admin panel can link their emails
function seedPeople(pid) {
  if (S.profiles[pid]?.role === 'admin') for (const p of people()) if (!S.profiles[p.id]) put('profiles', p.id, baseDoc(p), 300);
}

// username -> email (and the new email of a change in progress); an email typed in full is used as it is
async function lookup(login) {
  const v = norm(login);
  if (v.includes('@')) return { email: v };
  if (!UNAME.test(v)) return null;
  const snap = await fdb.collection('logins').doc(v).get();
  const d = snap.exists ? snap.data() : null;
  return d && d.email ? { email: norm(d.email), next: d.next ? norm(d.next) : null } : null;
}
async function emailOf(login) { return (await lookup(login))?.email || null; }
async function saveLogin(pid, email) {
  const u = usernameOf({ ...S.profiles[pid], id: pid }); if (!UNAME.test(u)) return;
  const ref = fdb.collection('logins').doc(u);
  const cur = await ref.get();
  if (cur.exists && (cur.data()?.pid !== pid || norm(cur.data()?.email) === norm(email))) return;
  await ref.set({ email: norm(email), pid });
}
// someone else already uses this username (or has it as their starting username)
const usedBy = (u, pid) => allPeople().find((q) => q.id !== pid && usernameOf(q) === u)?.id || null;

// change a person's username (the admin for anyone, a person for themselves); the rules refuse a name someone has
export async function changeUsername(pid, raw) {
  const u = norm(raw);
  if (!UNAME.test(u)) return { ok: false, why: 'format' };
  const p = allPeople().find((x) => x.id === pid); if (!p) return { ok: false, why: 'gone' };
  const old = usernameOf(p);
  if (u === old) return { ok: true, same: true };
  if (usedBy(u, pid)) return { ok: false, why: 'taken' };
  const ref = fdb.collection('logins').doc(u);
  try {
    const cur = await ref.get();
    if (cur.exists && cur.data()?.pid !== pid) return { ok: false, why: 'taken' };
    if (p.email) await ref.set({ email: norm(p.email), pid });
  } catch (e) { return { ok: false, why: e?.code === 'permission-denied' ? 'taken' : 'net' }; }
  put('profiles', pid, { ...(S.profiles[pid] || { ...baseDoc(p) }), username: u }, 50);
  if (p.email) {
    const oldRef = fdb.collection('logins').doc(old);
    oldRef.get().then((s) => (s.exists && s.data()?.pid === pid ? oldRef.delete() : null)).catch(() => { /* left behind: it still points to this person */ });
  }
  return { ok: true };
}
// ---------- your own account: password and email
const authWhy = (e) => {
  const c = e && e.code;
  if (['auth/wrong-password', 'auth/invalid-credential', 'auth/invalid-login-credentials', 'auth/user-not-found'].includes(c)) return 'pw';
  return { 'auth/too-many-requests': 'wait', 'auth/network-request-failed': 'net', 'auth/weak-password': 'short', 'auth/email-already-in-use': 'used', 'auth/invalid-email': 'email', 'auth/requires-recent-login': 'again' }[c] || 'other';
};
// Firebase asks for the current password again before it changes a password or an email
async function confirmPassword(pw) {
  const u = auth?.currentUser; if (!u) throw { code: 'auth/requires-recent-login' };
  await u.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(u.email, pw));
  return u;
}
export async function changePassword(current, next) {
  if (String(next || '').length < 6) return { ok: false, why: 'short' };
  try { const u = await confirmPassword(current); await u.updatePassword(next); return { ok: true }; } catch (e) { return { ok: false, why: authWhy(e) }; }
}
// A new email takes effect when the person opens the link Firebase sends to it. The profile and the username remember
// the new address first (emailNext, next), so the first sign-in after the link moves them over (finishEmailChange).
export async function changeEmail(newEmail, pw) {
  const e = norm(newEmail);
  if (!validEmail(e)) return { ok: false, why: 'email' };
  if (e === norm(authEmail())) return { ok: false, why: 'same' };
  if (pidOfEmail(e)) return { ok: false, why: 'used' };
  const pid = S.pid; const p = S.profiles[pid]; if (!p) return { ok: false, why: 'other' };
  try {
    const u = await confirmPassword(pw);
    const doc = { ...p, emailNext: e };
    await fdb.collection('profiles').doc(pid).set(doc); S.profiles[pid] = doc;
    const lref = fdb.collection('logins').doc(usernameOf({ ...p, id: pid }));
    const cur = await lref.get();
    if (cur.exists && cur.data()?.pid === pid) await lref.set({ email: norm(cur.data().email), pid, next: e });
    await u.verifyBeforeUpdateEmail(e, { url: location.origin + location.pathname });
    return { ok: true, email: e };
  } catch (err) { return { ok: false, why: authWhy(err) }; }
}
async function finishEmailChange(email) {
  const e = norm(email);
  const hit = Object.entries(S.profiles).find(([, p]) => p && p.emailNext && norm(p.emailNext) === e);
  if (!hit) return null;
  const [pid, p] = hit;
  try {
    const doc = { ...p, email: e, emailNext: null };
    await fdb.collection('profiles').doc(pid).set(doc); S.profiles[pid] = doc;
    await fdb.collection('logins').doc(usernameOf({ ...doc, id: pid })).set({ email: e, pid });
    return pid;
  } catch (err) { return null; }
}

// a person changes their own password: Firebase emails them a link
export async function mailPasswordLink() {
  if (!auth?.currentUser) return { ok: false };
  try { await auth.sendPasswordResetEmail(auth.currentUser.email); return { ok: true }; } catch (e) { return { ok: false }; }
}

// resolves { ok, pid } once Firebase accepts the username (or email) and password; pid is null if the email is not
// linked to a profile yet (then the person picks one)
export async function webSignIn(login, pw) {
  if (!auth) return { ok: false, why: 'setup' };
  let found;
  try { found = await lookup(login); } catch (e) { return { ok: false, why: 'net' }; }
  if (!found) return { ok: false, why: 'user' };
  const tries = [found.email, found.next].filter(Boolean);
  let last = null;
  for (const email of tries) {
    try { await auth.signInWithEmailAndPassword(email, pw); last = null; break; } catch (e) { last = e; if (authWhy(e) !== 'pw') break; }
  }
  if (last) { const w = authWhy(last); return { ok: false, why: w === 'pw' ? 'nope' : w }; }
  return { ok: true, pid: await afterAuth(auth.currentUser.email) };
}

// an email nobody linked yet: link it to a free profile. The write goes straight to Firestore and is awaited, so a
// profile the rules refuse (the admin's, or one just taken) is never opened.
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
  const doc = { ...(cur || baseDoc(base)), email: norm(authEmail()) };
  try { await fdb.collection('profiles').doc(pid).set(doc); } catch (e) {
    return { ok: false, why: e?.code === 'permission-denied' ? (base.role === 'admin' ? 'admin' : 'taken') : 'net' };
  }
  S.profiles[pid] = doc; S.pid = pid; S.needClaim = false;
  saveLogin(pid, doc.email).catch(() => {});
  seedPeople(pid);
  return { ok: true };
}

// admin panel: link a person's sign-in email to their profile (and username), or take it off
export async function linkEmail(pid, email) {
  const e = norm(email);
  if (!validEmail(e)) return { ok: false, why: 'email' };
  const other = pidOfEmail(e); if (other && other !== pid) return { ok: false, why: 'used', other };
  const base = allPeople().find((x) => x.id === pid); if (!base) return { ok: false, why: 'gone' };
  const u = usernameOf(base);
  try {
    const ref = fdb.collection('logins').doc(u);
    const cur = await ref.get();
    if (cur.exists && cur.data()?.pid !== pid) return { ok: false, why: 'utaken', u };
    await ref.set({ email: e, pid });
  } catch (err) { return { ok: false, why: 'net' }; }
  put('profiles', pid, { ...(S.profiles[pid] || baseDoc(base)), email: e }, 50);
  return { ok: true };
}
export async function unlinkEmail(pid) {
  const p = S.profiles[pid]; if (p) put('profiles', pid, { ...p, email: null }, 50);
  try { await fdb.collection('logins').doc(usernameOf({ ...p, id: pid })).delete(); } catch (e) { /* the profile no longer points to it anyway */ }
}

export async function webResetPassword(login) {
  if (!auth) return { ok: false, why: 'setup' };
  let email;
  try { email = await emailOf(login); } catch (e) { return { ok: false, why: 'net' }; }
  if (!email) return { ok: false, why: 'user' };
  try { await auth.sendPasswordResetEmail(email); return { ok: true }; } catch (e) { return { ok: false, why: e?.code === 'auth/invalid-email' ? 'email' : 'net' }; }
}

export async function webSignOut() {
  try { await auth?.signOut(); } catch (e) { /* signed out anyway */ }
  location.hash = ''; location.reload();
}
