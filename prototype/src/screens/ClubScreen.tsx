import { useMemo, useState, type UIEvent } from 'react';
import {
  Button, ChoiceGroup, ClubGameCard, EmptyState, IconButton, SearchField, SegmentedTabs, type GameStatus,
} from '@clube-do-jogo/design-system';
import {
  IconArticle, IconBooks, IconBooksFilled, IconCheck, IconDeviceGamepad2, IconDeviceGamepad2Filled, IconLayoutGrid,
  IconLayoutList, IconListCheck, IconListCheckFilled, IconPlayerPause, IconPlayerPlay, IconPlayerStop, IconPlus, IconSearch, IconUserPlus,
  IconUsers, IconUsersFilled,
} from '@clube-do-jogo/design-system/icons';
import { posts, poll, type Club } from '../data';
import { ClubHeader } from '../components/ClubHeader';
import { PostCard } from '../components/PostCard';
import { MeetingCard, PollCard, PollRow, SectionHeader } from '../components/ActivityCards';
import { MemberRow } from '../components/MemberRow';
import type { ShowToast } from '../components/Toast';
import { useScrollRoom } from '../components/useScrollRoom';

interface ClubScreenProps {
  club: Club;
  clubs: Club[];
  onClubChange: (id: string) => void;
  onScroll: (e: UIEvent<HTMLElement>) => void;
  pollPending: boolean;
  onQuickVote: () => void;
  onOpenVotes: () => void;
  toast: ShowToast;
  hidden?: boolean;
}

const norm = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

export function ClubScreen({ club, clubs, onClubChange, onScroll, pollPending, onQuickVote, onOpenVotes, toast, hidden }: ClubScreenProps) {
  const scrollRef = useScrollRoom<HTMLDivElement>();
  const [tab, setTab] = useState('now');
  // O seu status no jogo do mês, por clube.
  const [myStatus, setMyStatus] = useState<Record<string, GameStatus>>({});
  const [memberFilter, setMemberFilter] = useState('all');
  const [shelfView, setShelfView] = useState<'list' | 'grid'>('list');
  const [shelfQuery, setShelfQuery] = useState('');

  const status = myStatus[club.id] ?? club.current?.status ?? 'playing';

  // Os números já contam você: tira do status de partida e põe no atual.
  const progress = useMemo(() => {
    if (!club.current) return undefined;
    const p = { ...club.current.progress };
    p[club.current.status] -= 1;
    p[status] += 1;
    return p;
  }, [club, status]);

  const members = useMemo(() => club.members.map((mb) => (mb.me ? { ...mb, status } : mb)), [club, status]);
  const counts = useMemo(() => ({
    all: members.length,
    playing: members.filter((mb) => mb.status === 'playing').length,
    stopped: members.filter((mb) => mb.status === 'stopped').length,
    abandoned: members.filter((mb) => mb.status === 'abandoned').length,
    finished: members.filter((mb) => mb.status === 'finished').length,
  }), [members]);
  const shownMembers = memberFilter === 'all' ? members : members.filter((mb) => mb.status === memberFilter);

  const feed = posts.filter((p) => p.club === club.name);
  const shelf = club.shelf.filter((s) => norm(s.game.title).includes(norm(shelfQuery.trim())));
  const hasActivities = club.id === 'c1';

  const changeClub = (id: string) => {
    onClubChange(id);
    setMemberFilter('all');
    setShelfQuery('');
  };

  const nowPanel = (
    <div className="panel-stack">
      {club.current && progress ? (
        <ClubGameCard
          game={club.current.game}
          period={club.current.period}
          daysLeft={club.current.daysLeft}
          progress={progress}
          status={status}
          onStatusChange={(s) => setMyStatus((m) => ({ ...m, [club.id]: s }))}
          onPublish={() => toast('Publicar sobre o jogo do mês chega na próxima versão')}
          onOpen={() => toast(`Página de ${club.current!.game.title} chega na próxima versão`)}
        />
      ) : (
        <EmptyState
          icon={<IconDeviceGamepad2 size={24} />}
          title="Nenhum jogo do mês ainda"
          body={club.isAdmin ? 'Abra uma votação para o clube escolher o próximo jogo' : 'Quando o clube escolher um jogo, ele aparece aqui'}
          action={club.isAdmin ? <Button variant="secondary" icon={<IconPlus size={20} />} onClick={() => toast('Criar votação chega na próxima versão')}>Nova votação</Button> : undefined}
        />
      )}
      <section aria-labelledby="club-posts" className="panel-section">
        <h2 id="club-posts" className="section-head__title">Publicações</h2>
        {feed.length ? (
          <ul className="feed" aria-label="Publicações do clube">
            {feed.map((p) => <li key={p.id}><PostCard post={p} toast={toast} /></li>)}
          </ul>
        ) : (
          <EmptyState icon={<IconArticle size={24} />} title="Nenhuma publicação ainda" body="Conte o que está achando do jogo do mês" />
        )}
      </section>
    </div>
  );

  const activitiesPanel = hasActivities ? (
    <div className="panel-stack">
      <Button variant="secondary" icon={<IconPlus size={20} />} fullWidth onClick={() => toast('Criar votação chega na próxima versão')}>Nova votação</Button>
      <section aria-labelledby="club-meeting" className="panel-section">
        <div id="club-meeting"><SectionHeader title="Próximo encontro" action="Todos" onAction={() => toast('Agenda do clube chega na próxima versão')} /></div>
        <MeetingCard />
      </section>
      <section aria-labelledby="club-polls" className="panel-section">
        <div id="club-polls"><SectionHeader title="Votações abertas" /></div>
        <PollCard
          title={poll.title}
          endsInDays={poll.endsInDays}
          voted={poll.voted + (pollPending ? 0 : 1)}
          members={poll.members}
          pending={pollPending}
          onQuickVote={onQuickVote}
          onOpenList={onOpenVotes}
        />
        <PollRow title="Próximo encontro" endsInDays={5} voted={8} members={15} onOpen={() => toast('Votação do encontro chega na próxima versão')} />
      </section>
    </div>
  ) : (
    <EmptyState icon={<IconListCheck size={24} />} title="Nenhuma atividade aberta" body="Votações e encontros do clube aparecem aqui" />
  );

  const membersPanel = (
    <div className="panel-stack">
      <Button variant="secondary" icon={<IconUserPlus size={20} />} fullWidth onClick={() => toast('Convite copiado')}>Convidar pessoas</Button>
      <div className="h-scroll">
        <ChoiceGroup
          label="Filtrar membros"
          value={memberFilter}
          onChange={setMemberFilter}
          options={[
            { value: 'all', label: 'Todos', count: counts.all },
            { value: 'playing', label: 'Jogando', count: counts.playing, icon: <IconPlayerPlay size={16} /> },
            { value: 'stopped', label: 'Pararam', count: counts.stopped, icon: <IconPlayerPause size={16} /> },
            { value: 'abandoned', label: 'Abandonaram', count: counts.abandoned, icon: <IconPlayerStop size={16} /> },
            { value: 'finished', label: 'Terminaram', count: counts.finished, icon: <IconCheck size={16} /> },
          ]}
        />
      </div>
      <ul className="member-list" aria-label="Membros">
        {shownMembers.map((mb) => <li key={mb.name}><MemberRow member={mb} canManage={club.isAdmin} toast={toast} /></li>)}
      </ul>
    </div>
  );

  const shelfPanel = (
    <div className="panel-stack">
      <div className="shelf-tools">
        <IconButton
          variant="subtle"
          label={shelfView === 'list' ? 'Ver em colunas' : 'Ver em lista'}
          icon={shelfView === 'list' ? <IconLayoutGrid size={20} /> : <IconLayoutList size={20} />}
          onClick={() => setShelfView((v) => (v === 'list' ? 'grid' : 'list'))}
        />
        <div className="shelf-tools__search">
          <SearchField label="Buscar na estante" placeholder="Buscar na estante" value={shelfQuery} onChange={setShelfQuery} />
        </div>
      </div>
      {shelf.length ? (
        <ul className={shelfView === 'list' ? 'shelf-list' : 'shelf-grid'} aria-label="Estante do clube">
          {shelf.map((s) => (
            <li key={s.period}>
              <ClubGameCard
                variant={shelfView === 'list' ? 'shelf' : 'tile'}
                game={s.game}
                period={s.period}
                rating={s.rating}
                finished={s.finished}
                members={s.members}
                onOpen={() => toast(`Página de ${s.game.title} chega na próxima versão`)}
              />
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState live icon={<IconSearch size={24} />} title={`Nada na estante com “${shelfQuery}”`} body="Confira a grafia ou tente outro termo" />
      )}
    </div>
  );

  return (
    <div ref={scrollRef} className="proto-scroll club-screen" onScroll={onScroll} hidden={hidden}>
      <ClubHeader club={club} clubs={clubs} memberCount={members.length} onClubChange={changeClub} toast={toast} />
      <div className="sticky-tabs">
        <SegmentedTabs
          label="Seções do clube"
          appearance="underline"
          labelOnSelected
          value={tab}
          onChange={setTab}
          items={[
            { key: 'now', label: 'Agora', icon: <IconDeviceGamepad2 size={22} />, activeIcon: <IconDeviceGamepad2Filled size={22} />, panel: nowPanel },
            { key: 'activities', label: 'Atividades', icon: <IconListCheck size={22} />, activeIcon: <IconListCheckFilled size={22} />, dot: hasActivities && pollPending, dotLabel: 'votação pendente', panel: activitiesPanel },
            { key: 'members', label: 'Membros', icon: <IconUsers size={22} />, activeIcon: <IconUsersFilled size={22} />, panel: membersPanel },
            { key: 'shelf', label: 'Estante', icon: <IconBooks size={22} />, activeIcon: <IconBooksFilled size={22} />, panel: shelfPanel },
          ]}
        />
      </div>
    </div>
  );
}
