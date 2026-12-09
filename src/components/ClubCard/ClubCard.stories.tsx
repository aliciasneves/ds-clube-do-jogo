import type { Meta, StoryObj } from '@storybook/react';
import { ClubCard } from './ClubCard';

const members = [
  { name: 'Ana Ribeiro', initials: 'AR', hue: 200 },
  { name: 'Bruno Lima', initials: 'BR', hue: 320 },
  { name: 'Carla Souza', initials: 'CS', hue: 40 },
  { name: 'Diego Melo', initials: 'DM', hue: 140 },
];

const meta = {
  title: 'Componentes/ClubCard',
  component: ClubCard,
  decorators: [(S) => <div style={{ width: '100%', maxWidth: 360 }}><S /></div>],
  args: {
    name: 'Noir & Neon',
    cover: '/images/club-cover-1.png',
    memberCount: 15,
    members,
    isAdmin: true,
    votingOpen: true,
    currentGame: { title: 'Grand Theft Auto VI', month: 'novembro', cover: '/images/game-cover-gta6.jpg' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Todo texto sobre a capa fica num painel com véu `background-media-scrim` + blur. Iniciais dos avatares usam texto escuro sobre fundo pastel (≥ 7:1). ' +
          'O cartão sem capa usa `background-media-fallback` (teal-700, 5.32:1 com texto branco).',
      },
    },
  },
} satisfies Meta<typeof ClubCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { name: 'Padrão' };
export const NoGame: Story = { name: 'Sem jogo do mês', args: { currentGame: undefined, isAdmin: false } };
export const NoCover: Story = { name: 'Sem capa', args: { cover: undefined, votingOpen: false } };
