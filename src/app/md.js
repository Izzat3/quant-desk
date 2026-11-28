import { esc } from './util.js';

const DOLLAR = '\u0001';
function tex(src, display) {
  const k = globalThis.katex;
  const s = src.replaceAll(DOLLAR, '\\$');
  if (!k) return display ? `<div class="katex-display"><code>${esc(s)}</code></div>` : `<code>${esc(s)}</code>`;
  try { return k.renderToString(s, { displayMode: display, throwOnError: false, strict: 'ignore', output: 'html' }); } catch (e) { return `<code>${esc(s)}</code>`; }
}

function inline(s) {
  return s
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/(^|[^*\w])\*(?!\s)(.+?)\*(?!\w)/g, '$1<i>$2</i>')
    .replace(/`([^`]+)`/g, '<code>$1</code>');
}

// Markdown-lite + KaTeX. Input is trusted course text or untrusted Claude text: everything outside math is escaped.
export function md(src, opts = {}) {
  if (src == null) return '';
  let s = String(src).replace(/\\\$/g, DOLLAR).replace(/\r\n/g, '\n');
  const maths = [];
  const keep = (t, d) => { maths.push(tex(t, d)); return `\u0000${maths.length - 1}\u0000`; };
  s = s.replace(/\$\$([\s\S]+?)\$\$/g, (_, t) => keep(t, true))
    .replace(/\\\[([\s\S]+?)\\\]/g, (_, t) => keep(t, true))
    .replace(/\\\(([\s\S]+?)\\\)/g, (_, t) => keep(t, false))
    .replace(/\$([^$\n]+?)\$/g, (_, t) => keep(t, false));
  s = esc(s).replaceAll(DOLLAR, '$');
  const out = [];
  const blocks = s.split(/\n{2,}/);
  const UL = /^\s*[-•]\s+/, OL = /^\s*\d+[.)]\s+/, TR = /^\s*\|.*\|\s*$/;
  const kind = (l) => (UL.test(l) ? 'ul' : OL.test(l) ? 'ol' : TR.test(l) ? 'tr' : /^#{1,4}\s/.test(l) ? 'h' : 'p');
  for (let b of blocks) {
    b = b.replace(/^\n+|\n+$/g, '');
    if (!b) continue;
    if (/^\u0000\d+\u0000$/.test(b.trim()) && maths[+b.trim().slice(1, -1)].includes('katex-display')) { out.push(b.trim()); continue; }
    // group consecutive lines of the same kind, so "Intro:\n- a\n- b" becomes a paragraph and a list
    const groups = [];
    for (const l of b.split('\n')) {
      const k = kind(l);
      const g = groups[groups.length - 1];
      if (g && g.k === k && k !== 'h') g.lines.push(l); else groups.push({ k, lines: [l] });
    }
    for (const { k, lines } of groups) {
      if (k === 'ul') out.push('<ul>' + lines.map((l) => `<li>${inline(l.replace(UL, ''))}</li>`).join('') + '</ul>');
      else if (k === 'ol') out.push(`<ol${(() => { const n = parseInt(lines[0], 10); return n > 1 ? ` start="${n}"` : ''; })()}>` + lines.map((l) => `<li>${inline(l.replace(OL, ''))}</li>`).join('') + '</ol>');
      else if (k === 'tr' && lines.length >= 2) {
        const rows = lines.filter((l) => !/^\s*\|[\s:|-]+\|\s*$/.test(l)).map((l) => l.trim().slice(1, -1).split('|').map((c) => inline(c.trim())));
        const [hd, ...body] = rows;
        out.push(`<div class="scroll-x"><table><thead><tr>${hd.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${body.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
      } else if (k === 'h') out.push(`<h4>${inline(lines[0].replace(/^#+\s/, ''))}</h4>`);
      else out.push(`<p>${inline(lines.join(opts.br === false ? ' ' : '<br>'))}</p>`);
    }
  }
  let html = out.join('');
  // keep punctuation on the same line as the formula before it
  html = html.replace(/\u0000(\d+)\u0000([.,;:!?)»”]+)/g, (_, i, q) => (maths[+i].includes('katex-display') ? maths[+i] + q : maths[+i] + '\u2060' + q));
  html = html.replace(/\u0000(\d+)\u0000/g, (_, i) => maths[+i]);
  return html;
}
// one line, no paragraphs (choices, titles)
export function mdi(src) {
  const h = md(src);
  return h.replace(/^<p>([\s\S]*)<\/p>$/, '$1');
}
// plain text for prompts and search
export function plain(src) {
  return String(src ?? '').replace(/\*\*/g, '').replace(/\\\$/g, '$');
}
// short readable text for lists: math turned into plain symbols, money kept, then cut
const TEXSYM = { times: '×', div: '÷', cdot: '·', le: '≤', leq: '≤', ge: '≥', geq: '≥', neq: '≠', ne: '≠', approx: '≈', pi: 'π', infty: '∞', pm: '±', sqrt: '√', ldots: '…', dots: '…', circ: '°', percent: '%', lt: '<', gt: '>' };
const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', n: 'ⁿ', '-': '⁻' };
export function snip(src, n = 80) {
  let s = String(src ?? '').replace(/\\\$/g, '\u0001');
  s = s.replace(/\$([^$]*)\$/g, (_, m) => m
    .replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, '$1/$2')
    .replace(/\\sqrt\{([^{}]*)\}/g, '√$1')
    .replace(/\\(?:text|mathrm|textbf|mathbf)\{([^{}]*)\}/g, '$1')
    .replace(/\^\{([^{}]*)\}/g, (_, e) => ([...e].every((c) => SUP[c]) ? [...e].map((c) => SUP[c]).join('') : '^' + e))
    .replace(/\^([0-9n])/g, (_, e) => SUP[e])
    .replace(/\\([a-zA-Z]+)/g, (_, w) => TEXSYM[w] ?? '')
    .replace(/\\[,;! ]/g, ' ')
    .replace(/[{}]/g, ''));
  s = s.replace(/\u0001/g, '$').replace(/\*\*|`/g, '').replace(/\s+/g, ' ').trim();
  return s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s;
}
