import type { Meta, StoryObj } from '@storybook/react';
import { useMemo, useRef, useState } from 'react';
import { IconArticle, IconDeviceGamepad2, IconListDetails, IconUsers, IconBookmark, IconLayoutGrid, IconLayoutList, IconSearch } from '../icons';
import { games, tabBarItems, createActions, platformOptions, genreOptions, yearOptions, gameMenuActions, useGameQuickActions } from '../fixtures';
import type { Game } from '../components/specific/DefaultGameCover/DefaultGameCover';
import { SearchField, IconButton, SegmentedTabs, FilterChip, DefaultGameCover, PersonRow, EmptyState, TabBar } from '../index';
import './Explorar.css';

const people = [
  { name: 'Ana Ribeiro', initials: 'AR', hue: 200, meta: 'Clube das Quintas' },
  { name: 'Bruno Lima', initials: 'BR', hue: 320, meta: '3 clubes' },
  { name: 'Carla Souza', initials: 'CS', hue: 40, meta: 'Noir & Neon' },
];

function ExGame({ game }: { game: Game }) {
  const quick = useGameQuickActions();
  return <DefaultGameCover game={game} moreActions={gameMenuActions()} quickActions={quick} />;
}

function ExplorarPage() {
  const [q, setQ] = useState('');
  const [tab, setTab] = useState('games');
  const [following, setFollowing] = useState<Record<string, boolean>>({ 'Bruno Lima': true });
  const norm = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
  const [view, setView] = useState('grid');
  const [platform, setPlatform] = useState('all');
  const [genre, setGenre] = useState('all');
  const [year, setYear] = useState('all');
  const [screen, setScreen] = useState('explore');
  const [collapsed, setCollapsed] = useState(false);
  const lastY = useRef(0);
  const onScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const y = e.currentTarget.scrollTop;
    if (Math.abs(y - lastY.current) < 8) return;
    setCollapsed(y > lastY.current && y > 40);
    lastY.current = y;
  };
  const found = useMemo(() => games.filter((g) => norm(g.title).includes(norm(q.trim()))), [q]);

  const gamesPanel = (
    <>
      <div role="group" aria-label="Filtros de jogos" className="ex-filters">
        <FilterChip
          label="Visualização"
          icon={<IconLayoutGrid size={20} stroke={2} />}
          value={view}
          onChange={setView}
          options={[
            { value: 'grid', label: 'Colunas', icon: <IconLayoutGrid size={20} stroke={2} /> },
            { value: 'list', label: 'Lista', icon: <IconLayoutList size={20} stroke={2} /> },
          ]}
        />
        <FilterChip label="Plataforma" options={platformOptions} value={platform} onChange={setPlatform} />
        <FilterChip label="Gênero" options={genreOptions} value={genre} onChange={setGenre} />
        <FilterChip label="Ano" options={yearOptions} value={year} onChange={setYear} />
      </div>
      {found.length ? (
        <ul className="ex-grid" aria-label="Jogos">
          {found.map((g) => <li key={g.title}><ExGame game={g} /></li>)}
        </ul>
      ) : (
        <EmptyState live icon={<IconSearch size={24} stroke={2} />} title={`Nada encontrado para “${q}”`} body="Confira a grafia ou tente outro termo" />
      )}
    </>
  );

  const peoplePanel = (
    <ul className="ex-people" aria-label="Pessoas para seguir">
      {people.map((p) => (
        <li key={p.name}>
          <PersonRow {...p} following={!!following[p.name]} onToggle={() => setFollowing((f) => ({ ...f, [p.name]: !f[p.name] }))} />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="ex-phone">
      <a href="#ex-main" className="ex-skip">Pular para o conteúdo</a>
      <div className="ex-scroll" onScroll={onScroll}>
      <header className="ex-head">
        <h1 className="cj-typography-title-lg ex-title">Explorar</h1>
        <div className="ex-search-row">
          <div style={{ flex: 1 }}>
            <SearchField label="Buscar" placeholder="Buscar jogos, listas e pessoas" value={q} onChange={setQ} />
          </div>
          <IconButton variant="plain" label="Salvos" icon={<IconBookmark size={24} />} />
        </div>
      </header>
      <main id="ex-main" className="ex-main">
        <SegmentedTabs
          label="Seções do Explorar"
          appearance="underline"
          labelOnSelected
          value={tab}
          onChange={setTab}
          items={[
            { key: 'posts', label: 'Posts', icon: <IconArticle size={20} stroke={2} />, panel: <EmptyState title="Nada dos seus amigos por enquanto" body="Quando eles resenharem um jogo, aparece aqui" /> },
            { key: 'games', label: 'Jogos', icon: <IconDeviceGamepad2 size={20} stroke={2} />, panel: gamesPanel },
            { key: 'lists', label: 'Listas', icon: <IconListDetails size={20} stroke={2} />, panel: <EmptyState title="Nenhuma lista com esses filtros" body="Troque um filtro para ver mais listas" /> },
            { key: 'people', label: 'Pessoas', icon: <IconUsers size={20} stroke={2} />, panel: peoplePanel },
          ]}
        />
      </main>
      </div>
      <div className="ex-bar">
        <TabBar current={screen} onNavigate={setScreen} items={tabBarItems} createActions={createActions()} collapsed={collapsed} />
      </div>
    </div>
  );
}

const meta = {
  title: 'Templates/Explorar',
  component: ExplorarPage,
  parameters: {
    layout: 'centered',
    docs: { description: { component: 'Tela Explorar feita só com componentes e tokens do sistema. Role a lista para ver a barra recolher; abra um filtro ou o botão Criar.' } },
  },
} satisfies Meta<typeof ExplorarPage>;
export default meta;

export const Jogos: StoryObj = {};
