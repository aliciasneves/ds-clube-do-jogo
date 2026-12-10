/**
 * Cálculo de cor em OKLCH, sem dependências. Usado pela cor do jogo (gameColor.ts)
 * e pelo build do tema vermelho (scripts/build-themes.mjs).
 */

export type Vec = [number, number, number];
const toLin = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const fromLin = (v: number) => (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055);

export function toOklch([r, g, b]: Vec): Vec {
  const [lr, lg, lb] = [r, g, b].map(toLin);
  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const b2 = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return [L, Math.hypot(a, b2), ((Math.atan2(b2, a) * 180) / Math.PI + 360) % 360];
}

/** OKLCH → sRGB linear (pode sair de 0–1). */
function oklchToLinear([L, C, H]: Vec): Vec {
  const a = C * Math.cos((H * Math.PI) / 180), b = C * Math.sin((H * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}
const inGamut = (v: Vec) => v.every((c) => c >= -1e-4 && c <= 1 + 1e-4);

const luminance = (lin: Vec) => 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];

/** Maior croma que cabe no sRGB com essa luminosidade e matiz. */
function fit(L: number, C: number, h: number): Vec {
  if (inGamut(oklchToLinear([L, C, h]))) return oklchToLinear([L, C, h]);
  let lo = 0, hi = C;
  for (let i = 0; i < 20; i++) { const mid = (lo + hi) / 2; if (inGamut(oklchToLinear([L, mid, h]))) lo = mid; else hi = mid; }
  return oklchToLinear([L, lo, h]);
}

/**
 * Gira o matiz e mantém a luminância relativa da cor original: o contraste de qualquer par
 * (texto branco no botão, borda sobre o fundo) fica idêntico ao do roxo. Se a cor sair do sRGB, só o croma diminui.
 */
export function rotate(rgb: Vec, shift: number): Vec {
  const [L, C, H] = toOklch(rgb);
  const h = (H + shift + 360) % 360;
  const target = luminance(rgb.map(toLin) as Vec);
  let lo = 0, hi = 1, out = fit(L, C, h);
  for (let i = 0; i < 24; i++) {
    const mid = (lo + hi) / 2;
    out = fit(mid, C, h);
    if (luminance(out.map((c) => Math.min(1, Math.max(0, c))) as Vec) < target) lo = mid; else hi = mid;
  }
  return out.map((c) => Math.round(fromLin(Math.min(1, Math.max(0, c))) * 255)) as Vec;
}

export const parse = (c: string): { rgb: Vec; a: number } => {
  if (c[0] === '#') return { rgb: [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16) / 255) as Vec, a: 1 };
  const n = c.match(/[\d.]+/g)!.map(Number);
  return { rgb: [n[0] / 255, n[1] / 255, n[2] / 255], a: n[3] ?? 1 };
};

export const hslRgb = (h: number, s: number, l: number): Vec => {
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return [r + m, g + m, b + m];
};

/** Troca cada cor de um valor CSS (hex, rgb ou rgba) pela cor girada. */
export function rotateColor(c: string, shift: number): string {
  const { rgb, a } = parse(c);
  const [r, g, b] = rotate(rgb, shift);
  return a === 1 ? `rgb(${r}, ${g}, ${b})` : `rgba(${r}, ${g}, ${b}, ${a})`;
}
