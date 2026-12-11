import { useState, type ReactElement } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { expect, fn, userEvent, within } from '@storybook/test';
import { IconPlayerPlay, IconPlayerPlayFilled, IconPlayerPause, IconPlayerPauseFilled, IconPlayerStop, IconPlayerStopFilled, IconCheck, IconCheckFilled } from '../../../icons';
import { ChoiceButton, useChoiceGroupKeys, type ChoiceButtonProps, type ChoiceButtonTone } from './ChoiceButton';
import { Stage } from '../../../docs/DocBlocks';

const row = { display: 'flex', gap: 'var(--cj-theme-space-2)', width: '100%', maxWidth: 361 } as const;

/** Grupo de exemplo: guarda a escolha e liga as setas, como o ChoiceGroup faz. */
function Group({ label, options, start = null, ...common }: {
  label: string;
  options: { value: string; label: string; tone?: ChoiceButtonTone; count?: number; countLabel?: string; icon?: ReactElement; selectedIcon?: ReactElement; disabled?: boolean }[];
  start?: string | null;
} & Partial<ChoiceButtonProps>) {
  const [value, setValue] = useState<string | null>(start);
  const values = options.map((o) => o.value);
  const keys = useChoiceGroupKeys(values, value, setValue, (v) => !!options.find((o) => o.value === v)?.disabled);
  return (
    <div role="radiogroup" aria-label={label} style={row}>
      {options.map(({ value: v, ...o }, i) => (
        <ChoiceButton key={v} {...common} {...o} {...keys(i)} selected={value === v} onClick={() => setValue(v)} />
      ))}
    </div>
  );
}

const rsvp = [{ value: 'yes', label: 'Vou' }, { value: 'maybe', label: 'Talvez' }, { value: 'no', label: 'Não vou' }];
const votes = [
  { value: 'no', label: 'Não jogaria', tone: 'danger' as const, count: 2, countLabel: '2 pessoas' },
  { value: 'maybe', label: 'Neutro', tone: 'neutral' as const, count: 1, countLabel: '1 pessoa' },
  { value: 'yes', label: 'Jogaria', tone: 'brand' as const, count: 3, countLabel: '3 pessoas' },
];
const status = [
  { value: 'playing', label: 'Jogando', icon: <IconPlayerPlay size={20} />, selectedIcon: <IconPlayerPlayFilled size={20} />, count: 9, countLabel: '9 jogando' },
  { value: 'stopped', label: 'Parei', icon: <IconPlayerPause size={20} />, selectedIcon: <IconPlayerPauseFilled size={20} />, count: 2, countLabel: '2 pararam' },
  { value: 'abandoned', label: 'Abandonei', icon: <IconPlayerStop size={20} />, selectedIcon: <IconPlayerStopFilled size={20} />, count: 1, countLabel: '1 abandonou' },
  { value: 'finished', label: 'Finalizei', icon: <IconCheck size={20} />, selectedIcon: <IconCheckFilled size={20} />, count: 4, countLabel: '4 finalizaram' },
];

const meta = {
  title: 'Componentes/Gerais/ChoiceButton',
  component: ChoiceButton,
  args: { label: 'Vou', selected: false, onClick: fn() },
  argTypes: { icon: { control: false }, selectedIcon: { control: false } },
  render: (a) => <div role="radiogroup" aria-label="Exemplo" style={row}><ChoiceButton {...a} /></div>,
} satisfies Meta<typeof ChoiceButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: 'Padrão',
  render: () => <Group label="Você vai ao encontro?" options={rsvp} start="yes" />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole('radio', { name: 'Talvez' }));
    await expect(c.getByRole('radio', { name: 'Talvez' })).toHaveAttribute('aria-checked', 'true');
    await userEvent.keyboard('{ArrowRight}');
    await expect(c.getByRole('radio', { name: 'Não vou' })).toHaveFocus();
  },
};

export const Tones: Story = {
  name: 'Tons',
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--cj-theme-space-3)', width: '100%', maxWidth: 361 }}>
      {(['accent', 'brand', 'danger', 'neutral'] as const).map((t) => (
        <div key={t} role="radiogroup" aria-label={`Tom ${t}`} style={row}>
          <ChoiceButton label={t} selected tone={t} surface="raised" shape="rounded" />
          <ChoiceButton label="Sem seleção" selected={false} tone={t} surface="raised" shape="rounded" tabIndex={-1} />
        </div>
      ))}
    </div>
  ),
};

export const Surfaces: Story = {
  name: 'Superfícies',
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--cj-theme-space-4)', width: '100%', maxWidth: 361 }}>
      <Group label="Superfície subtle" options={rsvp} start="yes" surface="subtle" />
      <div style={{ padding: 'var(--cj-theme-space-3)', borderRadius: 'var(--cj-theme-border-radius-lg)', background: 'var(--cj-theme-color-background-default-subtle)' }}>
        <Group label="Superfície raised" options={votes} start="yes" surface="raised" shape="rounded" showCount="selected" />
      </div>
      <Stage>
        <Group label="Superfície card" options={status} start="playing" surface="card" hideLabel />
      </Stage>
    </div>
  ),
};

export const Votes: Story = {
  name: 'Votos',
  render: () => <Group label="The Witcher 3" options={votes} start={null} surface="raised" shape="rounded" showCount="selected" />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await expect(c.queryByText('3')).toBeNull();
    await userEvent.click(c.getByRole('radio', { name: 'Jogaria' }));
    await expect(c.getByRole('radio', { name: 'Jogaria, 3 pessoas' })).toHaveAttribute('aria-checked', 'true');
  },
};

export const IconOnly: Story = {
  name: 'Só ícone',
  render: () => <Group label="Seu status no jogo" options={status} start="playing" hideLabel />,
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('radio', { name: 'Parei, 2 pararam' })).toBeInTheDocument();
  },
};

export const Disabled: Story = {
  name: 'Indisponível',
  render: () => <Group label="Votos" options={votes.map((v) => ({ ...v, disabled: v.value === 'yes' }))} surface="raised" shape="rounded" showCount="selected" />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    const yes = c.getByRole('radio', { name: 'Jogaria' });
    await expect(yes).toHaveAttribute('aria-disabled', 'true');
    await userEvent.click(yes);
    await expect(yes).toHaveAttribute('aria-checked', 'false');
  },
};

export const ReadOnly: Story = {
  name: 'Só leitura',
  render: () => (
    <Stage>
      <ul aria-label="Progresso do clube" style={{ ...row, margin: 0, padding: 0, listStyle: 'none' }}>
        {status.map((o) => (
          <ChoiceButton
            key={o.value}
            readOnly
            surface="card"
            hideLabel
            label={o.countLabel + (o.value === 'stopped' ? ', incluindo você' : '')}
            selected={o.value === 'stopped'}
            icon={o.icon}
            selectedIcon={o.selectedIcon}
            count={o.count}
          />
        ))}
      </ul>
    </Stage>
  ),
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await expect(c.queryAllByRole('radio')).toHaveLength(0);
    await expect(c.getByText('2 pararam, incluindo você')).toBeInTheDocument();
  },
};

const STATES = [
  { key: 'default', label: 'Padrão' },
  { key: 'hover', label: 'Hover' },
  { key: 'focus', label: 'Foco' },
  { key: 'selected', label: 'Marcada' },
  { key: 'disabled', label: 'Indisponível' },
] as const;
const cap = { fontSize: 'var(--cj-theme-typography-meta-md-font-size)', lineHeight: 'var(--cj-theme-typography-meta-md-line-height)', color: 'var(--cj-theme-color-content-default-subtle)' } as const;

/** Estados fixos com data-cj-state, só para a documentação. Ilustrativo: a tabela da documentação descreve cada um. */
export const States: Story = {
  name: 'Estados',
  render: () => (
    <div aria-hidden="true" style={{ display: 'grid', gridTemplateColumns: 'auto repeat(5, 7.5rem)', alignItems: 'center', justifyItems: 'stretch', columnGap: 'var(--cj-theme-space-3)', rowGap: 'var(--cj-theme-space-3)' }}>
      <span />
      {STATES.map((s) => <span key={s.key} style={{ ...cap, textAlign: 'center' }}>{s.label}</span>)}
      {(['subtle', 'raised'] as const).map((surface) => [
        <code key={surface} style={cap}>{surface}</code>,
        ...STATES.map((s) => (
          <div key={surface + s.key} style={{ display: 'flex' }}>
            <ChoiceButton
              label="Talvez"
              surface={surface}
              shape={surface === 'raised' ? 'rounded' : 'pill'}
              selected={s.key === 'selected'}
              disabled={s.key === 'disabled'}
              tabIndex={-1}
              data-cj-state={s.key === 'hover' || s.key === 'focus' ? s.key : undefined}
            />
          </div>
        )),
      ])}
    </div>
  ),
};
