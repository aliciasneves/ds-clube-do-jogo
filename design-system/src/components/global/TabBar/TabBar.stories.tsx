import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { expect, fn, userEvent, within, waitFor } from '@storybook/test';
import { TabBar } from './TabBar';
import { tabBarItems, createActions } from '../../../fixtures';
import { Stage } from '../../../docs/DocBlocks';

const onAction = fn();
const meta = {
  title: 'Componentes/Gerais/TabBar',
  component: TabBar,
  args: { items: tabBarItems, current: 'explore', createActions: createActions(onAction), collapsed: false },
  argTypes: { items: { control: false }, createActions: { control: false } },
  // Altura do palco: só a barra; o painel Criar pede espaço extra (parameters.stageHeight).
  decorators: [(S, ctx) => (
    <Stage height={ctx.parameters.stageHeight} align="end" style={{ width: 393, maxWidth: '100%', padding: 'var(--cj-theme-space-4)' }}>
      <div style={{ width: '100%' }}><S /></div>
    </Stage>
  )],
  parameters: { layout: 'centered' },
  render: (a) => {
    const [cur, setCur] = useState(a.current);
    return <TabBar {...a} current={cur} onNavigate={setCur} />;
  },
} satisfies Meta<typeof TabBar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: 'Padrão',
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await expect(c.getByRole('navigation', { name: 'Principal' })).toBeInTheDocument();
    await expect(c.getByRole('link', { name: 'Explorar' })).toHaveAttribute('aria-current', 'page');
    await userEvent.click(c.getByRole('link', { name: 'Diário' }));
    await expect(c.getByRole('link', { name: 'Diário' })).toHaveAttribute('aria-current', 'page');
  },
};

export const CreatePanel: Story = {
  name: 'Painel Criar',
  parameters: { stageHeight: 296 },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    const fab = c.getByRole('button', { name: 'Criar' });
    await userEvent.click(fab);
    await expect(fab).toHaveAttribute('aria-expanded', 'true');
    const dialog = await c.findByRole('dialog', { name: 'Criar' });
    await waitFor(() => expect(within(dialog).getByRole('button', { name: /Publicar/ })).toHaveFocus());
  },
};

export const Collapsed: Story = { name: 'Recolhida', args: { collapsed: true } };

export const CollapsedCreate: Story = {
  name: 'Recolhida com o Criar aberto',
  args: { collapsed: true },
  parameters: { stageHeight: 296 },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    const fab = c.getByRole('button', { name: 'Criar' });
    await userEvent.click(fab);
    await expect(fab).toHaveAttribute('aria-expanded', 'true');
    await c.findByRole('dialog', { name: 'Criar' });
  },
};
