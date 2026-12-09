import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { IconShare, IconBookmark, IconCheck } from '@tabler/icons-react';
import { GameCard } from './GameCard';
import { games } from '../../fixtures';


const meta = {
  title: 'Componentes/GameCard',
  component: GameCard,
  args: {
    game: games[0],
    onOpen: fn(),
    moreActions: [
      { key: 'played', label: 'Marcar como jogado', icon: <IconCheck size={20} stroke={2} />, onSelect: fn() },
      { key: 'save', label: 'Salvar na lista', icon: <IconBookmark size={20} stroke={2} />, onSelect: fn() },
      { key: 'share', label: 'Compartilhar', icon: <IconShare size={20} stroke={2} />, onSelect: fn() },
    ],
  },
  argTypes: { moreActions: { control: false }, extra: { control: false } },
  parameters: {
    docs: {
      description: {
        component:
          'Capa é decorativa (`alt=""`) porque o título está ao lado — evita leitura duplicada. O cartão inteiro é clicável via link estendido; ' +
          '“Mais opções” é um botão separado, alcançável por teclado, com nome que inclui o jogo (“Mais opções para Disco Elysium”) (WCAG 2.1.1).',
      },
    },
  },
} satisfies Meta<typeof GameCard>;
export default meta;
type Story = StoryObj<typeof meta>;
const single: Story['decorators'] = [(S) => <div style={{ width: '100%', maxWidth: 170 }}><S /></div>];

export const Default: Story = { name: 'Padrão', decorators: single };
export const NoCover: Story = { name: 'Sem capa', args: { game: games[5] }, decorators: single };
export const Row: Story = { name: 'Linha', args: { layout: 'row' }, decorators: [(S) => <div style={{ width: '100%', maxWidth: 380 }}><S /></div>] };
export const GridOfGames: Story = {
  name: 'Catálogo',
  decorators: [(S) => <div style={{ width: '100%', maxWidth: 380 }}><S /></div>],
  render: () => (
    <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px 12px', listStyle: 'none', padding: 0, margin: 0 }} aria-label="Jogos">
      {games.map((g) => <li key={g.title}><GameCard game={g} onMore={() => {}} /></li>)}
    </ul>
  ),
};
