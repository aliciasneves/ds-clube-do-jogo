import type { Meta, StoryObj } from '@storybook/react';
import { IconStarFilled } from '@tabler/icons-react';
import { Tag } from './Tag';

const meta = {
  title: 'Componentes/Tag',
  component: Tag,
  args: { children: 'Ação' },
  argTypes: { icon: { control: false } },
} satisfies Meta<typeof Tag>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Genre: Story = { name: 'Padrão' };
export const Release: Story = { name: 'Lançamento', args: { variant: 'release', children: 'Lançamento', icon: <IconStarFilled size={16} /> } };
export const Count: Story = { name: 'Contagem', args: { variant: 'count', children: '12 jogos' } };
export const GenreList: Story = {
  name: 'Lista de gêneros',
  render: () => (
    <ul aria-label="Gêneros" style={{ display: 'flex', gap: 6, listStyle: 'none', padding: 0, margin: 0 }}>
      {['Ação', 'Mundo aberto', 'Aventura'].map((g) => (
        <li key={g}><Tag>{g}</Tag></li>
      ))}
    </ul>
  ),
};
