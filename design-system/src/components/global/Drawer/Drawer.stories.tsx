import type { Meta, StoryObj } from '@storybook/react';
import { useState, type ReactNode } from 'react';
import { expect, fn, userEvent, within, waitFor } from '@storybook/test';
import { IconCirclePlus, IconKey, IconUsersGroup } from '../../../icons';
import { Button } from '../Button/Button';
import { Drawer, DrawerDivider, DrawerItem } from './Drawer';
import './Drawer.stories.css';

const onAction = fn();

const clubs = [
  { id: 'c1', name: 'Noir & Neon', cover: 'images/club-cover-1.png', members: 15, news: 1 },
  { id: 'c2', name: 'Clube das Quintas', members: 8, news: 1 },
  { id: 'c3', name: 'Indies de Domingo', cover: 'images/club-cover-3.png', members: 6, news: 1 },
  { id: 'c4', name: 'RPG Lento', members: 4, news: 0 },
];

const initials = (name: string) => name.split(/\s+/).filter((w) => /^\p{Lu}/u.test(w)).slice(0, 2).map((w) => w[0]).join('');

/** Conteúdo do exemplo: a lista "Seus clubes" do app, com as ações de criar e entrar num clube. */
function ClubList({ current, onPick }: { current: string; onPick: (id: string) => void }) {
  return (
    <>
      {clubs.map((c) => (
        <DrawerItem
          key={c.id}
          title={c.name}
          description={`${c.members} membros`}
          news={c.news ? `${c.news} ${c.news === 1 ? 'atividade' : 'atividades'}` : undefined}
          media={c.cover ? <img src={c.cover} alt="" /> : <span className="sb-club-initials">{initials(c.name)}</span>}
          current={c.id === current}
          data-autofocus={c.id === current ? '' : undefined}
          onClick={() => onPick(c.id)}
        />
      ))}
      <DrawerDivider />
      <DrawerItem title="Criar grupo" description="Monte um grupo e convide pessoas" icon={<IconCirclePlus size={24} stroke={2} />} onClick={() => onAction('createGroup')} />
      <DrawerItem title="Entrar com código" description="Use um código de convite" icon={<IconKey size={24} stroke={2} />} onClick={() => onAction('joinWithCode')} />
    </>
  );
}

/** Tela de celular onde o drawer é montado (`container`), para ver o drawer no tamanho do app. */
function Screen({ children }: { children: (el: HTMLDivElement | null) => ReactNode }) {
  const [el, setEl] = useState<HTMLDivElement | null>(null);
  return <div ref={setEl} className="sb-drawer-screen">{children(el)}</div>;
}

function ClubSwitcher({ contained = true }: { contained?: boolean }) {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState('c1');
  const name = clubs.find((c) => c.id === current)?.name;
  const content = (el: HTMLDivElement | null) => (
    <>
      <Button variant="secondary" icon={<IconUsersGroup size={20} stroke={2} />} onClick={() => setOpen(true)}>
        {`Trocar de clube · ${name}`}
      </Button>
      <Drawer open={open} onClose={() => setOpen(false)} title="Seus clubes" container={contained ? el : undefined}>
        <ClubList current={current} onPick={(id) => { setCurrent(id); setOpen(false); }} />
      </Drawer>
    </>
  );
  return contained ? <Screen>{content}</Screen> : content(null);
}

const meta = {
  title: 'Componentes/Gerais/Drawer',
  component: Drawer,
  args: { open: false, onClose: fn(), title: 'Seus clubes', children: null },
  argTypes: { children: { control: false }, container: { control: false }, open: { control: false } },
} satisfies Meta<typeof Drawer>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: 'Padrão',
  render: () => <ClubSwitcher />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    const trigger = c.getByRole('button', { name: /Trocar de clube/ });
    await userEvent.click(trigger);
    const dialog = await c.findByRole('dialog', { name: 'Seus clubes' });
    // O foco vai para o clube atual.
    await waitFor(() => expect(within(dialog).getByRole('button', { name: /Noir & Neon/ })).toHaveFocus());
    await expect(within(dialog).getByRole('button', { name: /Noir & Neon/ })).toHaveAttribute('aria-current', 'true');
    // Esc fecha e devolve o foco ao botão que abriu.
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};

export const Open: Story = {
  name: 'Aberto',
  render: () => {
    function OpenDemo() {
      const [current, setCurrent] = useState('c1');
      return (
        <Screen>
          {(el) => (
            <Drawer open onClose={() => {}} title="Seus clubes" container={el}>
              <ClubList current={current} onPick={setCurrent} />
            </Drawer>
          )}
        </Screen>
      );
    }
    return <OpenDemo />;
  },
};

export const FullWindow: Story = {
  name: 'Na janela',
  render: () => <ClubSwitcher contained={false} />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    const trigger = c.getByRole('button', { name: /Trocar de clube/ });
    await userEvent.click(trigger);
    // Sem container, o drawer vai para o body.
    const dialog = await within(document.body).findByRole('dialog', { name: 'Seus clubes' });
    await userEvent.click(within(dialog).getByRole('button', { name: 'Fechar' }));
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};

export const LongContent: Story = {
  name: 'Conteúdo longo',
  render: () => {
    function LongDemo() {
      const [open, setOpen] = useState(false);
      return (
        <Screen>
          {(el) => (
            <>
              <Button variant="secondary" onClick={() => setOpen(true)}>Ver todos os clubes</Button>
              <Drawer open={open} onClose={() => setOpen(false)} title="Clubes para entrar" container={el}>
                {Array.from({ length: 14 }, (_, i) => (
                  <DrawerItem
                    key={i}
                    title={`Clube ${i + 1}`}
                    description={`${8 + i} membros`}
                    media={<span className="sb-club-initials">{`C${i + 1}`}</span>}
                    onClick={() => setOpen(false)}
                  />
                ))}
              </Drawer>
            </>
          )}
        </Screen>
      );
    }
    return <LongDemo />;
  },
};
