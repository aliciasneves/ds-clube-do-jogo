import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from '@storybook/test';
import { ClubGameCard, type ClubGameCardProps, type GameStatus } from './ClubGameCard';

const gta = { title: 'Grand Theft Auto VI', year: 2026, cover: 'images/game-cover-gta6.jpg', hue: 265, genres: ['Ação', 'Mundo aberto', 'Aventura'] };
const witcher = { title: 'The Witcher 3: Wild Hunt', year: 2015, cover: 'images/game-cover-witcher3.jpg', genres: ['RPG', 'Ação', 'Mundo aberto'] };
const rdr = { title: 'Red Dead Redemption 2', year: 2018, cover: 'images/game-cover-rdr.jpg' };
const pathfinder = { title: 'Pathfinder: Wrath of the Righteous', year: 2021, cover: 'images/game-cover-pathfinder.jpg' };
/** Guarda o status escolhido, como a tela do clube faria. */
function WithStatus(props: ClubGameCardProps) {
  const [status, setStatus] = useState<GameStatus | undefined>(props.status);
  const base = props.progress ?? { playing: 0, stopped: 0, abandoned: 0, finished: 0 };
  const progress = { ...base };
  if (props.status) progress[props.status] -= 1;
  if (status) progress[status] += 1;
  return <ClubGameCard {...props} status={status} progress={progress} onStatusChange={(s) => { setStatus(s); props.onStatusChange?.(s); }} />;
}

const meta = {
  title: 'Componentes/Específicos/ClubGameCard',
  component: ClubGameCard,
  decorators: [(S) => <div style={{ width: '100%', maxWidth: 361 }}><S /></div>],
  args: {
    game: gta,
    variant: 'current',
    period: 'Nov/2026',
    daysLeft: 6,
    progress: { playing: 9, stopped: 2, abandoned: 1, finished: 4 },
    status: 'playing',
    onPublish: fn(),
    onStatusChange: fn(),
    onOpen: fn(),
  },
  argTypes: { variant: { control: 'inline-radio', options: ['current', 'month', 'shelf', 'tile'] } },
  render: (a) => <WithStatus {...a} />,
} satisfies Meta<typeof ClubGameCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Current: Story = {
  name: 'Jogo do mês',
  play: async ({ canvasElement, args }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole('button', { name: 'Publicar' }));
    await expect(args.onPublish).toHaveBeenCalled();
    await userEvent.click(c.getByRole('radio', { name: /Parei/ }));
    await expect(c.getByRole('radio', { name: 'Parei, 3 pararam' })).toHaveAttribute('aria-checked', 'true');
    await userEvent.click(c.getByRole('radio', { name: /Abandonei/ }));
    await expect(c.getByRole('radio', { name: 'Abandonei, 2 abandonaram' })).toHaveAttribute('aria-checked', 'true');
    await expect(c.getByRole('radio', { name: 'Parei, 2 pararam' })).toHaveAttribute('aria-checked', 'false');
  },
};

export const GameColor: Story = {
  name: 'Cor do jogo',
  args: { game: witcher, daysLeft: 12 },
};

export const NoGenres: Story = {
  name: 'Sem gêneros',
  args: { game: { ...gta, genres: [] }, daysLeft: 1 },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await expect(c.queryByRole('list', { name: 'Gêneros' })).toBeNull();
    await expect(c.getByText('Nov/2026 · falta 1 dia')).toBeVisible();
  },
};

export const Month: Story = {
  name: 'Mês passado',
  args: { game: witcher, variant: 'month', period: 'Outubro 2026', status: 'finished', progress: { playing: 3, stopped: 4, abandoned: 2, finished: 8 } },
  render: (a) => <ClubGameCard {...a} />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await expect(c.getByRole('list', { name: 'Progresso do clube' })).toHaveTextContent('8 finalizaram, incluindo você');
    await expect(c.getByRole('list', { name: 'Progresso do clube' })).toHaveTextContent('2 abandonaram');
    await expect(c.queryByRole('button', { name: 'Publicar' })).toBeNull();
  },
};

export const MonthNone: Story = {
  name: 'Mês passado: sem status',
  args: { ...Month.args, status: undefined },
  render: (a) => <ClubGameCard {...a} />,
};

export const Shelf: Story = {
  name: 'Estante',
  args: { variant: 'shelf', period: 'Novembro 2026', rating: 4.5, finished: 4, members: 15 },
  render: (a) => <ClubGameCard {...a} />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await expect(c.getByRole('link', { name: /Novembro 2026.*Grand Theft Auto VI.*Nota do clube: 4,5.*4\/15 finalizaram/ })).toBeVisible();
  },
};

export const ShelfList: Story = {
  name: 'Estante em lista',
  render: () => (
    <ul style={{ display: 'grid', gap: 'var(--cj-theme-space-3)', listStyle: 'none', padding: 0, margin: 0 }}>
      <li><ClubGameCard variant="shelf" game={gta} period="Novembro 2026" rating={4.5} finished={4} members={15} /></li>
      <li><ClubGameCard variant="shelf" game={witcher} period="Outubro 2026" rating={5} finished={12} members={15} /></li>
      <li><ClubGameCard variant="shelf" game={{ title: 'Outer Wilds', year: 2019 }} period="Setembro 2026" rating={3} finished={0} members={15} /></li>
    </ul>
  ),
};

export const Tile: Story = {
  name: 'Mosaico',
  render: () => (
    <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', columnGap: 'var(--cj-theme-space-3)', rowGap: 'var(--cj-theme-space-5)', listStyle: 'none', padding: 0, margin: 0 }}>
      <li><ClubGameCard variant="tile" game={gta} period="Novembro 2026" rating={4.5} finished={4} members={15} /></li>
      <li><ClubGameCard variant="tile" game={rdr} period="Outubro 2026" rating={4} finished={11} members={15} /></li>
      <li><ClubGameCard variant="tile" game={pathfinder} period="Setembro 2026" rating={3.5} finished={6} members={15} /></li>
      <li><ClubGameCard variant="tile" game={witcher} period="Agosto 2026" rating={5} finished={12} members={15} /></li>
    </ul>
  ),
};
