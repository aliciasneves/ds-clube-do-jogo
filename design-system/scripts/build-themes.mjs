// Temas de cor. O roxo é a base (definitions/theme-roxo).
// Os outros temas giram a matiz de toda cor do tema roxo, em OKLCH, mantendo a luminância:
// os contrastes verificados no roxo valem para todos.
// Saída: src/generated/tokens/themes.css, que troca só as definições. Uso e componente seguem sozinhos.
import { readFileSync, writeFileSync } from 'node:fs';
import { toOklch, hslRgb, rotateColor } from '../src/color/oklch.ts';

/** Temas: nome e matiz HSL de referência (a mesma escala de `useCoverHue`). */
export const THEMES = {
  // The Witcher 3: matiz lida da capa
  vermelho: 353,
  // Rosa: matiz escolhida, entre o magenta e o vermelho
  rosa: 328,
};

const BRAND_HUE = toOklch([0x92 / 255, 0x49 / 255, 0xf7 / 255])[2];
const shiftTo = (hue) => Math.round(toOklch(hslRgb(hue, 0.916, 0.627))[2] - BRAND_HUE);

const src = JSON.parse(readFileSync('tokens/definitions/theme-roxo/color.json', 'utf8'));
const defs = [];
const walk = (node, path) => {
  for (const [k, v] of Object.entries(node)) {
    if (k.startsWith('$')) continue;
    if (v && typeof v === 'object' && '$value' in v) defs.push({ name: `--cj-${[...path, k].join('-')}`, value: v.$value });
    else if (v && typeof v === 'object') walk(v, [...path, k]);
  }
};
walk(src, []);

let css = '/* Gerado por scripts/build-themes.mjs — não edite à mão */\n';
const map = {};
for (const [theme, hue] of Object.entries(THEMES)) {
  const shift = shiftTo(hue);
  css += `\n[data-theme="${theme}"] {\n`;
  map[theme] = {};
  for (const d of defs) {
    const v = rotateColor(d.value, shift);
    map[theme][d.name.slice(2)] = v;
    css += `  ${d.name}: ${v};\n`;
  }
  css += '}\n';
}
writeFileSync('src/generated/tokens/themes.css', css);
writeFileSync('src/generated/tokens/themes.json', JSON.stringify(map, null, 2) + '\n');
console.log(`themes.css: ${Object.keys(THEMES).join(', ')} (${defs.length} definições cada).`);
