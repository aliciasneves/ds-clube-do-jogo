import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { expect, userEvent, within } from '@storybook/test';
import { IconPlayerPlay, IconPlayerPause, IconCheck } from '@tabler/icons-react';
import { ChoiceGroup, type Choice } from './ChoiceGroup';

function Controlled(p: { label: string; options: Choice[]; appearance?: 'text' | 'icon'; showLabel?: boolean; initial?: string | null }) {
  const [v, setV] = useState<string | null>(p.initial ?? null);
  return <ChoiceGroup {...p} value={v} onChange={setV} />;
}

const rsvp: Choice[] = [
  { value: 'yes', label: 'Sim' },
  { value: 'maybe', label: 'Talvez' },
  { value: 'no', label: 'Não' },
];
const status: Choice[] = [
  { value: 'playing', label: 'Jogando', count: 9, countLabel: '9 jogando', icon: <IconPlayerPlay size={20} stroke={2} /> },
  { value: 'stopped', label: 'Parei', count: 2, countLabel: '2 pararam', icon: <IconPlayerPause size={20} stroke={2} /> },
  { value: 'finished', label: 'Terminei', count: 4, countLabel: '4 terminaram', icon: <IconCheck size={20} stroke={2} /> },
];

const meta = {
  title: 'Componentes/ChoiceGroup',
  component: ChoiceGroup,
  args: { label: 'Você vai?', options: rsvp, value: null, onChange: () => {} },
  parameters: {
    docs: {
      description: {
        component:
          'Escolha única em pílulas (`radiogroup`). Setas movem e selecionam; Tab entra na opção marcada. O selecionado muda fundo, texto **e** borda (6.48:1), então não depende só de cor.',
      },
    },
  },
} satisfies Meta<typeof ChoiceGroup>;
export default meta;
type Story = StoryObj<typeof meta>;

export const RSVP: Story = {
  name: 'Padrão',
  render: () => <Controlled label="Você vai?" showLabel options={rsvp} />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await userEvent.tab();
    await expect(c.getByRole('radio', { name: 'Sim' })).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}');
    await expect(c.getByRole('radio', { name: 'Talvez' })).toHaveAttribute('aria-checked', 'true');
  },
};
export const GameStatus: Story = {
  name: 'Ícone e contagem',
  render: () => <Controlled label="Seu status no jogo" appearance="icon" options={status} initial="playing" />,
};
