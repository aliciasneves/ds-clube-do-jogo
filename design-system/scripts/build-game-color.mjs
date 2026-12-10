// Cor do jogo: um tema derivado dos tokens, igual ao do app.
// Toda cor roxa do sistema (tom entre 230° e 300°, saturação acima de 15%) gira de matiz;
// a luminosidade fica igual. O giro é feito em OKLCH (src/color/gameColor.ts),
// onde a luminosidade é a percebida: o contraste fica o mesmo do roxo em qualquer cor.
// Entrada: src/generated/tokens/tokens.css. Saída: src/generated/tokens/game-color.json, a lista de tokens roxos.
import { readFileSync, writeFileSync } from 'node:fs';

const read = (file) => {
  const vars = new Map();
  for (const m of readFileSync(file, 'utf8').matchAll(/^\s*(--cj-[\w-]+):\s*([^;]+);/gm)) vars.set(m[1], m[2].trim());
  return vars;
};
const vars = read('src/generated/tokens/tokens.css');

const COLOR = /#[0-9a-fA-F]{6}\b|rgba?\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*(?:,\s*[\d.]+\s*)?\)/g;
const hsl = (c) => {
  let r, g, b;
  if (c[0] === '#') [r, g, b] = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16) / 255);
  else [r, g, b] = c.match(/\d+(\.\d+)?/g).slice(0, 3).map((n) => +n / 255);
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2;
  if (mx === mn) return { h: 0, s: 0 };
  const d = mx - mn, s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
  const h = (mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60;
  return { h, s: s * 100 };
};
const isViolet = (c) => { const { h, s } = hsl(c); return s > 15 && h >= 230 && h <= 300; };

const list = (vars) => {
  const expand = (v, depth = 0) =>
    depth > 10 ? v : v.replace(/var\((--cj-[\w-]+)\)/g, (_, n) => (vars.has(n) ? expand(vars.get(n), depth + 1) : `var(${n})`));
  const out = [];
  for (const [name, raw] of vars) {
    if (!name.startsWith('--cj-theme-') && !name.startsWith('--cj-component-')) continue;
    const value = expand(raw.replace(/\s*\/\*.*\*\/\s*$/, ''));
    const colors = [...new Set((value.match(COLOR) ?? []).filter(isViolet))];
    if (colors.length) out.push({ name, value, colors });
  }
  return out;
};

const out = list(vars);
writeFileSync('src/generated/tokens/game-color.json', JSON.stringify(out, null, 2) + '\n');
console.log(`game-color.json: ${out.length} tokens roxos que seguem o matiz do jogo.`);
