import { addons } from '@storybook/manager-api';
import { create } from '@storybook/theming/create';
import base from '../design-system/src/generated/tokens/tokens.json';
import themes from '../design-system/src/generated/tokens/themes.json';

// A interface do Storybook (barra lateral e barra de ferramentas) segue o tema escolhido.
// As cores saem dos mesmos tokens do sistema.
/** Valor resolvido de um token no tema pedido. */
function token(theme, name) {
  const value = base[name];
  if (!themes[theme]) return value;
  // O tema troca as definições: acha a definição roxa com esse valor e devolve a do tema.
  const flat = (v) => String(v).replace(/\s+/g, '');
  for (const [def, v] of Object.entries(themes[theme])) if (flat(base[def]) === flat(value)) return v;
  return value;
}

// O tema do Storybook mistura cores com funções próprias, que se perdem com transparência: cores translúcidas viram sólidas sobre o fundo.
const rgb = (c) => (c[0] === '#' ? [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)).concat(1) : c.match(/[\d.]+/g).map(Number).concat(1).slice(0, 4));
function solid(color, bg) {
  const [r, g, b, a] = rgb(color), [R, G, B] = rgb(bg);
  return a === 1 ? color : `rgb(${[r * a + R * (1 - a), g * a + G * (1 - a), b * a + B * (1 - a)].map(Math.round).join(', ')})`;
}

function theme(name = 'roxo') {
  const raw = (n) => token(name, `cj-theme-color-${n}`);
  const bg = raw('background-default-strong');
  const t = (n) => solid(raw(n), bg);
  return create({
    base: 'dark',
    brandTitle: 'Clube do Jogo · Design System',
    colorPrimary: t('content-brand'),
    colorSecondary: t('content-brand'),
    appBg: bg,
    appContentBg: t('background-default'),
    appPreviewBg: t('background-default'),
    appBorderColor: t('border-default'),
    appBorderRadius: 16,
    inputBorderRadius: 12,
    barBg: bg,
    barTextColor: t('content-default-subtle'),
    barSelectedColor: t('content-brand'),
    textColor: t('content-default'),
    textMutedColor: t('content-default-muted'),
    fontBase: '"Inter", system-ui, sans-serif',
  });
}

// Variáveis usadas por manager-head.html (fundo, item selecionado, foco)
function cssVars(name = 'roxo') {
  const t = (n) => token(name, `cj-theme-color-${n}`);
  const root = document.documentElement.style;
  root.setProperty('--sb-bg', t('background-default-strong'));
  root.setProperty('--sb-brand', t('background-brand'));
  root.setProperty('--sb-accent', t('content-brand'));
  root.setProperty('--sb-text', t('content-default'));
  root.setProperty('--sb-glow', '22%');
}

addons.setConfig({ theme: theme() });
cssVars();

addons.register('cj-tema', (api) => {
  let last = '';
  const apply = ({ globals = {} } = {}) => {
    const key = globals.tema ?? 'roxo';
    if (key === last) return;
    last = key;
    api.setOptions({ theme: theme(key) });
    cssVars(key);
  };
  const channel = addons.getChannel();
  channel.on('setGlobals', apply);
  channel.on('globalsUpdated', apply);
});
