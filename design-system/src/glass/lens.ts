/**
 * Lente do vidro: um filtro SVG que curva o fundo perto das bordas da superfície.
 *
 * Só o Chromium aplica filtros SVG dentro de `backdrop-filter`. O Safari diz que aceita,
 * mas não desenha, então ele fica de fora pelo user agent, igual ao app.
 * Quando a lente funciona, `<html data-cj-lens>` troca o filtro do vidro pelos tokens `filter-lens-*`.
 */
const ID = 'cj-lens';

const map = (x2: number, y2: number, c: string, mid: string, a: number, b: number) =>
  'data:image/svg+xml,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" preserveAspectRatio="none"><defs>` +
      `<linearGradient id="g" x1="0" x2="${x2}" y1="0" y2="${y2}">` +
      `<stop offset="0" stop-color="${c}"/><stop offset="${a}" stop-color="${mid}"/>` +
      `<stop offset="${b}" stop-color="${mid}"/><stop offset="1" stop-color="#000000"/>` +
      `</linearGradient></defs><rect width="100" height="100" fill="url(#g)"/></svg>`,
  );

/** Mapa horizontal no canal vermelho e vertical no verde: 50% no meio, desloca só nas bordas. */
const MARKUP =
  `<filter id="${ID}" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">` +
  `<feImage href="${map(1, 0, '#ff0000', '#800000', 0.14, 0.86)}" preserveAspectRatio="none" result="mx"/>` +
  `<feImage href="${map(0, 1, '#00ff00', '#008000', 0.3, 0.7)}" preserveAspectRatio="none" result="my"/>` +
  `<feBlend in="mx" in2="my" mode="screen" result="map"/>` +
  `<feDisplacementMap in="SourceGraphic" in2="map" scale="22" xChannelSelector="R" yChannelSelector="G"/>` +
  `</filter>`;

export function lensSupported(): boolean {
  if (typeof CSS === 'undefined' || typeof navigator === 'undefined') return false;
  const safari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
  return !safari && CSS.supports('backdrop-filter', `url(#${ID})`);
}

export function installLens(doc: Document = document): void {
  if (!doc?.body || doc.getElementById(ID)) return;
  const svg = doc.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('width', '0');
  svg.setAttribute('height', '0');
  svg.setAttribute('style', 'position:absolute;width:0;height:0;overflow:hidden');
  svg.innerHTML = MARKUP;
  doc.body.prepend(svg);
  if (lensSupported()) doc.documentElement.dataset.cjLens = '';
}

if (typeof document !== 'undefined') {
  if (document.body) installLens();
  else document.addEventListener('DOMContentLoaded', () => installLens(), { once: true });
}
