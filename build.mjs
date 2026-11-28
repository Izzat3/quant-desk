// Builds the hosted hub page and the offline zip from the same sources.
import { build as esbuild } from 'esbuild';
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync, readdirSync, cpSync } from 'fs';
import { execSync } from 'child_process';
import { createHash } from 'crypto';
import { fileURLToPath } from 'url';
import { buildContent } from './src/content/index.js';

const R = (p) => fileURLToPath(new URL(p, import.meta.url));
const read = (p) => readFileSync(R(p), 'utf8');
const KATEX_VER = '0.16.9';

// 1. content
const content = buildContent();
const contentJson = JSON.stringify(content);
console.log(`content: ${Object.keys(content.lessons).length} lessons, ${Object.keys(content.questions).length} questions, ${(contentJson.length / 1024).toFixed(0)} KB`);

// 2. app bundle
const out = await esbuild({ entryPoints: [R('src/app/main.js')], bundle: true, format: 'iife', minify: true, write: false, target: ['chrome100', 'safari15', 'firefox100'], legalComments: 'none' });
const appJs = out.outputFiles[0].text;
console.log(`app: ${(appJs.length / 1024).toFixed(0)} KB`);

// 3. css: app + katex (woff2 as data URIs)
const kdir = R('node_modules/katex/dist/');
let katexCss = readFileSync(kdir + 'katex.min.css', 'utf8');
katexCss = katexCss.replace(/src:url\(fonts\/([^)]+?)\.woff2\) format\("woff2"\)[^;}]*/g, (_, name) => {
  const b64 = readFileSync(`${kdir}fonts/${name}.woff2`).toString('base64');
  return `src:url(data:font/woff2;base64,${b64}) format("woff2")`;
});
const appCss = read('src/styles.css');
const css = `${appCss}\n${katexCss}`;

// Manrope and Plex Mono for the offline copy (hub uses Google Fonts)
function plexCss() {
  const faces = [
    ['Manrope', 'manrope', [[400, 'normal'], [500, 'normal'], [600, 'normal'], [700, 'normal'], [800, 'normal']]],
    ['IBM Plex Mono', 'ibm-plex-mono', [[500, 'normal'], [600, 'normal']]],
  ];
  const ranges = {
    latin: 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD',
    'latin-ext': 'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF',
    cyrillic: 'U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116',
  };
  let s = '';
  for (const [fam, pkg, ws] of faces) for (const [w, st] of ws) for (const sub of (pkg.endsWith('mono') ? ['latin'] : ['latin', 'latin-ext', 'cyrillic'])) {
    const f = R(`node_modules/@fontsource/${pkg}/files/${pkg}-${sub}-${w}-${st}.woff2`);
    if (!existsSync(f)) continue;
    s += `@font-face{font-family:'${fam}';font-style:${st};font-weight:${w};font-display:swap;src:url(data:font/woff2;base64,${readFileSync(f).toString('base64')}) format('woff2');unicode-range:${ranges[sub]}}\n`;
  }
  return s;
}

const TITLE = 'Quant Desk';
const GF = 'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@500;600&family=Manrope:wght@400;500;600;700;800&display=swap';
const noscript = '<noscript><p style="padding:24px">Quant Desk needs JavaScript.</p></noscript>';
const safeJson = (s) => s.replace(/</g, '\\u003c');

// 4. hub page (content only: the Artifact tool wraps it in the document skeleton)
rmSync(R('dist'), { recursive: true, force: true });
mkdirSync(R('dist/hub'), { recursive: true });
const hub = `<title>${TITLE}</title>
<meta name="claude:viewport-fit-sides" content="cover">
<meta name="description" content="GMAT Focus Quant course and study desk for three friends">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${GF}">
<style>${css}</style>
<div id="app"></div>${noscript}
<script src="https://cdnjs.cloudflare.com/ajax/libs/KaTeX/${KATEX_VER}/katex.min.js"></script>
<script>window.QD_MODE='hub';window.QD_BUILD=${JSON.stringify(content.version)};</script>
<script>${appJs}</script>
`;
writeFileSync(R('dist/hub/index.html'), hub);
writeFileSync(R('dist/hub/content.json'), contentJson);
console.log(`hub page: ${(hub.length / 1024).toFixed(0)} KB`);

// 4b. local preview of the hub page: the same page in the artifact skeleton, with a fake Claude runtime
// (tools/mock-claude.js). Serve dist/hub-preview with any static server, e.g. `npx serve dist/hub-preview`.
mkdirSync(R('dist/hub-preview'), { recursive: true });
writeFileSync(R('dist/hub-preview/index.html'), `<!doctype html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1,viewport-fit=cover"><style>:root{color-scheme:light;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}body{margin:0;font:14px system-ui,sans-serif}img{max-width:100%}[hidden]{display:none!important}</style></head><body><script>window.QD_PREVIEW_SEED=${existsSync(R('src/seed.json')) ? read('src/seed.json').trim() : '[]'};</script><script>${read('tools/mock-claude.js')}</script>${hub}</body></html>`);
writeFileSync(R('dist/hub-preview/content.json'), contentJson);

// 5. offline copy
const OFF = R('dist/offline/Quant Desk');
mkdirSync(`${OFF}/assets`, { recursive: true });
// src/seed.json (salted password hashes) stays private; the public repository has only src/people.json (names and colours)
const seed = existsSync(R('src/seed.json')) ? JSON.parse(read('src/seed.json')) : JSON.parse(read('src/people.json'));
writeFileSync(`${OFF}/assets/style.css`, plexCss() + css);
writeFileSync(`${OFF}/assets/katex.min.js`, readFileSync(kdir + 'katex.min.js'));
writeFileSync(`${OFF}/assets/content.js`, `window.QD_CONTENT=${safeJson(contentJson)};`);
writeFileSync(`${OFF}/assets/app.js`, `window.QD_MODE='offline';window.QD_SEED=${JSON.stringify(seed)};window.QD_BUILD=${JSON.stringify(content.version)};\n${appJs}`);
writeFileSync(`${OFF}/Quant Desk.html`, `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${TITLE}</title><meta name="theme-color" content="#ffffff">
<link rel="stylesheet" href="assets/style.css">
</head><body><div id="app"></div>${noscript}
<script src="assets/katex.min.js"></script><script src="assets/content.js"></script><script src="assets/app.js"></script>
</body></html>`);
writeFileSync(`${OFF}/README.txt`, read('src/README-offline.txt'));
// zip
if (process.argv.includes('--zip')) {
  const zip = R('dist/Quant-Desk-offline.zip');
  if (process.platform === 'win32') execSync(`powershell -NoProfile -Command "Compress-Archive -Force -Path '${R('dist/offline/Quant Desk')}' -DestinationPath '${zip}'"`);
  else execSync(`cd "${R('dist/offline')}" && zip -qr "${zip}" "Quant Desk"`);
  console.log('zip written');
}
// 6. own-address copy (GitHub Pages): same app, QD_MODE 'web', shared data in Firebase (src/app/webhost.js).
// Each person signs in with their own email (users made by the admin in Firebase Authentication). No email is in these
// files: on first sign-in a person picks their profile, and the profile doc keeps the email (readable only when signed in).
{
  const WEB = R('dist/web');
  mkdirSync(`${WEB}/assets`, { recursive: true });
  const people = seed.map((p) => ({ id: p.id, name: p.name, color: p.color, role: p.role, order: p.order }));
  const FB = 'https://www.gstatic.com/firebasejs/10.12.2';
  writeFileSync(`${WEB}/assets/style.css`, plexCss() + css);
  writeFileSync(`${WEB}/assets/katex.min.js`, readFileSync(kdir + 'katex.min.js'));
  // every asset address carries a fingerprint of this build, so a browser holding an older copy (GitHub Pages lets it
  // keep files 10 minutes) loads the new one as soon as the page itself is fresh
  const webCfg = read('src/web-config.js');
  const V = createHash('sha1').update(appJs).update(css).update(contentJson).update(webCfg).update(JSON.stringify(people)).digest('hex').slice(0, 10);
  writeFileSync(`${WEB}/assets/app.js`, `window.QD_MODE='web';window.QD_PEOPLE=${JSON.stringify(people)};window.QD_BUILD=${JSON.stringify(content.version)};window.QD_V=${JSON.stringify(V)};\n${appJs}`);
  writeFileSync(`${WEB}/content.json`, contentJson);
  writeFileSync(`${WEB}/config.js`, webCfg);
  writeFileSync(`${WEB}/.nojekyll`, '');
  writeFileSync(`${WEB}/index.html`, `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${TITLE}</title><meta name="description" content="GMAT Focus Quant course and study desk for three friends"><meta name="theme-color" content="#efeeea">
<link rel="stylesheet" href="assets/style.css?v=${V}">
</head><body><div id="app"></div>${noscript}
<script src="${FB}/firebase-app-compat.js"></script><script src="${FB}/firebase-auth-compat.js"></script><script src="${FB}/firebase-firestore-compat.js"></script>
<script src="config.js?v=${V}"></script><script src="assets/katex.min.js"></script><script src="assets/app.js?v=${V}"></script>
</body></html>`);
  console.log('web copy: dist/web');
}
console.log('build', content.version, 'done');
