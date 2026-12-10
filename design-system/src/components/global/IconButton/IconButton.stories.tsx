import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { expect, fn, userEvent, within } from '@storybook/test';
import { IconBell, IconBookmark, IconBookmarkFilled, IconDots, IconUpload } from '../../../icons';
import { IconButton } from './IconButton';
import { Stage } from '../../../docs/DocBlocks';

const meta = {
  title: 'Componentes/Gerais/IconButton',
  component: IconButton,
  args: { label: 'Notificações', icon: <IconBell size={22} stroke={2} />, onClick: fn() },
  argTypes: { icon: { control: false } },
  decorators: [(S) => <Stage><S /></Stage>],
} satisfies Meta<typeof IconButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { name: 'Padrão' };

export const Appearance: Story = {
  name: 'Aparência',
  render: () => (
    <>
      <IconButton variant="glass" label="Compartilhar" icon={<IconUpload size={22} stroke={2} />} />
      <IconButton variant="subtle" label="Salvos" icon={<IconBookmark size={20} stroke={2} />} />
      <IconButton variant="plain" label="Mais opções" icon={<IconDots size={20} stroke={2} />} />
    </>
  ),
};

export const WithCount: Story = {
  name: 'Com contador',
  args: { count: 3 },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('button', { name: 'Notificações, 3 não lidas' })).toBeInTheDocument();
  },
};

export const Toggle: Story = {
  name: 'Liga e desliga',
  render: () => {
    const [on, setOn] = useState(false);
    return (
      <IconButton
        label="Salvar jogo"
        pressed={on}
        onClick={() => setOn(!on)}
        icon={on ? <IconBookmarkFilled size={22} /> : <IconBookmark size={22} stroke={2} />}
      />
    );
  },
  play: async ({ canvasElement }) => {
    const b = within(canvasElement).getByRole('button', { name: 'Salvar jogo' });
    await expect(b).toHaveAttribute('aria-pressed', 'false');
    await userEvent.click(b);
    await expect(b).toHaveAttribute('aria-pressed', 'true');
  },
};
