// TeX in question text ($\frac{3}{4}$, \sqrt{2}) turned into plain text (3/4, √2) for spreadsheets.
const SYM = { times: '×', cdot: '·', div: '÷', le: '≤', leq: '≤', ge: '≥', geq: '≥', ne: '≠', neq: '≠', pi: 'π', approx: '≈', pm: '±', infty: '∞', circ: '°', degree: '°', ldots: '…', dots: '…', cdots: '…', lt: '<', gt: '>', to: '→', rightarrow: '→', angle: '∠', triangle: '△', theta: 'θ', alpha: 'α', beta: 'β', Delta: 'Δ', sim: '~' };
function group(s, i) { // s[i] === '{' → [inner, index after the closing brace]
  let d = 0;
  for (let j = i; j < s.length; j++) { if (s[j] === '{') d++; else if (s[j] === '}' && --d === 0) return [s.slice(i + 1, j), j + 1]; }
  return [s.slice(i + 1), s.length];
}
const wrap = (x) => (/^−?[\d,]+(\.\d+)?$|^[a-zA-Z]$|^\d*√\w+$/.test(x) ? x : `(${x})`);
const REL = new Set(['×', '·', '÷', '≤', '≥', '≠', '≈', '±', '→', '<', '>']);
function tex(s) {
  let out = '';
  for (let i = 0; i < s.length;) {
    const m = /^\\([a-zA-Z]+)\s*/.exec(s.slice(i));
    if (s[i] === '\\' && m) {
      const name = m[1]; i += m[0].length;
      if (/^[dt]?frac$/.test(name) && s[i] === '{') { const [a, j] = group(s, i); const [b, k] = s[j] === '{' ? group(s, j) : ['', j]; i = k; if (/\d$/.test(out)) out += ' '; out += `${wrap(tex(a))}/${wrap(tex(b))}`; continue; }
      if (name === 'sqrt') { let n = ''; if (s[i] === '[') { const e = s.indexOf(']', i); n = s.slice(i + 1, e); i = e + 1; } if (s[i] === '{') { const [a, j] = group(s, i); i = j; out += `${n ? `${n}` : ''}√${wrap(tex(a))}`; } else out += '√'; continue; }
      if (/^(text|textrm|mathrm|mathbf|textbf|operatorname|mbox)$/.test(name) && s[i] === '{') { const [a, j] = group(s, i); i = j; out += tex(a); continue; }
      if (/^(left|right|big|Big|bigl|bigr|displaystyle)$/.test(name)) continue;
      if (/^(quad|qquad)$/.test(name)) { out += '   '; continue; }
      const y = SYM[name] ?? ''; out += REL.has(y) ? ` ${y} ` : y; continue;
    }
    if (s[i] === '\\') { const c = s[i + 1]; i += 2; out += c === ',' || c === ';' || c === ' ' || c === ':' ? ' ' : c === '!' ? '' : c === '{' || c === '}' || c === '%' || c === '$' || c === '&' || c === '#' ? c : ''; continue; }
    if ((s[i] === '^' || s[i] === '_') && s[i + 1] === '{') { const [a, j] = group(s, i + 1); const x = tex(a); out += s[i] + (/^[\w.]+$|^−\d+$/.test(x) ? x : `(${x})`); i = j; continue; }
    if (s[i] === '{') { const [a, j] = group(s, i); out += tex(a); i = j; continue; }
    if (s[i] === '}') { i++; continue; }
    out += s[i] === '-' ? '−' : s[i]; i++;
  }
  return out;
}
// markdown with $…$ maths → plain text; a \$ outside maths is a dollar sign
export function plain(md) {
  const s = String(md ?? '').replace(/\\\$/g, '\u0001');
  return s.replace(/\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g, (_, a, b) => tex(a ?? b)).replace(/\u0001/g, '$').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/[ \t]+/g, ' ').trim();
}
