import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from '@storybook/test';
import { IconPlus, IconCalendarEvent, IconBolt } from '../../../icons';
import { Button } from './Button';
import { Stage } from '../../../docs/DocBlocks';

const meta = {
  title: 'Componentes/Gerais/Button',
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
      <Button variant="secondary">Ver lista</Button>
      <Button variant="glass">Ver encontro</Button>
      <Button variant="ghost">Cancelar</Button>
    </Stage>
  ),
};

export const PrimaryAndSecondary: Story = {
  name: 'Primário e secundário',
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--cj-theme-space-2)', width: '100%', maxWidth: 329 }}>
      <Button icon={<IconBolt size={20} stroke={2} />} fullWidth>Votação rápida</Button>
      <Button variant="secondary" fullWidth>Ver lista completa</Button>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await expect(c.getByRole('button', { name: 'Ver lista completa' })).toHaveClass('cj-button--secondary');
  },
};

const STATES = [
  { key: 'default', label: 'Padrão' },
  { key: 'hover', label: 'Hover' },
  { key: 'pressed', label: 'Pressionado' },
  { key: 'focus', label: 'Foco' },
  { key: 'disabled', label: 'Desabilitado' },
] as const;
const VARIANTS = ['primary', 'secondary', 'glass', 'ghost'] as const;

const label = { fontSize: 'var(--cj-theme-typography-meta-md-font-size)', lineHeight: 'var(--cj-theme-typography-meta-md-line-height)', color: 'var(--cj-theme-color-content-default-subtle)' } as const;

/**
 * Cada variante em cada estado. Os estados ficam fixos com data-cj-state, só para a documentação.
 * A grade é ilustrativa (aria-hidden): a tabela da documentação descreve cada estado em texto.
 */
export const States: Story = {
  name: 'Estados',
  render: () => (
    <div aria-hidden="true" style={{ display: 'grid', gridTemplateColumns: 'auto repeat(5, auto)', alignItems: 'center', justifyItems: 'center', columnGap: 'var(--cj-theme-space-4)', rowGap: 'var(--cj-theme-space-3)' }}>
      <span />
      {STATES.map((st) => <span key={st.key} style={label}>{st.label}</span>)}
      {VARIANTS.map((v) => [
        <code key={v} style={{ ...label, justifySelf: 'start' }}>{v}</code>,
        ...STATES.map((st) => (
          <Button key={v + st.key} variant={v} disabled={st.key === 'disabled'} tabIndex={-1} data-cj-state={st.key === 'default' || st.key === 'disabled' ? undefined : st.key}>Publicar</Button>
        )),
      ])}
    </div>
  ),
};

export const Sizes: Story = {
  name: 'Tamanhos',
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--cj-theme-space-3)', alignItems: 'center' }}>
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
