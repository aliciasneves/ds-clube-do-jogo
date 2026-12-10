import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { expect, userEvent, waitFor, within } from '@storybook/test';
import { SearchField } from './SearchField';

function Controlled({ initial = '' }: { initial?: string }) {
  const [q, setQ] = useState(initial);
  return <SearchField label="Buscar" placeholder="Buscar jogos, listas e pessoas" value={q} onChange={setQ} />;
}

const meta = {
  title: 'Componentes/Gerais/SearchField',
  component: SearchField,
  parameters: {
    docs: {
      description: {
        component:
          'Campo de busca com landmark `search` e `<label>` real (visualmente oculto). O placeholder usa `content-default-muted` (5.27:1). ' +
          '**Esc** limpa; o botão de limpar devolve o foco ao campo. Fonte de 16px evita zoom no iOS.',
      },
    },
  },
  args: { label: 'Buscar', value: '', onChange: () => {} },
} satisfies Meta<typeof SearchField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = { name: 'Padrão', render: () => <Controlled /> };
export const Filled: Story = {
  name: 'Preenchido',
  render: () => <Controlled initial="Disco Elysium" />,
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('searchbox', { name: 'Buscar' });
    await userEvent.click(input);
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(input).toHaveValue(''));
  },
};

export const ClearButton: Story = {
  name: 'Limpar',
  render: () => <Controlled initial="Disco Elysium" />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    const input = c.getByRole('searchbox', { name: 'Buscar' });
    await userEvent.click(c.getByRole('button', { name: 'Limpar busca' }));
    await waitFor(() => expect(input).toHaveValue(''));
    await expect(input).toHaveFocus();
  },
};
