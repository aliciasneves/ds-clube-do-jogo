import type { Meta, StoryObj } from '@storybook/react';
import { expect, within } from '@storybook/test';
import { GenrePills } from './GenrePills';

const meta = {
  title: 'Componentes/Específicos/GenrePills',
  component: GenrePills,
  args: { genres: ['RPG', 'Ação', 'Mundo aberto', 'Fantasia'], hue: 0 },
  argTypes: { hue: { control: { type: 'range', min: 0, max: 359 } } },
  decorators: [(S) => <div style={{ width: '100%', maxWidth: 220 }}><S /></div>],
} satisfies Meta<typeof GenrePills>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Fit: Story = {
  name: 'Padrão',
  play: async ({ canvasElement }) => {
    const list = within(canvasElement).getByRole('list', { name: 'Gêneros' });
    await expect(within(list).getByText(/^e mais /)).toBeInTheDocument();
  },
};
export const Limit: Story = { name: 'Limite fixo', args: { limit: 3 } };
export const NoColor: Story = { name: 'Sem cor do jogo', args: { hue: null } };
