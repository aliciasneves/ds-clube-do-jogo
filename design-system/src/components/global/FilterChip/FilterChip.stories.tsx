import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { expect, fn, userEvent, within, waitFor } from '@storybook/test';
import { IconLayoutGrid, IconLayoutList } from '../../../icons';
import { FilterChip } from './FilterChip';
import { platformOptions, genreOptions, yearOptions } from '../../../fixtures';

const meta = {
  title: 'Componentes/Gerais/FilterChip',
  component: FilterChip,
  args: { label: 'Plataforma', options: platformOptions, value: 'all', onChange: fn() },
  argTypes: { icon: { control: false }, options: { control: false } },
} satisfies Meta<typeof FilterChip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: 'Padrão',
  render: (a) => {
    const [v, setV] = useState(a.value);
    return <FilterChip {...a} value={v} onChange={(x) => { setV(x); a.onChange(x); }} />;
  },
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    const chip = c.getByRole('button', { name: 'Plataforma' });
    await userEvent.click(chip);
    await expect(chip).toHaveAttribute('aria-expanded', 'true');
    const menu = await c.findByRole('menu', { name: 'Plataforma' });
    await waitFor(() => expect(within(menu).getByRole('menuitemradio', { name: 'Todas' })).toHaveFocus());
    await userEvent.keyboard('{ArrowDown}{Enter}');
    await waitFor(() => expect(c.getByRole('button', { name: 'Plataforma: PC' })).toHaveFocus());
  },
};

export const WithValue: Story = { name: 'Com valor', args: { value: 'pc' } };

export const IconOnly: Story = {
  name: 'Só ícone',
  args: {
    label: 'Visualização',
    value: 'grid',
    options: [
      { value: 'grid', label: 'Colunas', icon: <IconLayoutGrid size={20} stroke={2} /> },
      { value: 'list', label: 'Lista', icon: <IconLayoutList size={20} stroke={2} /> },
    ],
    icon: <IconLayoutGrid size={20} stroke={2} />,
  },
};

export const FilterBar: Story = {
  name: 'Barra de filtros',
  render: () => {
    const [p, setP] = useState('all');
    const [g, setG] = useState('rpg');
    const [y, setY] = useState('all');
    return (
      <div role="group" aria-label="Filtros de jogos" style={{ display: 'flex', gap: 'var(--cj-theme-space-2)', flexWrap: 'wrap' }}>
        <FilterChip label="Plataforma" options={platformOptions} value={p} onChange={setP} />
        <FilterChip label="Gênero" options={genreOptions} value={g} onChange={setG} />
        <FilterChip label="Ano" options={yearOptions} value={y} onChange={setY} />
      </div>
    );
  },
};
