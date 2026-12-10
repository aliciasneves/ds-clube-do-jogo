import React from 'react';
import { themes } from '@storybook/theming';
import { DocsContainer } from '@storybook/blocks';
import '../design-system/src/styles/global.css';
import '../design-system/src/docs/sb-docs.css';
import '../design-system/src/docs/copyFeedback.js';
import '../design-system/src/glass/lens';

// O tema fica no <html>: todos os tokens são calculados ali.
const apply = (g = {}) => {
  document.documentElement.dataset.theme = g.tema ?? 'roxo';
};

const font = '"Inter", system-ui, sans-serif';
const docsTheme = { ...themes.dark, appContentBg: '#060310', appBg: '#0d0717', barBg: 'rgba(13,7,23,0.6)', textColor: '#e5d5fd', appBorderColor: 'rgba(255,255,255,0.08)', appBorderRadius: 18, fontBase: font, colorPrimary: '#ac75f9', colorSecondary: '#ac75f9' };

// Páginas só de texto não passam pelos decorators: o contêiner da documentação também aplica o tema.
function ThemedDocs({ children, context }) {
  const g = context.store.userGlobals.globals;
  apply(g);
  return <DocsContainer context={context} theme={docsTheme}>{children}</DocsContainer>;
}

/** @type { import('@storybook/react').Preview } */
export default {
  globalTypes: {
    tema: {
      description: 'Esquema de cores',
      toolbar: { title: 'Tema', icon: 'paintbrush', dynamicTitle: true, items: [{ value: 'roxo', title: 'Roxo' }, { value: 'vermelho', title: 'Vermelho' }, { value: 'rosa', title: 'Rosa' }] },
    },
  },
  initialGlobals: { tema: 'roxo' },
  parameters: {
    layout: 'padded',
    docs: {
      container: ThemedDocs,
      canvas: { sourceState: 'hidden' },
    },
    // O fundo vem do token da página, que segue o tema
    backgrounds: { disable: true },
    controls: { expanded: true, matchers: { color: /(background|color)$/i } },
    a11y: {
      // Regras WCAG 2.0/2.1/2.2 nível A e AA
      options: { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] } },
    },
    options: {
      storySort: { order: ['Introdução', 'Fundamentos', ['Cor', 'Tipografia', 'Espaço e forma', 'Vidro', 'Movimento'], 'Padrões', ['Escolha única', 'Cor do jogo', 'Controles sobre imagens'], 'Componentes', ['Gerais', 'Específicos'], 'Templates'] },
    },
  },
  decorators: [
    (Story, ctx) => {
      apply(ctx.globals);
      return (
      <div lang="pt-BR" className="cj-root">
        <Story />
      </div>
      );
    },
  ],
};
