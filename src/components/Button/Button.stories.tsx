import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from '@storybook/test';
import { IconPlus, IconCalendarEvent } from '@tabler/icons-react';
import { Button } from './Button';
import { Stage } from '../../docs/DocBlocks';

const meta = {
  title: 'Componentes/Button',
  component: Button,
  args: { children: 'Publicar', onClick: fn() },
  argTypes: { icon: { control: false } },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: 'Padrão',
  args: { icon: <IconPlus size={20} stroke={2} /> },
  play: async ({ canvasElement, args }) => {
    const b = within(canvasElement).getByRole('button', { name: 'Publicar' });
    await userEvent.click(b);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const Appearance: Story = {
  name: 'Aparência',
  render: () => (
    <Stage>
      <Button variant="primary">Publicar</Button>
      <Button variant="glass">Ver encontro</Button>
      <Button variant="ghost">Cancelar</Button>
    </Stage>
  ),
};

export const Sizes: Story = {
  name: 'Tamanhos',
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <Button size="md">Publicar</Button>
      <Button size="sm">Votar</Button>
    </div>
  ),
};

export const WithIcon: Story = { name: 'Com ícone', args: { variant: 'glass', icon: <IconCalendarEvent size={20} stroke={2} />, children: 'Marcar encontro' }, decorators: [(S) => <Stage><S /></Stage>] };

export const Disabled: Story = {
  name: 'Desabilitado',
  args: { disabled: true, children: 'Publicar' },
  play: async ({ canvasElement, args }) => {
    const b = within(canvasElement).getByRole('button', { name: 'Publicar' });
    await expect(b).toHaveAttribute('aria-disabled', 'true');
    await userEvent.click(b);
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const FullWidth: Story = { name: 'Largura total', args: { fullWidth: true }, decorators: [(S) => <div style={{ width: '100%' }}><S /></div>] };
