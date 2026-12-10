/** Cor da tag de gênero a partir da matiz da capa do jogo. */

/** Saturação e luminosidade do destaque, iguais às do app. */
const SAT = 0.916;
const LIGHT = 0.627;
/** Escurecimento que o app aplica sobre a cor. */
const APP_SHADE = 0.28;

export const accentColor = (hue: number | null | undefined) =>
  hue == null ? undefined : `hsl(${hue} ${SAT * 100}% ${LIGHT * 100}%)`;

const hslToRgb = (h: number) => {
  const c = (1 - Math.abs(2 * LIGHT - 1)) * SAT;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = LIGHT - c / 2;
  const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return [r + m, g + m, b + m];
};
const lin = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const luminance = ([r, g, b]: number[]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);

/**
 * Menor escurecimento (a partir do do app) que mantém texto branco acima de 4.5:1,
 * contando com as faixas de luz da pílula no ponto mais claro.
 */
export function pillShade(hue: number | null | undefined): number {
  const rgb = hslToRgb(hue == null ? 270 : ((hue % 360) + 360) % 360);
  for (let a = APP_SHADE; a < 0.9; a += 0.02) {
    const base = rgb.map((v) => v * (1 - a));
    const lit = base.map((v) => 1 - (1 - v) * (1 - 0.12) * (1 - 0.1));
    if (1.05 / (luminance(lit) + 0.05) >= 4.5) return Math.round(a * 100) / 100;
  }
  return 0.9;
}
