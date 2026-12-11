import { useEffect, useRef, useState, type KeyboardEvent, type ReactElement } from 'react';
import {
  AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useTransform, type PanInfo,
} from 'motion/react';
import {
  Button, ClubGameCover, ClubGameVoteCard, EmptyState, IconButton, duration, easing, type Vote,
} from '@clube-do-jogo/design-system';
import {
  IconArrowDown, IconArrowLeft, IconArrowRight, IconBolt, IconCircleCheck, IconPlus, IconX,
} from '@clube-do-jogo/design-system/icons';
import { FULL_H, FULL_W } from '@clube-do-jogo/design-system/components/specific/ClubGameCover/art';
import { poll, type Candidate } from '../data';
import type { ShowToast } from '../components/Toast';

const CARD_W = 296;
const CARD_H = Math.round((FULL_H * CARD_W) / FULL_W);
/** Distância (px) ou velocidade (px/s) que decide o voto ao soltar a carta. */
const DISTANCE = 96;
const SPEED = 600;

const LABEL: Record<Vote, string> = { no: 'Não jogaria', maybe: 'Neutro', yes: 'Jogaria' };

const intentOf = (x: number, y: number, min = 40): Vote | null => {
  if (Math.abs(x) >= Math.abs(y)) return Math.abs(x) < min ? null : x > 0 ? 'yes' : 'no';
  return y > min ? 'maybe' : null;
};

const exitFor = (dir: Vote, reduced: boolean | null) => {
  if (reduced) return { opacity: 0, transition: { duration: duration.quick } };
  const t = { duration: 0.32, ease: easing.out };
  if (dir === 'yes') return { x: 460, rotate: 18, opacity: 0, transition: t };
  if (dir === 'no') return { x: -460, rotate: -18, opacity: 0, transition: t };
  return { y: 560, opacity: 0, transition: t };
};

interface DeckCardProps {
  c: Candidate;
  depth: number;
  first: boolean;
  onDecide: (vote: Vote) => boolean;
  onIntent: (vote: Vote | null) => void;
}

/** Uma carta do monte. Só a de cima se arrasta: para a direita, esquerda ou para baixo. */
function DeckCard({ c, depth, first, onDecide, onIntent }: DeckCardProps) {
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotate = useTransform(x, [-220, 0, 220], [-12, 0, 12]);
  const top = depth === 0;

  const onDrag = (_: unknown, info: PanInfo) => onIntent(intentOf(info.offset.x, info.offset.y));
  const onDragEnd = (_: unknown, info: PanInfo) => {
    const { offset: o, velocity: v } = info;
    const dir = intentOf(o.x, o.y, DISTANCE) ?? (Math.abs(v.x) > SPEED ? (v.x > 0 ? 'yes' : 'no') : v.y > SPEED ? 'maybe' : null);
    if (dir && onDecide(dir)) return;
    onIntent(null);
    const back = { type: 'spring' as const, stiffness: 420, damping: 32 };
    animate(x, 0, back);
    animate(y, 0, back);
  };

  return (
    <motion.div
      className="qv-slot"
      style={{ zIndex: 10 - depth }}
      variants={{
        enter: reduced ? { opacity: 0 } : { opacity: 0, scale: 0.8, y: 48, rotate: -6 },
        exit: (dir: Vote) => exitFor(dir, reduced),
      }}
      initial="enter"
      animate={{
        opacity: depth > 2 ? 0 : 1,
        scale: 1 - depth * 0.05,
        y: depth * 14,
        rotate: depth === 0 ? 0 : depth === 1 ? 3 : -3,
        transition: reduced ? { duration: 0 } : { type: 'spring', stiffness: 260, damping: 24, delay: first ? depth * 0.08 : 0 },
      }}
      exit="exit"
      aria-hidden={!top || undefined}
    >
      <motion.div
        className="qv-drag"
        style={{ x, y, rotate }}
        drag={top && !reduced}
        dragMomentum={false}
        dragElastic={0.9}
        onDrag={onDrag}
        onDragEnd={onDragEnd}
      >
        <ClubGameCover
          variant="full"
          width={CARD_W}
          title={c.game.title}
          year={c.game.year}
          cover={c.game.cover}
          genres={c.game.genres}
          platforms={c.game.platforms}
        />
      </motion.div>
    </motion.div>
  );
}

interface VoteProps {
  candidates: Candidate[];
  votes: Record<string, Vote>;
  limit: number;
  toast: ShowToast;
}

/** Votação rápida: um jogo por vez, numa carta que se arrasta ou pelos três botões. */
export function QuickVote({ candidates, votes, limit, onVote, onClose, onOpenList, toast }: VoteProps & {
  onVote: (id: string, vote: Vote) => void;
  onClose: () => void;
  onOpenList: () => void;
}) {
  // A fila é a dos jogos ainda sem voto quando a votação abre.
  const [queue] = useState(() => candidates.filter((c) => !votes[c.id]));
  const [index, setIndex] = useState(0);
  const [exitDir, setExitDir] = useState<Vote>('yes');
  const [intent, setIntent] = useState<Vote | null>(null);
  const [blocked, setBlocked] = useState(false);

  const total = candidates.length;
  const done = Object.keys(votes).length;
  const yesUsed = Object.values(votes).filter((v) => v === 'yes').length;
  const yesBlocked = yesUsed >= limit;
  const current = queue[index];
  const visible = queue.slice(index, index + 3);
  const doneRef = useRef<HTMLDivElement>(null);

  // Quando a última carta sai, o foco vai para a próxima ação em vez de se perder com ela.
  useEffect(() => {
    if (!current && index > 0) doneRef.current?.querySelector<HTMLElement>('button')?.focus({ preventScroll: true });
  }, [current, index]);

  const decide = (vote: Vote) => {
    if (!current) return false;
    if (vote === 'yes' && yesBlocked) {
      setBlocked(true);
      setIntent(null);
      return false;
    }
    setBlocked(false);
    setExitDir(vote);
    onVote(current.id, vote);
    setIndex((i) => i + 1);
    setIntent(null);
    return true;
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const vote: Vote | null = e.key === 'ArrowLeft' ? 'no' : e.key === 'ArrowRight' ? 'yes' : e.key === 'ArrowDown' ? 'maybe' : null;
    if (!vote) return;
    e.preventDefault();
    decide(vote);
  };

  const choice = (vote: Vote, icon: ReactElement, iconEnd = false) => (
    <Button
      variant={intent === vote ? 'primary' : 'secondary'}
      icon={iconEnd ? undefined : icon}
      disabled={vote === 'yes' && yesBlocked}
      aria-describedby={vote === 'yes' && yesBlocked ? 'qv-limit' : undefined}
      onClick={() => decide(vote)}
      className="qv-choice"
    >
      {LABEL[vote]}{iconEnd && <span className="qv-choice__end" aria-hidden="true">{icon}</span>}
    </Button>
  );

  return (
    <div className="qv">
      <header className="sheet-head">
        <IconButton variant="plain" label="Fechar votação" icon={<IconX size={22} />} onClick={onClose} />
        <h1 className="sheet-head__title" id="qv-title">Votação rápida</h1>
        <p className="sheet-head__count" aria-label={`${done} de ${total} votados`}>{done} de {total}</p>
      </header>

      {current ? (
        <>
          <div
            className="qv-deck"
            style={{ blockSize: CARD_H + 40 }}
            tabIndex={0}
            role="group"
            aria-roledescription="carta"
            aria-label={`${current.game.title}, ${current.game.year}. Sugerido por ${current.by}.`}
            aria-describedby="qv-help"
            onKeyDown={onKeyDown}
            data-autofocus
          >
            <AnimatePresence custom={exitDir}>
              {visible.map((c, i) => (
                <DeckCard key={c.id} c={c} depth={i} first={index === 0} onDecide={decide} onIntent={setIntent} />
              )).reverse()}
            </AnimatePresence>
          </div>
          <p id="qv-help" className="cj-visually-hidden">Setas: esquerda para Não jogaria, baixo para Neutro, direita para Jogaria.</p>
          <p className="cj-visually-hidden" aria-live="polite">{current.game.title}, {done + 1} de {total}</p>

          <div className="qv-actions">
            <div className="qv-choices">
              {choice('no', <IconArrowLeft size={20} />)}
              {choice('maybe', <IconArrowDown size={20} />)}
              {choice('yes', <IconArrowRight size={20} />, true)}
            </div>
            <p id="qv-limit" className={`qv-hint${blocked ? ' is-alert' : ''}`} role={blocked ? 'alert' : undefined}>
              {yesBlocked ? `Você já usou seus ${limit} “Jogaria”. Troque um na lista completa.` : `Sugerido por ${current.by} · ${limit - yesUsed} “Jogaria” restantes`}
            </p>
            <Button variant="ghost" icon={<IconPlus size={20} />} onClick={() => toast('Sugerir um jogo chega na próxima versão')}>Adicionar jogo</Button>
          </div>
        </>
      ) : (
        <div className="qv-done" ref={doneRef}>
          <EmptyState
            icon={<IconCircleCheck size={24} />}
            title={queue.length ? 'Votos registrados' : 'Você já votou em todos'}
            body={`Você votou em ${done} de ${total} jogos. A votação encerra em ${poll.endsInDays} dias.`}
            action={
              <div className="qv-done__actions">
                <Button fullWidth onClick={onOpenList}>Ver lista completa</Button>
                <Button variant="secondary" fullWidth onClick={onClose}>Voltar ao clube</Button>
              </div>
            }
          />
        </div>
      )}
    </div>
  );
}

/** Lista completa da votação: todos os candidatos, com os votos de cada um. */
export function VoteList({ candidates, votes, limit, onVote, onClose, onQuickVote, toast }: VoteProps & {
  onVote: (id: string, vote: Vote | null) => void;
  onClose: () => void;
  onQuickVote: () => void;
}) {
  const yesUsed = Object.values(votes).filter((v) => v === 'yes').length;
  const pending = candidates.filter((c) => !votes[c.id]).length;
  const voted = poll.voted + (Object.keys(votes).length ? 1 : 0);

  return (
    <div className="vote-list-screen">
      <header className="sheet-head">
        <IconButton variant="plain" label="Voltar" icon={<IconArrowLeft size={22} />} onClick={onClose} />
        <div className="sheet-head__text">
          <h1 className="sheet-head__title">{poll.title}</h1>
          <p className="sheet-head__meta">encerra em {poll.endsInDays} dias · {voted}/{poll.members} votaram</p>
        </div>
        <span className="sheet-head__spacer" />
      </header>
      <div className="proto-scroll sheet-scroll">
        <p className="vote-list__hint" aria-live="polite">
          Marque até {limit} jogos como “Jogaria”. Você usou {yesUsed} de {limit}.
        </p>
        <ul className="vote-list" aria-label="Jogos da votação">
          {candidates.map((c) => {
            const mine = votes[c.id] ?? null;
            const counts = mine ? { ...c.counts, [mine]: c.counts[mine] + 1 } : c.counts;
            const voters = mine ? [{ name: 'Você', initials: 'EU', hue: 265, vote: mine }, ...c.voters] : c.voters;
            return (
              <li key={c.id}>
                <ClubGameVoteCard
                  game={c.game}
                  vote={mine}
                  counts={counts}
                  voters={voters}
                  yesBlocked={yesUsed >= limit}
                  onVote={(v) => onVote(c.id, v === mine ? null : v)}
                  onSeeVotes={() => toast(`Votos de ${c.game.title} chegam na próxima versão`)}
                />
              </li>
            );
          })}
        </ul>
      </div>
      {pending > 0 && (
        <div className="sheet-foot">
          <Button icon={<IconBolt size={20} />} fullWidth onClick={onQuickVote}>
            Votação rápida · {pending === 1 ? 'falta 1 jogo' : `faltam ${pending} jogos`}
          </Button>
        </div>
      )}
    </div>
  );
}
