import type { Meta, StoryObj } from '@storybook/react';
import { IconStarFilled } from '../../../icons';
import { Tag } from './Tag';

const meta = {
  title: 'Componentes/Gerais/Tag',
  component: Tag,
  args: { children: 'Ação' },
  argTypes: { icon: { control: false }, hue: { control: { type: 'range', min: 0, max: 359 } } },
} satisfies Meta<typeof Tag>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Genre: Story = { name: 'Padrão' };
export const GameColor: Story = {
  name: 'Cor do jogo',
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--cj-theme-space-2)' }}>
      {[
        { hue: 0, g: 'Ação' },
        { hue: 45, g: 'Aventura' },
        { hue: 140, g: 'Mundo aberto' },
        { hue: 200, g: 'Estratégia' },
        { hue: 330, g: 'Ritmo' },
      ].map((t) => <Tag key={t.hue} hue={t.hue}>{t.g}</Tag>)}
    </div>
  ),
};
export const Release: Story = { name: 'Lançamento', args: { variant: 'release', children: 'Lançamento', icon: <IconStarFilled size={16} /> } };
export const Count: Story = { name: 'Contagem', args: { variant: 'count', children: '12 jogos' } };
