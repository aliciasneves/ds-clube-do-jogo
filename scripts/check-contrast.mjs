// Verifica, por aritmética, cada par conteúdo/superfície prometido pelos tokens (WCAG 2.2 AA).
// Texto normal: 4.5:1 (1.4.3) · Texto grande/negrito ≥ 18.66px: 3:1 · Componentes e foco: 3:1 (1.4.11, 2.4.13)
import { readFileSync, writeFileSync } from 'node:fs';

const T = JSON.parse(readFileSync(new URL('../src/tokens/tokens.json', import.meta.url)));
const v = (name) => {
  const val = T[name];
  if (!val) throw new Error(`Token inexistente: ${name}`);
  return val;
};

const parse = (c) => {
  if (c.startsWith('#')) {
    const h = c.slice(1);
    return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)).concat(1);
  }
  const m = c.match(/rgba?\(([^)]+)\)/);
  const p = m[1].split(',').map((s) => parseFloat(s));
  return [p[0], p[1], p[2], p[3] ?? 1];
};
const over = (fg, bg) => {
  const a = fg[3];
  return [0, 1, 2].map((i) => fg[i] * a + bg[i] * (1 - a)).concat(1);
};
const lum = ([r, g, b]) => {
  const ch = (x) => { x /= 255; return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; };
  return 0.2126 * ch(r) + 0.7152 * ch(g) + 0.0722 * ch(b);
};
const ratio = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

const PAGE = 'cj-theme-color-background-default';
const c = (k) => `cj-theme-color-${k}`;

// [conteúdo, superfície, mínimo, critério, superfície-base (para superfícies translúcidas)]
const pairs = [
  [c('content-default'), c('background-default'), 4.5, '1.4.3'],
  [c('content-default-subtle'), c('background-default'), 4.5, '1.4.3'],
  [c('content-default-muted'), c('background-default'), 4.5, '1.4.3'],
  [c('content-default'), c('background-default-subtle'), 4.5, '1.4.3', PAGE],
  [c('content-default-subtle'), c('background-default-subtle'), 4.5, '1.4.3', PAGE],
  [c('content-default-muted'), c('background-default-raised'), 4.5, '1.4.3', PAGE],
  [c('content-default'), c('background-default-selected'), 4.5, '1.4.3', PAGE],
  [c('content-default-subtle'), c('background-card'), 4.5, '1.4.3'],
  [c('content-brand'), c('background-default'), 4.5, '1.4.3'],
  [c('content-brand'), c('background-default-subtle'), 4.5, '1.4.3', PAGE],
  [c('content-brand-knockout'), c('background-brand'), 4.5, '1.4.3'],
  [c('content-brand-knockout'), c('background-brand-hover'), 4.5, '1.4.3'],
  [c('content-default-strong'), c('background-default-strong'), 4.5, '1.4.3'],
  [c('content-brand-subtle'), c('background-brand-subtle'), 4.5, '1.4.3'],
  [c('content-brand-strong'), c('background-brand-subtle'), 4.5, '1.4.3'],
  [c('content-default'), c('background-default-strong'), 4.5, '1.4.3'],
  [c('content-utility-success'), c('background-utility-success-subtle'), 4.5, '1.4.3'],
  [c('content-utility-danger'), c('background-utility-danger-subtle'), 4.5, '1.4.3'],
  [c('content-utility-attention'), c('background-utility-attention-subtle'), 4.5, '1.4.3'],
  [c('content-media'), c('background-media-scrim'), 4.5, '1.4.3', c('background-media')],
  [c('content-media-subtle'), c('background-media-scrim'), 4.5, '1.4.3', c('background-media')],
  [c('content-media'), c('background-media-fallback'), 4.5, '1.4.3'],
  [c('content-default'), c('background-overlay-glass'), 4.5, '1.4.3', PAGE],
  [c('border-default-strong'), c('background-default'), 3, '1.4.11'],
  [c('border-default-strong'), c('background-default-subtle'), 3, '1.4.11', PAGE],
  ['cj-component-focus-ring-color', c('background-default'), 3, '2.4.13'],
  ['cj-component-focus-ring-color', c('background-card'), 3, '2.4.13'],
  ['cj-component-focus-ring-color', c('background-brand'), 1, 'info'],
  [c('background-brand'), c('background-default'), 3, '1.4.11'],
  ['cj-component-control-color-border', c('background-default'), 3, '1.4.11'],
];

let fail = 0;
const rows = pairs.map(([fg, bg, min, crit, base]) => {
  const baseRgb = base ? parse(v(base)) : [0, 0, 0, 1];
  const bgRgb = over(parse(v(bg)), baseRgb);
  const fgRgb = over(parse(v(fg)), bgRgb);
  const r = Math.round(ratio(fgRgb, bgRgb) * 100) / 100;
  const ok = r >= min;
  if (!ok) fail++;
  return { fg, bg, ratio: r, min, criterion: crit, pass: ok };
});

writeFileSync(new URL('../src/tokens/contrast.json', import.meta.url), JSON.stringify(rows, null, 2));
for (const r of rows)
  console.log(`${r.pass ? '✔' : '✘'} ${r.ratio.toFixed(2).padStart(6)}:1 (mín ${r.min}) ${r.fg.replace('cj-theme-color-', '')} sobre ${r.bg.replace('cj-theme-color-', '')}`);
console.log(fail ? `\n${fail} par(es) reprovado(s).` : '\nTodos os pares passam.');
process.exit(fail ? 1 : 0);
