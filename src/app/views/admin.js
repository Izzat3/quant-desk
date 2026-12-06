import { S, put, resetProgress } from '../store.js';
import { t } from '../i18n.js';
import { esc, icon, $, $$, uid, toast, hours } from '../util.js';
import { hashPw } from '../sha256.js';
import { people, me, avatar, isAdmin, render, go } from '../main.js';
import { personMetrics } from '../metrics.js';
import { linkEmail, unlinkEmail, changeUsername, usernameOf } from '../webhost.js';
import { saveExport } from '../exportzip.js';

let open = null; // {pid, kind}
export const unameError = (why) => (why === 'format' ? t('Use 2 to 24 small letters or digits. Dots, dashes and underscores are fine too.') : why === 'taken' ? t('Someone already has that username. Try another.') : t('That did not work. Check the connection and try again.'));
let newColor = 4;
export function admin() {
  if (!isAdmin()) { go('home'); return { html: '' }; }
  const ps = people();
  const used = new Set(ps.map((p) => p.color));
  const rows = ps.map((p) => {
    const m = personMetrics(p.id, 'all');
    const isOpen = open && open.pid === p.id;
    const linked = p.linked ? t('linked to a Claude account') : t('not linked yet');
    return `<div class="prow">${avatar(p, 40)}
      <div style="min-width:0"><b>${esc(p.name)}</b> ${p.role === 'admin' ? `<span class="chip acc">${t('Admin')}</span>` : ''}<div class="small muted">${t('{h} h focused · {n} answers', { h: hours(m.focusedMs).toFixed(1), n: m.answers })}${S.web ? ' · ' + t('username {u}', { u: `<b>${esc(usernameOf(p))}</b>` }) + ' · ' + (p.email ? esc(p.email) : t('no email yet')) : S.mode === 'hub' ? ' · ' + linked : ''}</div>
      ${S.web && !p.email && !isOpen ? `<form class="inline-form" data-emailform="${esc(p.id)}" style="grid-template-columns:1fr auto;margin-top:10px"><div class="field" style="margin:0"><label for="ne-${esc(p.id)}">${t('Sign-in email for {name}', { name: esc(p.name) })}</label><input class="input" id="ne-${esc(p.id)}" type="email" autocomplete="off" autocapitalize="none" spellcheck="false" required placeholder="${t('the email you used in Firebase')}"></div><button class="btn pri">${t('Link')}</button></form>` : ''}
      ${isOpen && open.kind === 'pw' ? `<form class="inline-form" data-pwform="${esc(p.id)}" style="grid-template-columns:1fr auto auto"><div class="field" style="margin:0"><label for="np-${esc(p.id)}">${t('New password')}</label><input class="input" id="np-${esc(p.id)}" type="text" inputmode="numeric" minlength="4" required autocomplete="off"></div><button class="btn pri">${t('Save')}</button><button type="button" class="btn ghost" data-cancel>${t('Cancel')}</button></form>` : ''}
      ${isOpen && open.kind === 'uname' ? `<form class="inline-form" data-unameform="${esc(p.id)}" style="grid-template-columns:1fr auto auto"><div class="field" style="margin:0"><label for="nu-${esc(p.id)}">${t('New username for {name}', { name: esc(p.name) })}</label><input class="input" id="nu-${esc(p.id)}" value="${esc(usernameOf(p))}" maxlength="24" autocomplete="off" autocapitalize="none" spellcheck="false" required></div><button class="btn pri">${t('Save')}</button><button type="button" class="btn ghost" data-cancel>${t('Cancel')}</button></form>` : ''}
      ${isOpen && open.kind === 'reset' ? `<div class="confirm">${t('Delete all answers, study time and coach notes of {name}? This cannot be undone.', { name: esc(p.name) })}<button class="btn sm danger" data-doreset="${esc(p.id)}">${t('Delete progress')}</button><button class="btn sm ghost" data-cancel>${t('Cancel')}</button></div>` : ''}
      ${isOpen && open.kind === 'remove' ? `<div class="confirm">${t('Remove {name} from the group? Their progress stays stored and comes back if you add them again.', { name: esc(p.name) })}<button class="btn sm danger" data-doremove="${esc(p.id)}">${t('Remove')}</button><button class="btn sm ghost" data-cancel>${t('Cancel')}</button></div>` : ''}
      ${isOpen && open.kind === 'unlink' ? `<div class="confirm" style="background:var(--warn-soft)">${S.web ? t('Unlink {name} from {e}? The username {u} stops working until you link an email again.', { name: esc(p.name), e: esc(p.email || ''), u: esc(p.id) }) : t('Unlink {name} from their Claude account? Next sign-in links it again.', { name: esc(p.name) })}<button class="btn sm" data-dounlink="${esc(p.id)}">${t('Unlink')}</button><button class="btn sm ghost" data-cancel>${t('Cancel')}</button></div>` : ''}
      </div>
      <div class="acts"><a class="btn sm" href="#answers-${esc(p.id)}">${icon('list')}${t('Answers')}</a><button class="btn sm" data-dl="${esc(p.id)}" title="${t('Download this student’s data: every answer, every mistake with the question and the right answer, study time and progress')}">${icon('download')}${t('Download')}</button>${S.web ? `<button class="btn sm" data-open="uname" data-pid="${esc(p.id)}">${t('Username')}</button>` : `<button class="btn sm" data-open="pw" data-pid="${esc(p.id)}">${icon('key')}${t('Password')}</button>`}${(S.web ? p.email : S.mode === 'hub' && p.linked) ? `<button class="btn sm" data-open="unlink" data-pid="${esc(p.id)}">${t('Unlink')}</button>` : ''}<button class="btn sm" data-open="reset" data-pid="${esc(p.id)}">${t('Reset progress')}</button>${p.id !== S.pid ? `<button class="btn sm danger" data-open="remove" data-pid="${esc(p.id)}">${icon('trash')}</button>` : ''}</div>
    </div>`;
  }).join('');
  const html = `<div class="page narrow">
    <div class="head"><div><h1>${t('Admin panel')}</h1><p>${S.web ? t('Add people, see which email each profile signs in with, and reset progress. Passwords live in Firebase Authentication.') : t('Add people, set their passwords and reset progress. Passwords are stored only as a salted hash.')}</p></div></div>
    ${S.readOnly ? `<div class="notice" style="margin-bottom:16px">${icon('alert')}<div>${t('You can view but not change data here. Ask the owner to give you Editor access.')}</div></div>` : ''}
    <section class="card pad" style="margin-bottom:20px"><h3 style="font-size:16px;margin-bottom:4px">${t('People')}</h3>${rows}</section>
    <section class="card pad" style="margin-bottom:20px"><h3 style="font-size:16px;margin-bottom:4px">${t('Add a person')}</h3>
      <form id="addform"><div class="inline-form">
        <div class="field" style="margin:0"><label for="an">${t('Name')}</label><input class="input" id="an" required maxlength="24" autocomplete="off"></div>
        ${S.web ? '' : `<div class="field" style="margin:0"><label for="ap">${t('Password')}</label><input class="input" id="ap" required minlength="4" inputmode="numeric" autocomplete="off"></div>`}
        <button class="btn pri">${icon('plus')}${t('Add')}</button></div>
        <div class="field" style="margin-top:12px"><span class="label">${t('Color')}</span><div class="colors">${[1, 2, 3, 4, 5].map((c) => `<button type="button" data-color="${c}" class="${newColor === c ? 'on' : ''}" style="background:var(--s${c})" aria-label="${t('Color')} ${c}" ${used.has(c) && newColor !== c ? 'title="' + t('already used') + '"' : ''}></button>`).join('')}</div></div>
      </form></section>
    <section class="card pad"><h3 style="font-size:16px;margin-bottom:6px">${t('How access works')}</h3>
      <div class="md small" style="line-height:1.6">
      ${S.web ? `<p>${t('Each person signs in with their username and password. Make their account in the Firebase console, under Authentication, with their own email, then link that email to their profile here. Forgot a password? The sign-in page emails them a link to set a new one.')}</p>` : S.mode === 'hub' ? `<p>${t('The real lock is the claude.ai share menu. Invite each friend by email as an Editor: only owners and Editors can save progress to the shared hub. Viewers can look but nothing they do is saved.')}</p><p>${t('The password here is a profile lock among friends. After the first sign-in, a profile is linked to that person’s Claude account and opens without a password on their devices.')}</p>` : `<p>${t('This offline copy keeps everything in this laptop’s browser. People added here exist only on this laptop. Add them in the hub too.')}</p>`}
      </div></section>
  </div>`;
  return {
    title: t('Admin panel'), ctx: 'A', html, keepScroll: true,
    mount(root) {
      const main = root.querySelector('#main');
      main.addEventListener('click', async (e) => {
        const dl = e.target.closest('[data-dl]');
        if (dl) { dl.disabled = true; toast(t('Preparing the file…')); try { const r = await saveExport([dl.dataset.dl], S.profiles[dl.dataset.dl]?.name || dl.dataset.dl); toast(r.msg); } catch (err) { toast(t('Something went wrong while making the file. Try again.')); } dl.disabled = false; return; }
        const o = e.target.closest('[data-open]'); if (o) { open = { pid: o.dataset.pid, kind: o.dataset.open }; render(); setTimeout(() => { const f = $(`#np-${o.dataset.pid}`) || $(`#nu-${o.dataset.pid}`); f?.focus(); f?.select?.(); }, 30); return; }
        if (e.target.closest('[data-cancel]')) { open = null; render(); return; }
        const c = e.target.closest('[data-color]'); if (c) { newColor = +c.dataset.color; $$('[data-color]', root).forEach((b) => b.classList.toggle('on', b === c)); return; }
        const r = e.target.closest('[data-doreset]'); if (r) { resetProgress(r.dataset.doreset); open = null; toast(t('Progress deleted.')); render(); return; }
        const rm = e.target.closest('[data-doremove]'); if (rm) { const p = S.profiles[rm.dataset.doremove]; put('profiles', rm.dataset.doremove, { ...p, removed: true }, 300); open = null; toast(t('Removed.')); render(); return; }
        const ul = e.target.closest('[data-dounlink]'); if (ul) { const p = S.profiles[ul.dataset.dounlink]; if (S.web) unlinkEmail(ul.dataset.dounlink); else put('profiles', ul.dataset.dounlink, { ...p, linked: null }, 300); open = null; render(); }
      });
      main.addEventListener('submit', async (e) => {
        e.preventDefault();
        const f = e.target;
        if (f.dataset.unameform) {
          const pid = f.dataset.unameform; const btn = f.querySelector('button'); btn.disabled = true;
          const r = await changeUsername(pid, $(`#nu-${pid}`).value);
          btn.disabled = false;
          if (r.ok) { open = null; if (!r.same) toast(t('Saved. {name} now signs in as {u}.', { name: S.profiles[pid]?.name || pid, u: usernameOf(S.profiles[pid]) })); render(); return; }
          toast(unameError(r.why));
        } else if (f.dataset.emailform) {
          const pid = f.dataset.emailform; const btn = f.querySelector('button'); btn.disabled = true;
          const r = await linkEmail(pid, $(`#ne-${pid}`).value);
          btn.disabled = false;
          if (r.ok) { toast(t('Linked. {name} can now sign in with the username {u}.', { name: S.profiles[pid]?.name || pid, u: pid })); render(); return; }
          toast(r.why === 'email' ? t('That does not look like an email address.') : r.why === 'utaken' ? t('The username {u} belongs to someone else. Change this person’s username first.', { u: r.u }) : r.why === 'used' ? t('That email is already linked to {name}.', { name: S.profiles[r.other]?.name || r.other }) : t('That did not work. Check the connection and try again.'));
        } else if (f.dataset.pwform) {
          const pid = f.dataset.pwform; const pw = $(`#np-${pid}`).value.trim(); if (pw.length < 4) return;
          const salt = uid(12); const p = S.profiles[pid];
          put('profiles', pid, { ...p, salt, hash: hashPw(pw, salt) }, 300);
          open = null; toast(t('Password changed for {name}.', { name: p.name })); render();
        } else if (f.id === 'addform') {
          const name = $('#an').value.trim(); const pw = S.web ? '' : $('#ap').value.trim(); if (!name || (!S.web && pw.length < 4)) return;
          const revived = Object.entries(S.profiles).find(([, p]) => p && p.removed && p.name.toLowerCase() === name.toLowerCase());
          const salt = uid(12);
          // own-address copy: no password here; the person gets a Firebase account and picks this profile on first sign-in
          const lock = S.web ? {} : { salt, hash: hashPw(pw, salt) };
          if (revived) put('profiles', revived[0], { ...revived[1], removed: false, ...lock, color: newColor }, 300);
          else {
            // own-address copy: the id is also the username, so keep it short (sardor, sardor2, ...)
            const slug = name.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '').slice(0, 16) || 'friend';
            let id = S.web ? slug : slug + '-' + uid(4);
            for (let n = 2; S.web && S.profiles[id]; n++) id = slug + n;
            put('profiles', id, { name, color: newColor, role: 'member', ...lock, ...(S.web ? {} : { linked: null }), order: people().length, created: Date.now() }, 300);
          }
          toast(S.web ? t('{name} added. Make their account in Firebase Authentication, then link that email here.', { name }) : t('{name} added.', { name })); render();
        }
      });
    },
  };
}
