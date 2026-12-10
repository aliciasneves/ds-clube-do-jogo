import type { Meta, StoryObj } from '@storybook/react';
import { IconCrown, IconCheckbox, IconAlertCircle, IconCheck, IconX } from '../../../icons';
import { Badge } from './Badge';

const i = (C: typeof IconCrown) => <C size={18} stroke={2} />;

const meta = {
  title: 'Componentes/Gerais/Badge',
  component: Badge,
  args: { label: 'Admin', tone: 'neutral' },
  argTypes: { icon: { control: false } },
  parameters: {
    docs: {
      description: {
        component:
          'Selo de status. Cada tom tem par conteúdo/fundo calculado no build (todos ≥ 5.6:1). Selos só com ícone exigem `ariaLabel` e ganham `role="img"`.',
      },
    },
  },
} satisfies Meta<typeof Badge>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Neutral: Story = { name: 'Padrão', args: { icon: i(IconCrown) } };
export const IconOnly: Story = { name: 'Só ícone', args: { label: undefined, ariaLabel: 'Atenção', tone: 'attention', icon: i(IconAlertCircle) } };

export const Matrix: Story = {
  name: 'Tons',
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, max-content)', gap: 'var(--cj-theme-space-3)' }}>
      {(['neutral', 'brand', 'success', 'danger', 'attention'] as const).flatMap((tone) => [
        <Badge key={tone} tone={tone} label={tone} />,
        <Badge key={tone + 's'} tone={tone} label={`${tone} strong`} strong />,
      ])}
    </div>
  ),
};
