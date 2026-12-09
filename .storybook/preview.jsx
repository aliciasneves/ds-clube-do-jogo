import React from 'react';
import { themes } from '@storybook/theming';
import '../src/styles/global.css';
import '../src/docs/sb-docs.css';
import '../src/docs/copyFeedback.js';

/** @type { import('@storybook/react').Preview } */
export default {
  parameters: {
    layout: 'padded',
    docs: {
      theme: { ...themes.dark, appContentBg: '#060310', appBg: '#0d0717', barBg: 'rgba(13,7,23,0.6)', textColor: '#e5d5fd', appBorderColor: 'rgba(255,255,255,0.08)', appBorderRadius: 18, fontBase: '"Inter", system-ui, sans-serif', colorPrimary: '#ac75f9', colorSecondary: '#ac75f9' },
      canvas: { sourceState: 'hidden' },
    },
    backgrounds: {
      default: 'página',
      values: [
        { name: 'página', value: '#060310' },
        { name: 'card', value: '#110821' },
      ],
    },
    controls: { expanded: true, matchers: { color: /(background|color)$/i } },
    a11y: {
      // Regras WCAG 2.0/2.1/2.2 nível A e AA
      options: { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] } },
    },
    options: {
      storySort: { order: ['Introdução', 'Fundamentos', ['Cor', 'Tipografia', 'Espaço e forma', 'Vidro', 'Movimento'], 'Componentes', 'Páginas'] },
    },
  },
  decorators: [
    (Story) => (
      <div lang="pt-BR" className="cj-root">
        <Story />
      </div>
    ),
  ],
};
