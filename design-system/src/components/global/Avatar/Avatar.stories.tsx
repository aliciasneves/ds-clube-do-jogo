import type { Meta, StoryObj } from '@storybook/react';
import { Avatar, AvatarGroup } from './Avatar';

const people = [
  { name: 'Ana Ribeiro', initials: 'AR', hue: 200 },
  { name: 'Bruno Lima', initials: 'BR', hue: 320 },
  { name: 'Carla Souza', initials: 'CS', hue: 40 },
  { name: 'Diego Melo', initials: 'DM', hue: 140 },
  { name: 'Eva Prado', initials: 'EP', hue: 265 },
];

const meta = {
  title: 'Componentes/Gerais/Avatar',
  component: Avatar,
  args: { name: 'Ana Ribeiro', initials: 'AR', hue: 200, size: 44 },
  argTypes: { hue: { control: { type: 'range', min: 0, max: 360 } } },
  parameters: {
    docs: { description: { component: 'Use `decorative` quando o nome já está escrito ao lado (ex.: linha de pessoa), para o leitor de tela não ler duas vezes.' } },
  },
} satisfies Meta<typeof Avatar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { name: 'Padrão' };
export const Sizes: Story = {
  name: 'Tamanhos',
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--cj-theme-space-3)', alignItems: 'center' }}>
      {([24, 28, 32, 44] as const).map((s) => <Avatar key={s} name="Bruno Lima" initials="BR" hue={320} size={s} />)}
    </div>
  ),
};
export const Group: Story = { name: 'Grupo', render: () => <AvatarGroup people={people} total={15} /> };
