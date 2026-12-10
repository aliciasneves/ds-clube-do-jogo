import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from '@storybook/test';
import { ClubGameVoteCard, type ClubGameVoteCardProps, type Vote, type Voter } from './ClubGameVoteCard';

const witcher = {
  title: 'The Witcher 3: Wild Hunt',
  year: 2015,
  cover: 'images/game-cover-witcher3.jpg',
  genres: ['RPG', 'Ação', 'Mundo aberto'],
  platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch'],
};
const voters: Voter[] = [
  { name: 'Bruno Lima', initials: 'BL', hue: 320, vote: 'maybe' },
  { name: 'Tainá Nunes', initials: 'TN', hue: 160, vote: 'yes' },
  { name: 'Ana Costa', initials: 'AC', hue: 265, vote: 'yes' },
  { name: 'João Pedro', initials: 'JP', hue: 170, vote: 'no' },
];
const me: Voter = { name: 'Você', initials: 'EU', hue: 265, vote: 'yes' };

/** Guarda o voto e ajusta as contagens, como a tela de votação faria. */
function WithVote(props: ClubGameVoteCardProps) {
  const [vote, setVote] = useState<Vote | null>(props.vote ?? null);
  const counts = { ...props.counts };
  if (props.vote) counts[props.vote] -= 1;
  if (vote) counts[vote] += 1;
  const list = vote ? [{ ...me, vote }, ...(props.voters ?? [])] : props.voters;
  return <ClubGameVoteCard {...props} vote={vote} counts={counts} voters={list} onVote={(v) => { setVote(v); props.onVote?.(v); }} />;
}

const meta = {
  title: 'Componentes/Específicos/ClubGameVoteCard',
  component: ClubGameVoteCard,
  decorators: [(S) => <div style={{ width: '100%', maxWidth: 361 }}><S /></div>],
  args: { game: witcher, vote: null, counts: { no: 1, maybe: 1, yes: 2 }, voters, onVote: fn(), onSeeVotes: fn() },
  render: (a) => <WithVote {...a} />,
} satisfies Meta<typeof ClubGameVoteCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: 'Sem voto',
  play: async ({ canvasElement, args }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole('radio', { name: 'Jogaria' }));
    await expect(c.getByRole('radio', { name: 'Jogaria, 3 pessoas' })).toHaveAttribute('aria-checked', 'true');
    await userEvent.keyboard('{ArrowLeft}');
    await expect(c.getByRole('radio', { name: 'Neutro, 2 pessoas' })).toHaveFocus();
    await userEvent.click(c.getByRole('button', { name: 'Ver votos de The Witcher 3: Wild Hunt' }));
    await expect(args.onSeeVotes).toHaveBeenCalled();
  },
};

export const Voted: Story = { name: 'Votado', args: { vote: 'no', counts: { no: 2, maybe: 1, yes: 2 } } };

export const YesBlocked: Story = {
  name: 'Limite de Jogaria',
  args: { yesBlocked: true },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    const yes = c.getByRole('radio', { name: 'Jogaria' });
    await expect(yes).toHaveAttribute('aria-disabled', 'true');
    await expect(yes).toHaveAccessibleDescription('Desmarque um jogo para trocar o voto');
  },
};

export const Minimal: Story = {
  name: 'Sem capa, sem votos',
  args: { game: { title: 'Outer Wilds', year: 2019 }, voters: [], counts: { no: 0, maybe: 0, yes: 0 } },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await expect(c.getByText('Nenhum voto ainda')).toBeVisible();
    await expect(c.queryByRole('button', { name: /Ver votos/ })).toBeNull();
  },
};
