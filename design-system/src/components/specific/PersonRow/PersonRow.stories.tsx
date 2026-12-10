import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { expect, userEvent, within } from '@storybook/test';
import { PersonRow } from './PersonRow';

function Controlled(p: { name: string; initials: string; hue: number; meta: string; initial?: boolean }) {
  const [f, setF] = useState(!!p.initial);
  return <PersonRow {...p} following={f} onToggle={() => setF(!f)} />;
}

const meta = {
  title: 'Componentes/Específicos/PersonRow',
  component: PersonRow,
  args: { name: 'Ana Ribeiro', initials: 'AR', hue: 200, meta: 'Clube das Quintas', following: false, onToggle: () => {} },
  decorators: [(S) => <div style={{ width: '100%', maxWidth: 380 }}><S /></div>],
  parameters: {
    docs: {
      description: {
        component:
          'O estado é comunicado pela troca do rótulo (“Seguir” → “Seguindo”), e o nome acessível sempre começa pelo texto visível (“Seguindo Ana Ribeiro”), atendendo ao WCAG 2.5.3. ' +
          'O texto do botão usa `content-brand` (6.48:1).',
      },
    },
  },
} satisfies Meta<typeof PersonRow>;
export default meta;
type Story = StoryObj<typeof meta>;

export const NotFollowing: Story = {
  name: 'Padrão',
  render: () => <Controlled name="Ana Ribeiro" initials="AR" hue={200} meta="Clube das Quintas" />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole('button', { name: 'Seguir Ana Ribeiro' }));
    await expect(c.getByRole('button', { name: 'Seguindo Ana Ribeiro' })).toBeInTheDocument();
  },
};
export const Following: Story = { name: 'Seguindo', render: () => <Controlled name="Bruno Lima" initials="BR" hue={320} meta="3 clubes" initial /> };
