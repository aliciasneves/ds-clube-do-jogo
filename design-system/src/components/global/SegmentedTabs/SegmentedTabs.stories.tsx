import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { expect, userEvent, within } from '@storybook/test';
import {
  IconArticle, IconDeviceGamepad2, IconDeviceGamepad2Filled, IconListDetails, IconUsers, IconUsersFilled,
  IconListCheck, IconListCheckFilled, IconBooks, IconBooksFilled,
} from '../../../icons';
import { SegmentedTabs, type TabItem } from './SegmentedTabs';

const ic = (C: typeof IconArticle) => <C size={20} stroke={2} />;

const exploreTabs: TabItem[] = [
  { key: 'posts', label: 'Posts', icon: ic(IconArticle), panel: <p>Lista de posts…</p> },
  { key: 'games', label: 'Jogos', icon: ic(IconDeviceGamepad2), panel: <p>Catálogo de jogos…</p> },
  { key: 'lists', label: 'Listas', icon: ic(IconListDetails), panel: <p>Listas da comunidade…</p> },
  { key: 'people', label: 'Pessoas', icon: ic(IconUsers), panel: <p>Pessoas para seguir…</p> },
];

function Controlled(props: { items: TabItem[]; iconOnly?: boolean; labelOnSelected?: boolean; appearance?: 'pill' | 'underline'; label: string }) {
  const [v, setV] = useState(props.items[0].key);
  return <SegmentedTabs {...props} value={v} onChange={setV} />;
}

const meta = {
  title: 'Componentes/Gerais/SegmentedTabs',
  component: SegmentedTabs,
  parameters: {
    docs: {
      description: {
        component:
          'Abas no padrão WAI-ARIA (`tablist`/`tab`/`tabpanel`). Teclado: **←/→** trocam de aba (com ativação automática), **Home/End** vão às pontas, **Tab** sai do grupo para o painel. ' +
          'Na versão só-ícone o texto continua no DOM como `cj-visually-hidden`. O indicador anima por tokens de motion e é desligado com `prefers-reduced-motion`.',
      },
    },
  },
} satisfies Meta<typeof SegmentedTabs>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Pill: Story = {
  name: 'Padrão',
  args: { items: exploreTabs, value: 'posts', onChange: () => {}, label: 'Seções do Explorar' },
  render: (a) => <Controlled items={a.items} label={a.label} />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole('tab', { name: 'Posts' }));
    await userEvent.keyboard('{ArrowRight}');
    await expect(c.getByRole('tab', { name: 'Jogos' })).toHaveAttribute('aria-selected', 'true');
    await expect(c.getByRole('tab', { name: 'Jogos' })).toHaveFocus();
    await userEvent.keyboard('{End}');
    await expect(c.getByRole('tab', { name: 'Pessoas' })).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}');
    await expect(c.getByRole('tab', { name: 'Posts' })).toHaveFocus();
    await expect(c.getByRole('tabpanel')).toHaveTextContent('Lista de posts');
  },
};

export const IconOnly: Story = {
  name: 'Texto só na ativa',
  args: { items: [], value: '', onChange: () => {}, label: 'Seções do clube' },
  render: () => (
    <Controlled
      label="Seções do clube"
      appearance="underline"
      labelOnSelected
      items={[
        { key: 'now', label: 'Agora', icon: ic(IconDeviceGamepad2), activeIcon: ic(IconDeviceGamepad2Filled), panel: <p>Jogo do mês</p> },
        { key: 'activity', label: 'Atividades', icon: ic(IconListCheck), activeIcon: ic(IconListCheckFilled), dot: true, dotLabel: 'votação pendente', panel: <p>Atividades</p> },
        { key: 'members', label: 'Membros', icon: ic(IconUsers), activeIcon: ic(IconUsersFilled), panel: <p>Membros</p> },
        { key: 'shelf', label: 'Estante', icon: ic(IconBooks), activeIcon: ic(IconBooksFilled), panel: <p>Estante</p> },
      ]}
    />
  ),
};

export const TextOnly: Story = {
  name: 'Só texto',
  args: { items: [], value: '', onChange: () => {}, label: 'Filtro de feed' },
  render: () => <Controlled label="Filtro de feed" items={[{ key: 'all', label: 'Todos' }, { key: 'friends', label: 'Amigos' }]} />,
};
