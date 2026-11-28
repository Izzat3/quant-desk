// Usage: PW_IZZAT=... PW_SARDOR=... PW_ULUGBEK=... node tools/make-seed.mjs  -> writes src/seed.json (salts + hashes only)
import { writeFileSync } from 'fs';
import { hashPw } from '../src/app/sha256.js';
import { randomBytes } from 'crypto';
const people = [
  { id: 'izzat', name: 'Izzat', color: 1, role: 'admin', order: 0, env: 'PW_IZZAT' },
  { id: 'sardor', name: 'Sardor', color: 2, role: 'member', order: 1, env: 'PW_SARDOR' },
  { id: 'ulugbek', name: 'Ulug‘bek', color: 3, role: 'member', order: 2, env: 'PW_ULUGBEK' },
];
const out = people.map(({ env, ...p }) => {
  const pw = process.env[env]; if (!pw) throw new Error('missing ' + env);
  const salt = randomBytes(9).toString('base64url');
  return { ...p, salt, hash: hashPw(pw, salt), linked: null, created: Date.now() };
});
writeFileSync(new URL('../src/seed.json', import.meta.url), JSON.stringify(out, null, 1));
console.log('seed written for', out.map((p) => p.name).join(', '));
