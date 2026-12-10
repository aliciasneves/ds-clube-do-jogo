import tokens from '../generated/tokens/game-color.json';
import { toOklch, hslRgb, rotateColor } from './oklch';

/**
 * Cor do jogo: o cartão usa o mesmo esquema de cores do sistema, só com o matiz da capa.
 * Cada token roxo (lista gerada por scripts/build-game-color.mjs) gira de matiz em OKLCH.
 * A luminância fica igual à do roxo; quando a cor girada sai do sRGB, só o croma diminui.
 * Assim o contraste de cada par é o mesmo do roxo, em qualquer cor de jogo.
 */

/** Matiz OKLCH do roxo da marca (brand-500 no tema roxo, #9249f7): o ponto de partida do giro. */
const BRAND_HUE = toOklch([0x92 / 255, 0x49 / 255, 0xf7 / 255])[2];

/** Giro de matiz, em graus OKLCH, do roxo da marca até a cor da capa (matiz HSL, como sai de `useCoverHue`). */
export function gameHueShift(hue: number): number {
  return Math.round(toOklch(hslRgb(((hue % 360) + 360) % 360, 0.916, 0.627))[2] - BRAND_HUE);
}

export type GameColorStyle = Record<`--${string}`, string>;
type Entry = { name: `--${string}`; value: string; colors: string[] };
const cache = new Map<number, GameColorStyle>();

/** Os tokens roxos com o matiz do jogo, prontos para o `style` do cartão. Sem matiz, nada muda e fica a cor do tema. */
export function gameColorStyle(hue: number | null | undefined): GameColorStyle | undefined {
  if (hue == null) return undefined;
  const shift = gameHueShift(hue);
  const hit = cache.get(shift);
  if (hit) return hit;
  const style: GameColorStyle = {};
  for (const t of tokens as Entry[]) {
    let v = t.value;
    for (const c of t.colors) v = v.split(c).join(rotateColor(c, shift));
    style[t.name] = v;
  }
  cache.set(shift, style);
  return style;
}
