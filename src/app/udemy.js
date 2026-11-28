// Links into Izzat's own Udemy course. The admin pastes them; they live on the admin's profile so everyone sees them.
// profiles/<admin>.udemy = { course: 'https://www.udemy.com/course/…', lessons: { u4l2: 'https://www.udemy.com/course/…/learn/lecture/…' } }
import { S, put } from './store.js';

export const isAdmin = () => S.profiles[S.pid]?.role === 'admin';
function adminWithLinks() {
  return Object.entries(S.profiles).find(([, p]) => p && p.role === 'admin' && p.udemy) || null;
}
export function udemyCourse() { return adminWithLinks()?.[1].udemy.course || ''; }
export function udemyFor(lid) { const a = adminWithLinks(); return a ? a[1].udemy.lessons?.[lid] || '' : ''; }
export function setUdemyLink(lid, url) {
  if (!isAdmin()) return;
  const p = S.profiles[S.pid]; const u = p.udemy || { course: '', lessons: {} };
  const lessons = { ...(u.lessons || {}) };
  if (url) lessons[lid] = url; else delete lessons[lid];
  put('profiles', S.pid, { ...p, udemy: { ...u, lessons } }, 600);
}
export function setUdemyCourse(url) {
  if (!isAdmin()) return;
  const p = S.profiles[S.pid]; const u = p.udemy || { course: '', lessons: {} };
  put('profiles', S.pid, { ...p, udemy: { ...u, course: url } }, 600);
}
