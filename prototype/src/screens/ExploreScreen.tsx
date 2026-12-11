import { useState, type UIEvent } from 'react';
import {
  DefaultGameCover, EmptyState, FilterChip, IconButton, PersonRow, SearchField, SegmentedTabs, type MenuItem, type MenuQuickAction,
} from '@clube-do-jogo/design-system';
import {
  IconArticle, IconArticleFilled, IconBookmark, IconBookmarkFilled, IconDeviceGamepad2, IconDeviceGamepad2Filled, IconHeart,
  IconHeartFilled, IconLayoutGrid, IconLayoutList, IconListCheck, IconListDetails, IconListDetailsFilled, IconNotebook,
  IconPlaylistAdd, IconSearch, IconUpload, IconUsers, IconUsersFilled,
} from '@clube-do-jogo/design-system/icons';
import {
  catalog, genreOptions, lists, platformOptions, posts, suggestedPeople, yearOptions, type CatalogGame,
} from '../data';
import { PostCard } from '../components/PostCard';
import { ListCard } from '../components/ListCard';
import type { ShowToast } from '../components/Toast';
import { useScrollRoom } from '../components/useScrollRoom';

const norm = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

/** Jogo do catálogo com o menu “Mais opções”: ações e favoritar/salvar/compartilhar. */
function CatalogItem({ game, layout, toast }: { game: CatalogGame; layout: 'grid' | 'row'; toast: ShowToast }) {
  const [fav, setFav] = useState(false);
  const [saved, setSaved] = useState(false);
  const actions: MenuItem[] = [
    { key: 'diary', label: 'Adicionar ao diário', icon: <IconNotebook size={20} />, onSelect: () => toast(`${game.title} foi para o diário`) },
    { key: 'list', label: 'Adicionar a uma lista', icon: <IconPlaylistAdd size={20} />, onSelect: () => toast('Escolher lista chega na próxima versão') },
    { key: 'vote', label: 'Indicar para a votação', icon: <IconListCheck size={20} />, onSelect: () => toast(`${game.title} indicado para a próxima votação`) },
  ];
  const quick: MenuQuickAction[] = [
    { key: 'fav', label: 'Favoritar', icon: <IconHeart size={20} />, activeIcon: <IconHeartFilled size={20} />, pressed: fav, tone: 'danger', onSelect: () => setFav((v) => !v) },
    { key: 'save', label: 'Salvar', icon: <IconBookmark size={20} />, activeIcon: <IconBookmarkFilled size={20} />, pressed: saved, onSelect: () => setSaved((v) => !v) },
    { key: 'share', label: 'Compartilhar', icon: <IconUpload size={20} />, onSelect: () => toast('Link copiado') },
  ];
  return (
    <DefaultGameCover
      game={game}
      layout={layout}
      moreActions={actions}
      quickActions={quick}
      onOpen={() => toast(`Página de ${game.title} chega na próxima versão`)}
    />
  );
}

export function ExploreScreen({ onScroll, toast, hidden }: { onScroll: (e: UIEvent<HTMLElement>) => void; toast: ShowToast; hidden?: boolean }) {
  const scrollRef = useScrollRoom<HTMLDivElement>();
  const [q, setQ] = useState('');
  const [tab, setTab] = useState('posts');
  const [view, setView] = useState('grid');
  const [platform, setPlatform] = useState('all');
  const [genre, setGenre] = useState('all');
  const [year, setYear] = useState('all');
  const [source, setSource] = useState('all');
  const [order, setOrder] = useState('popular');
  const [following, setFollowing] = useState<Record<string, boolean>>(
    () => Object.fromEntries(suggestedPeople.map((p) => [p.name, p.following])),
  );

  const query = norm(q.trim());
  const has = (...texts: (string | undefined)[]) => !query || texts.some((t) => t && norm(t).includes(query));

  const foundPosts = posts.filter((p) => has(p.text, p.author.name, p.game?.title, p.review?.quote));
  const foundGames = catalog.filter((g) => {
    if (!has(g.title)) return false;
    if (platform !== 'all' && !g.platforms.includes(platform)) return false;
    if (genre !== 'all' && !g.genres.includes(genre)) return false;
    if (year === 'older') return g.year < 2025;
    if (year !== 'all') return String(g.year) === year;
    return true;
  });
  const foundLists = lists
    .filter((l) => has(l.title, l.description, l.author.name))
    .filter((l) => source === 'all' || l.source === source)
    .sort((a, b) => (order === 'popular' ? b.likes - a.likes : a.updated - b.updated));
  const foundPeople = suggestedPeople.filter((p) => has(p.name, p.meta));

  const noResults = (what: string) => (
    <EmptyState live icon={<IconSearch size={24} />} title={`Nenhum ${what} para “${q}”`} body="Confira a grafia ou tente outro termo" />
  );

  const postsPanel = foundPosts.length ? (
    <ul className="feed" aria-label="Publicações">
      {foundPosts.map((p) => <li key={p.id}><PostCard post={p} showClub toast={toast} /></li>)}
    </ul>
  ) : query ? noResults('post') : (
    <EmptyState title="Nada dos seus amigos por enquanto" body="Quando eles resenharem um jogo, aparece aqui" />
  );

  const gamesPanel = (
    <>
      <div role="group" aria-label="Filtros de jogos" className="filters">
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
      {foundGames.length ? (
        <ul className={view === 'grid' ? 'games-grid' : 'games-list'} aria-label="Jogos">
          {foundGames.map((g) => <li key={g.title}><CatalogItem game={g} layout={view === 'grid' ? 'grid' : 'row'} toast={toast} /></li>)}
        </ul>
      ) : query ? noResults('jogo') : (
        <EmptyState live icon={<IconDeviceGamepad2 size={24} />} title="Nenhum jogo com esses filtros" body="Troque um filtro para ver mais jogos" />
      )}
    </>
  );

  const listsPanel = (
    <>
      <div role="group" aria-label="Filtros de listas" className="filters">
        <FilterChip
          label="Origem"
          value={source}
          onChange={setSource}
          options={[{ value: 'all', label: 'Todas' }, { value: 'friends', label: 'De amigos' }, { value: 'clubs', label: 'Dos meus clubes' }]}
        />
        <FilterChip
          label="Ordenar"
          value={order}
          onChange={setOrder}
          options={[{ value: 'popular', label: 'Populares' }, { value: 'recent', label: 'Mais recentes' }]}
        />
      </div>
      {foundLists.length ? (
        <ul className="lists" aria-label="Listas">
          {foundLists.map((l) => <li key={l.id}><ListCard list={l} onOpen={() => toast(`Lista “${l.title}” chega na próxima versão`)} /></li>)}
        </ul>
      ) : query ? noResults('lista') : (
        <EmptyState title="Nenhuma lista com esses filtros" body="Troque um filtro para ver mais listas" />
      )}
    </>
  );

  const peoplePanel = foundPeople.length ? (
    <ul className="people" aria-label="Pessoas para seguir">
      {foundPeople.map((p) => (
        <li key={p.name}>
          <PersonRow
            name={p.name}
            initials={p.initials}
            hue={p.hue}
            meta={p.meta}
            following={!!following[p.name]}
            onToggle={() => setFollowing((f) => ({ ...f, [p.name]: !f[p.name] }))}
          />
        </li>
      ))}
    </ul>
  ) : noResults('perfil');

  return (
    <div ref={scrollRef} className="proto-scroll explore-screen" onScroll={onScroll} hidden={hidden}>
      <header className="explore-head">
        <h1 className="cj-visually-hidden">Explorar</h1>
        <div className="explore-head__search">
          <SearchField label="Buscar" placeholder="Buscar jogos, listas e pessoas" value={q} onChange={setQ} />
        </div>
        <IconButton variant="subtle" label="Salvos" icon={<IconBookmark size={22} />} onClick={() => toast('Seus salvos chegam na próxima versão')} />
      </header>
      <div className="sticky-tabs sticky-tabs--explore">
        <SegmentedTabs
          label="Seções do Explorar"
          appearance="underline"
          labelOnSelected
          value={tab}
          onChange={setTab}
          items={[
            { key: 'posts', label: 'Posts', icon: <IconArticle size={22} />, activeIcon: <IconArticleFilled size={22} />, panel: postsPanel },
            { key: 'games', label: 'Jogos', icon: <IconDeviceGamepad2 size={22} />, activeIcon: <IconDeviceGamepad2Filled size={22} />, panel: gamesPanel },
            { key: 'lists', label: 'Listas', icon: <IconListDetails size={22} />, activeIcon: <IconListDetailsFilled size={22} />, panel: listsPanel },
            { key: 'people', label: 'Pessoas', icon: <IconUsers size={22} />, activeIcon: <IconUsersFilled size={22} />, panel: peoplePanel },
          ]}
        />
      </div>
    </div>
  );
}
