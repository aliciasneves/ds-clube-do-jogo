import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from '@storybook/test';
import { ClubGameCover } from './ClubGameCover';

const witcher = {
  title: 'The Witcher 3: Wild Hunt',
  year: 2015,
  cover: 'images/game-cover-witcher3.jpg',
  genres: ['RPG', 'Ação', 'Mundo aberto'],
  platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch'],
};

const meta = {
  title: 'Componentes/Específicos/ClubGameCover',
  component: ClubGameCover,
  args: { title: 'Grand Theft Auto VI', year: 2026, cover: 'images/game-cover-gta6.jpg', hue: 265 },
  argTypes: {
    variant: { control: 'inline-radio', options: ['cover', 'full'] },
    hue: { control: { type: 'range', min: 0, max: 359 } },
  },
  parameters: {
    docs: {
      description: {
        component:
          'A capa é sempre decorativa (`alt=""`). Na variante `cover` o card inteiro vira uma imagem com nome (“Grand Theft Auto VI, 2026”); ' +
          'use `decorative` quando o texto ao lado já nomeia o jogo. Na variante `full` o título, o ano, os gêneros e as plataformas são texto de verdade.',
      },
    },
  },
} satisfies Meta<typeof ClubGameCover>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: 'Padrão',
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await expect(c.getByRole('img', { name: 'Grand Theft Auto VI, 2026' })).toBeInTheDocument();
  },
};

export const Full: Story = {
  name: 'Completo',
  args: { ...witcher, hue: undefined, variant: 'full' },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await expect(c.getByText('The Witcher 3: Wild Hunt')).toBeVisible();
    await expect(c.getByRole('list', { name: 'Gêneros' }).children).toHaveLength(3);
  },
};

export const Sizes: Story = {
  name: 'Tamanhos',
  render: (a) => (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 'var(--cj-theme-space-4)' }}>
      <ClubGameCover {...a} width={88} />
      <ClubGameCover {...a} width={96} />
      <ClubGameCover {...a} width={128} />
    </div>
  ),
};

export const NoCover: Story = {
  name: 'Sem capa',
  args: { title: 'Outer Wilds', year: 2019, cover: undefined, hue: undefined },
  render: (a) => (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--cj-theme-space-6)', flexWrap: 'wrap' }}>
      <ClubGameCover {...a} />
      <ClubGameCover {...a} variant="full" width={280} genres={['Aventura', 'Mistério']} platforms={['PC', 'PlayStation', 'Xbox']} />
    </div>
  ),
};
