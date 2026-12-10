import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { DefaultGameCover } from './DefaultGameCover';
import { games, gameMenuActions, useGameQuickActions } from '../../../fixtures';


const meta = {
  title: 'Componentes/Específicos/DefaultGameCover',
  component: DefaultGameCover,
  args: {
    game: games[0],
    onOpen: fn(),
    moreActions: gameMenuActions(fn()),
  },
  argTypes: { moreActions: { control: false }, quickActions: { control: false }, extra: { control: false } },
  render: function Render(a) {
    const quick = useGameQuickActions();
    return <DefaultGameCover {...a} quickActions={quick} />;
  },
  parameters: {
    docs: {
      description: {
        component:
          'Capa é decorativa (`alt=""`) porque o título está ao lado — evita leitura duplicada. O cartão inteiro é clicável via link estendido; ' +
          '“Mais opções” é um botão separado, alcançável por teclado, com nome que inclui o jogo (“Mais opções para Disco Elysium”) (WCAG 2.1.1).',
      },
    },
  },
} satisfies Meta<typeof DefaultGameCover>;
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
    <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--cj-theme-space-4) var(--cj-theme-space-3)', listStyle: 'none', padding: 0, margin: 0 }} aria-label="Jogos">
      {games.map((g) => <li key={g.title}><DefaultGameCover game={g} onMore={() => {}} /></li>)}
    </ul>
  ),
};
