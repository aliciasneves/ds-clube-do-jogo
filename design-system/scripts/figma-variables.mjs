// Gera as variáveis do Figma a partir dos tokens DTCG (fonte única).
// Coleções: Core e Brand (tier 1), Theme (tier 2), Component (tier 3).
// Uso: node scripts/figma-variables.mjs [saida.json]
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = 'tokens';
const themes = JSON.parse(readFileSync('src/generated/tokens/themes.json', 'utf8'));
const MODES = { Core: ['value'], Brand: ['roxo', ...Object.keys(themes)], Theme: ['dark'], Component: ['value'] };

const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? walk(join(d, e.name)) : e.name.endsWith('.json') ? [join(d, e.name)] : []);

const collectionOf = (file) =>
  file.includes('tokens/components/') ? 'Component'
  : file.includes('tokens/usage/') ? 'Theme'
  : file.includes('/core/') ? 'Core' : 'Brand';
const prefix = { Core: 'cj-', Brand: 'cj-', Theme: 'cj-theme-', Component: 'cj-component-' };

const tokens = new Map();
for (const file of walk(ROOT)) {
  const collection = collectionOf(file);
  (function visit(node, path, type) {
    const t = node.$type ?? type;
    if ('$value' in node) {
      tokens.set(path.join('.'), { path, collection, type: t, value: node.$value, description: node.$description ?? '' });
      return;
    }
    for (const [k, v] of Object.entries(node)) if (!k.startsWith('$') && v && typeof v === 'object') visit(v, [...path, k], t);
  })(JSON.parse(readFileSync(file, 'utf8')), [], undefined);
}

const ALIAS = /^\{([^}]+)\}$/;
const resolveType = (tok) => {
  if (tok.type) return tok.type;
  const m = typeof tok.value === 'string' && tok.value.match(ALIAS);
  return m ? resolveType(tokens.get(m[1])) : undefined;
};

const rawOf = (tok) => {
  const m = tok && typeof tok.value === 'string' && tok.value.match(ALIAS);
  return m ? rawOf(tokens.get(m[1])) : tok;
};
const parseColor = (s) => {
  s = s.trim();
  let m = s.match(/^#([0-9a-f]{6})([0-9a-f]{2})?$/i);
  if (m) {
    const n = parseInt(m[1], 16);
    return { r: (n >> 16 & 255) / 255, g: (n >> 8 & 255) / 255, b: (n & 255) / 255, a: m[2] ? parseInt(m[2], 16) / 255 : 1 };
  }
  m = s.match(/^rgba?\(\s*([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/i);
  if (m) {
    const a = m[4] === undefined ? 1 : m[4].endsWith('%') ? parseFloat(m[4]) / 100 : +m[4];
    return { r: +m[1] / 255, g: +m[2] / 255, b: +m[3] / 255, a };
  }
  return null;
};
const parseDimension = (v) => {
  if (typeof v === 'number') return v;
  const s = String(v).trim();
  if (s === '0') return 0;
  const m = s.match(/^(-?[\d.]+)(px|rem|ms|s)?$/);
  if (!m) return null;
  const n = +m[1];
  return m[2] === 'rem' ? n * 16 : m[2] === 's' ? n * 1000 : n;
};
const firstFamily = (s) => String(s).split(',')[0].replace(/['"]/g, '').trim();

// Converte um valor bruto para o tipo do Figma. null = sem equivalente (vira estilo, não variável).
const toFigma = (type, value) => {
  switch (type) {
    case 'color': { const c = parseColor(String(value)); return c && { type: 'COLOR', value: c }; }
    case 'dimension': case 'duration': case 'number': case 'fontWeight': {
      const n = parseDimension(value); return n === null ? null : { type: 'FLOAT', value: n };
    }
    case 'fontFamily': return { type: 'STRING', value: firstFamily(value) };
    case 'cubicBezier': return { type: 'STRING', value: Array.isArray(value) ? `cubic-bezier(${value.join(', ')})` : String(value) };
    default: return null;
  }
};

const SCOPES = (tok) => {
  const [g, sub] = tok.path;
  const name = tok.path.join('.');
  if (tok.collection === 'Core' || tok.collection === 'Brand') return [];
  if (tok.collection === 'Theme') {
    if (g === 'color') return sub === 'content' ? ['TEXT_FILL', 'SHAPE_FILL', 'STROKE_COLOR'] : sub === 'border' ? ['STROKE_COLOR'] : ['FRAME_FILL', 'SHAPE_FILL'];
    if (g === 'glass') return sub === 'border' ? ['STROKE_COLOR'] : ['FRAME_FILL', 'SHAPE_FILL'];
    if (g === 'space') return ['GAP'];
    if (g === 'border-radius') return ['CORNER_RADIUS'];
    if (g === 'border-width') return ['STROKE_FLOAT'];
    if (g === 'icon' || g === 'target') return ['WIDTH_HEIGHT'];
    if (g === 'typography') {
      const p = tok.path.at(-1);
      return { 'font-family': ['FONT_FAMILY'], 'font-size': ['FONT_SIZE'], 'line-height': ['LINE_HEIGHT'], 'font-weight': ['FONT_WEIGHT'] }[p] ?? [];
    }
    return [];
  }
  const leaf = tok.path.slice(1).join('-');
  if (/line-height/.test(leaf)) return ['LINE_HEIGHT'];
  if (/title-size/.test(leaf)) return ['FONT_SIZE'];
  if (/radius/.test(leaf)) return ['CORNER_RADIUS'];
  if (/padding|inset|bleed|reach/.test(leaf)) return ['GAP'];
  if (/count-size/.test(leaf)) return ['WIDTH_HEIGHT'];
  if (/width|offset/.test(leaf)) return ['STROKE_FLOAT'];
  if (/border|frame/.test(leaf) || name === 'focus-ring.color') return ['STROKE_COLOR'];
  if (/text|title|meta|star/.test(leaf)) return ['TEXT_FILL', 'SHAPE_FILL'];
  return ['FRAME_FILL', 'SHAPE_FILL'];
};

const out = Object.fromEntries(Object.keys(MODES).map((c) => [c, { modes: MODES[c], variables: [] }]));
const skipped = [];
for (const [key, tok] of tokens) {
  const type = resolveType(tok);
  const cssName = prefix[tok.collection] + tok.path.join('-');
  const alias = typeof tok.value === 'string' && tok.value.match(ALIAS);
  let figmaType;
  const values = {};
  if (alias) {
    const target = tokens.get(alias[1]);
    const raw = rawOf(target);
    const conv = raw && toFigma(resolveType(raw), raw.value);
    if (!conv) { skipped.push(key); continue; }
    figmaType = conv.type;
    for (const m of MODES[tok.collection]) values[m] = { alias: target.path.join('/'), collection: target.collection };
  } else {
    const conv = toFigma(type, tok.value);
    if (!conv) { skipped.push(key); continue; }
    figmaType = conv.type;
    for (const m of MODES[tok.collection]) {
      const themed = m !== 'roxo' && m !== 'value' && m !== 'dark' && type === 'color' ? themes[m]?.[cssName] : undefined;
      values[m] = themed ? toFigma('color', themed).value : conv.value;
    }
  }
  out[tok.collection].variables.push({
    name: tok.path.join('/'), type: figmaType, values, scopes: SCOPES(tok),
    description: tok.description, css: `var(--${cssName})`,
  });
}
// Aliases para tokens sem equivalente no Figma também são descartados.
for (const c of Object.values(out)) c.variables = c.variables.filter((v) => !Object.values(v.values).some((x) => x.alias && skipped.includes(x.alias.replaceAll('/', '.'))));

const file = process.argv[2] ?? 'figma-variables.json';
writeFileSync(file, JSON.stringify(out));
console.log(Object.entries(out).map(([c, v]) => `${c}: ${v.variables.length}`).join(' · '), '| sem variável:', skipped.join(', '));
