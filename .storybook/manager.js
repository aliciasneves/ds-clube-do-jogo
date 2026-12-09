import { addons } from '@storybook/manager-api';
import { create } from '@storybook/theming/create';

addons.setConfig({
  theme: create({
    base: 'dark',
    brandTitle: 'Clube do Jogo · Design System',
    colorPrimary: '#ac75f9',
    colorSecondary: '#ac75f9',
    appBg: '#0d0717',
    appContentBg: '#060310',
    appBorderColor: 'rgba(255,255,255,0.08)',
    appBorderRadius: 16,
    inputBorderRadius: 12,
    appPreviewBg: '#060310',
    barBg: '#0d0717',
    textColor: '#e5d5fd',
    fontBase: '"Inter", system-ui, sans-serif',
  }),
});
