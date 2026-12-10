import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within, waitFor } from '@storybook/test';
import { IconDots, IconUpload, IconBookmark, IconFlag, IconTrash } from '../../../icons';
import { Menu } from './Menu';
import { IconButton } from '../IconButton/IconButton';
import { Stage } from '../../../docs/DocBlocks';
import { gameMenuActions, useGameQuickActions } from '../../../fixtures';

const onSelect = fn();
const meta = {
  title: 'Componentes/Gerais/Menu',
  component: Menu,
  args: {
    label: 'Opções do jogo',
    align: 'start',
    sections: [
      { items: [
        { key: 'share', label: 'Compartilhar', icon: <IconUpload size={20} stroke={2} />, onSelect },
        { key: 'save', label: 'Salvar na lista', icon: <IconBookmark size={20} stroke={2} />, onSelect },
      ] },
      { items: [
        { key: 'report', label: 'Denunciar', icon: <IconFlag size={20} stroke={2} />, onSelect },
        { key: 'remove', label: 'Remover do clube', icon: <IconTrash size={20} stroke={2} />, danger: true, onSelect },
      ] },
    ],
    trigger: (p) => <IconButton {...p} label="Mais opções" icon={<IconDots size={22} stroke={2} />} />,
  },
  argTypes: { trigger: { control: false }, sections: { control: false } },
  decorators: [(S) => <Stage align="start" style={{ justifyItems: 'start' }}><S /></Stage>],
} satisfies Meta<typeof Menu>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: 'Padrão',
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    const t = c.getByRole('button', { name: 'Mais opções' });
    await userEvent.click(t);
    const menu = await c.findByRole('menu', { name: 'Opções do jogo' });
    await waitFor(() => expect(within(menu).getByRole('menuitem', { name: 'Compartilhar' })).toHaveFocus());
    await userEvent.keyboard('{End}');
    await expect(within(menu).getByRole('menuitem', { name: 'Remover do clube' })).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(t).toHaveFocus());
  },
};

export const WithSectionTitles: Story = {
  name: 'Com títulos de seção',
  args: {
    sections: [
      { title: 'Ordenar', items: [
        { key: 'recent', label: 'Mais recentes', onSelect },
        { key: 'popular', label: 'Mais votados', onSelect },
      ] },
      { title: 'Mostrar', items: [
        { key: 'mine', label: 'Só do meu clube', onSelect },
      ] },
    ],
  },
};

function QuickActionsDemo() {
  const quick = useGameQuickActions();
  return (
    <Menu
      label="Opções de Disco Elysium"
      sections={[{ items: gameMenuActions() }]}
      quickActions={quick}
      width={260}
      trigger={(p) => <IconButton {...p} label="Mais opções" icon={<IconDots size={22} />} />}
    />
  );
}

export const QuickActions: Story = {
  name: 'Com ações rápidas',
  render: () => <QuickActionsDemo />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole('button', { name: 'Mais opções' }));
    const menu = await c.findByRole('menu', { name: 'Opções de Disco Elysium' });
    const fav = within(menu).getByRole('menuitemcheckbox', { name: 'Favoritar' });
    await expect(fav).toHaveAttribute('aria-checked', 'false');
    await userEvent.click(fav);
    await expect(within(menu).getByRole('menuitemcheckbox', { name: 'Favoritar' })).toHaveAttribute('aria-checked', 'true');
    await userEvent.keyboard('{Escape}');
  },
};
