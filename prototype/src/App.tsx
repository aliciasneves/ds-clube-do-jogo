import { useCallback, useEffect, useRef, useState, type UIEvent } from 'react';
import { AnimatePresence } from 'motion/react';
import { EmptyState, TabBar, type CreateAction, type TabBarItem, type Vote } from '@clube-do-jogo/design-system';
import {
  IconBook2, IconNote, IconNotebook, IconNotebookFilled, IconPencil, IconHourglass, IconSearch, IconSearchFilled,
  IconUser, IconUserFilled, IconUsersGroup, IconUsersGroupFilled,
} from '@clube-do-jogo/design-system/icons';
import { clubs, poll, yesLimit } from './data';
import { PhoneFrame } from './components/PhoneFrame';
import { Overlay } from './components/Overlay';
import { Toast, useToast } from './components/Toast';
import { ClubScreen } from './screens/ClubScreen';
import { ExploreScreen } from './screens/ExploreScreen';
import { QuickVote, VoteList } from './screens/VoteScreens';

type Screen = 'club' | 'explore' | 'diary' | 'profile';

const tabs: (TabBarItem & { key: Screen })[] = [
  { key: 'club', label: 'Clube', href: '#clube', icon: <IconUsersGroup size={22} />, activeIcon: <IconUsersGroupFilled size={22} /> },
  { key: 'explore', label: 'Explorar', href: '#explorar', icon: <IconSearch size={22} />, activeIcon: <IconSearchFilled size={22} /> },
  { key: 'diary', label: 'Diário', href: '#diario', icon: <IconNotebook size={22} />, activeIcon: <IconNotebookFilled size={22} /> },
  { key: 'profile', label: 'Perfil', href: '#perfil', icon: <IconUser size={22} />, activeIcon: <IconUserFilled size={22} /> },
];

const fromHash = (): Screen => tabs.find((t) => t.href === window.location.hash)?.key ?? 'club';

export function App() {
  const [screen, setScreen] = useState<Screen>(fromHash);
  const [clubId, setClubId] = useState(clubs[0].id);
  const [overlay, setOverlay] = useState<'vote' | 'list' | null>(null);
  const [votes, setVotes] = useState<Record<string, Vote>>({});
  const [collapsed, setCollapsed] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const scrollTops = useRef<Partial<Record<Screen, number>>>({});
  const lastY = useRef(0);
  const appRef = useRef<HTMLDivElement>(null);
  const { message, show: toast } = useToast();

  const club = clubs.find((c) => c.id === clubId) ?? clubs[0];
  const limit = yesLimit(poll.candidates.length);
  const pollPending = Object.keys(votes).length === 0;

  // A barra recolhe ao rolar para baixo e volta ao rolar para cima, como no app.
  const onScroll = useCallback((e: UIEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const y = el.scrollTop;
    const dy = y - lastY.current;
    scrollTops.current[screen] = y;
    setScrolled(y > 8);
    // Página curta: a barra fica aberta, e a rolagem já reserva o espaço dela.
    if (el.classList.contains('proto-scroll--short')) {
      setCollapsed(false);
      lastY.current = y;
      return;
    }
    // No fim da página a barra recolhe: o último item termina perto da borda, ao lado do Criar.
    if (dy > 0 && y + el.clientHeight >= el.scrollHeight - 1) {
      setCollapsed(true);
      lastY.current = y;
      return;
    }
    if (Math.abs(dy) < 8) return;
    setCollapsed(dy > 0 && y > 40);
    lastY.current = y;
  }, [screen]);

  /** Mostra a tela com a barra aberta e a rolagem de onde ela estava. */
  const show = useCallback((next: Screen) => {
    setScreen(next);
    const y = scrollTops.current[next] ?? 0;
    lastY.current = y;
    setScrolled(y > 8);
    setCollapsed(false);
  }, []);

  const navigate = (key: string) => {
    show(key as Screen);
    window.history.replaceState(null, '', tabs.find((t) => t.key === key)?.href);
  };

  // Com a votação aberta, o resto do app sai do foco e do leitor de tela.
  useEffect(() => {
    if (appRef.current) appRef.current.inert = overlay !== null;
  }, [overlay]);

  useEffect(() => {
    // Só os endereços das telas trocam de tela; outros (#conteudo) são âncoras comuns.
    const onHash = () => { if (tabs.some((t) => t.href === window.location.hash)) show(fromHash()); };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [show]);

  const setVote = (id: string, vote: Vote | null) => setVotes((v) => {
    const next = { ...v };
    if (vote) next[id] = vote;
    else delete next[id];
    return next;
  });

  const createActions: CreateAction[] = [
    { key: 'publish', title: 'Publicar', description: 'Compartilhe algo com a comunidade', icon: <IconPencil size={24} stroke={2} />, onSelect: () => toast('Publicar chega na próxima versão') },
    { key: 'review', title: 'Resenha', description: 'Avalie um jogo que você jogou', icon: <IconBook2 size={24} stroke={2} />, onSelect: () => toast('Resenha chega na próxima versão') },
    { key: 'note', title: 'Anotação', description: 'Guarde uma ideia no seu diário', icon: <IconNote size={24} stroke={2} />, onSelect: () => toast('Anotação chega na próxima versão') },
  ];

  const placeholder = (key: Screen, title: string) => (
    <div className="proto-scroll proto-scroll--short placeholder-screen" hidden={screen !== key}>
      <h1 className="cj-visually-hidden">{title}</h1>
      <EmptyState icon={<IconHourglass size={24} />} title="Em construção" body={`${title} chega na próxima versão do protótipo`} />
    </div>
  );

  return (
    <div className="cj-root proto-root">
      <PhoneFrame statusSolid={scrolled || overlay !== null}>
        <div className="proto-app" ref={appRef}>
          <a
            className="proto-skip"
            href="#conteudo"
            onClick={(e) => { e.preventDefault(); document.getElementById('conteudo')?.focus(); }}
          >
            Pular para o conteúdo
          </a>
          <main id="conteudo" className="proto-main" tabIndex={-1}>
            <ClubScreen
              hidden={screen !== 'club'}
              club={club}
              clubs={clubs}
              onClubChange={setClubId}
              onScroll={onScroll}
              pollPending={pollPending}
              onQuickVote={() => setOverlay('vote')}
              onOpenVotes={() => setOverlay('list')}
              toast={toast}
            />
            <ExploreScreen hidden={screen !== 'explore'} onScroll={onScroll} toast={toast} />
            {placeholder('diary', 'Diário')}
            {placeholder('profile', 'Perfil')}
          </main>
          <div className="proto-tabbar">
            <TabBar items={tabs} current={screen} onNavigate={navigate} createActions={createActions} collapsed={collapsed} />
          </div>
        </div>

        <AnimatePresence>
          {overlay === 'vote' && (
            <Overlay key="vote" label="Votação rápida" onClose={() => setOverlay(null)}>
              <QuickVote
                candidates={poll.candidates}
                votes={votes}
                limit={limit}
                onVote={setVote}
                onClose={() => setOverlay(null)}
                onOpenList={() => setOverlay('list')}
                toast={toast}
              />
            </Overlay>
          )}
          {overlay === 'list' && (
            <Overlay key="list" label={poll.title} onClose={() => setOverlay(null)}>
              <VoteList
                candidates={poll.candidates}
                votes={votes}
                limit={limit}
                onVote={setVote}
                onClose={() => setOverlay(null)}
                onQuickVote={() => setOverlay('vote')}
                toast={toast}
              />
            </Overlay>
          )}
        </AnimatePresence>

        <Toast message={message} />
      </PhoneFrame>
    </div>
  );
}
