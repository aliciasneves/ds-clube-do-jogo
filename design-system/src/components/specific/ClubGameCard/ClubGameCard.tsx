import { useLayoutEffect, useRef, useState, type ReactElement, type MouseEvent, type RefObject } from 'react';
import { motion } from 'motion/react';
import {
  IconUsers,
  IconPlus, IconPlayerPlay, IconPlayerPlayFilled, IconPlayerPause, IconPlayerPauseFilled, IconPlayerStop, IconPlayerStopFilled, IconCheck, IconCheckFilled,
  IconStar, IconStarFilled, IconStarHalfFilled,
} from '../../../icons';
import { pressable } from '../../../motion/motion';
import { gameColorStyle } from '../../../color/gameColor';
import { ClubGameCover } from '../ClubGameCover/ClubGameCover';
import { GenrePills } from '../GenrePills/GenrePills';
import { useCoverHue } from '../../../color/useCoverHue';
import { Button } from '../../global/Button/Button';
import { ChoiceButton } from '../../global/ChoiceButton/ChoiceButton';
import { ChoiceGroup, type Choice } from '../../global/ChoiceGroup/ChoiceGroup';
import './ClubGameCard.css';

/** `stopped`: pausou e pode voltar. `abandoned`: desistiu do jogo. */
export type GameStatus = 'playing' | 'stopped' | 'abandoned' | 'finished';

export interface ClubGame {
  title: string;
  year?: number;
  cover?: string;
  /** Gêneros, do mais marcante para o menos. O cartão só mostra pílulas quando há gêneros. */
  genres?: string[];
  /** Matiz fixo do destaque. Sem ele, vem da capa. */
  hue?: number;
}

export interface ClubGameCardProps {
  game: ClubGame;
  /**
   * `current`: jogo do mês em andamento, com Publicar e o seu status.
   * `month`: jogo de um mês passado, com o progresso do clube só para leitura.
   * `shelf`: linha da estante, com nota e quem finalizou.
   * `tile`: mosaico da estante, sem fundo.
   */
  variant?: 'current' | 'month' | 'shelf' | 'tile';
  /** Mês do jogo, já formatado: “Nov/2026” no jogo do mês, “Novembro 2026” na estante. */
  period: string;
  /** Só em `current`: dias até o fim do mês. */
  daysLeft?: number;
  /** `current` e `month`: quantas pessoas estão em cada status, já contando você. */
  progress?: Record<GameStatus, number>;
  /** O seu status. Em `current` você escolhe; em `month` fica marcado onde você parou. A marcação usa a cor do jogo. */
  status?: GameStatus;
  onStatusChange?: (status: GameStatus) => void;
  onPublish?: () => void;
  /** `shelf` e `tile`: nota do clube, de 0 a 5, em meios. */
  rating?: number;
  /** `shelf` e `tile`: quantas pessoas finalizaram e o total de membros. */
  finished?: number;
  members?: number;
  /** Largura fixa do mosaico. Sem ela, o mosaico ocupa a coluna da grade. */
  tileWidth?: number;
  href?: string;
  onOpen?: () => void;
}

const decimal = (n: number) => String(n).replace('.', ',');
const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

const STATUS: { value: GameStatus; label: string; one: string; many: string; icon: ReactElement; filled: ReactElement }[] = [
  { value: 'playing', label: 'Jogando', one: 'jogando', many: 'jogando', icon: <IconPlayerPlay size={20} />, filled: <IconPlayerPlayFilled size={20} /> },
  { value: 'stopped', label: 'Parei', one: 'parou', many: 'pararam', icon: <IconPlayerPause size={20} />, filled: <IconPlayerPauseFilled size={20} /> },
  { value: 'abandoned', label: 'Abandonei', one: 'abandonou', many: 'abandonaram', icon: <IconPlayerStop size={20} />, filled: <IconPlayerStopFilled size={20} /> },
  { value: 'finished', label: 'Finalizei', one: 'finalizou', many: 'finalizaram', icon: <IconCheck size={20} />, filled: <IconCheckFilled size={20} /> },
];

/** Largura do elemento, para o mosaico ocupar a coluna inteira da grade. */
function useWidth(ref: RefObject<HTMLElement | null>, on: boolean) {
  const [w, setW] = useState(160);
  useLayoutEffect(() => {
    if (!on || !ref.current) return;
    const el = ref.current;
    const ro = new ResizeObserver(() => setW(Math.round(el.getBoundingClientRect().width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [on, ref]);
  return w;
}

/** Cinco estrelas, em meios. Decorativas: a nota vem escrita ao lado. */
function Stars({ value }: { value: number }) {
  return (
    <span className="cj-club-game__stars" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((i) => {
        const Icon = value >= i ? IconStarFilled : value >= i - 0.5 ? IconStarHalfFilled : IconStar;
        return <span key={i} className={value >= i - 0.5 ? 'cj-club-game__star--on' : 'cj-club-game__star--off'}><Icon size={16} /></span>;
      })}
    </span>
  );
}

/**
 * Cartão de um jogo do clube: o jogo do mês, um mês passado ou um item da estante.
 * Usa o ClubGameCover para a capa. Jogos do catálogo usam o DefaultGameCover.
 */
export function ClubGameCard({
  game, variant = 'current', period, daysLeft, progress, status, onStatusChange, onPublish,
  rating = 0, finished = 0, members = 0, tileWidth, href = '#', onOpen,
}: ClubGameCardProps) {
  const tileRef = useRef<HTMLAnchorElement>(null);
  const fluidWidth = useWidth(tileRef, variant === 'tile' && !tileWidth);
  const coverHue = useCoverHue(game.hue == null ? game.cover : undefined);
  const hue = game.hue ?? coverHue;
  const color = gameColorStyle(hue);
  const genres = game.genres ?? [];
  const open = (e: MouseEvent) => { if (onOpen) { e.preventDefault(); onOpen(); } };
  const finishedText = `${finished}/${members} finalizaram`;

  if (variant === 'tile') {
    return (
      <motion.a {...pressable} ref={tileRef} href={href} onClick={open} className={`cj-club-game cj-club-game--tile`} style={{ ...color, ...(tileWidth ? { inlineSize: tileWidth } : {}) }}>
        <ClubGameCover title={game.title} cover={game.cover} hue={hue ?? undefined} width={tileWidth ?? fluidWidth} decorative />
        <span className="cj-club-game__tile-title" title={game.title}>{game.title}</span>
        <span className="cj-club-game__tile-meta">{period}</span>
        <span className="cj-club-game__tile-meta cj-club-game__tile-meta--tight cj-club-game__count"><IconUsers size={16} aria-hidden="true" /><span className="cj-club-game__count-text">{finishedText}</span></span>
        <span className="cj-club-game__rate"><Stars value={rating} /><span className="cj-club-game__tile-rate"><span className="cj-visually-hidden">Nota do clube: </span>{decimal(rating)}</span></span>
      </motion.a>
    );
  }

  const backdrop = (
    <span className="cj-club-game__backdrop" aria-hidden="true">
      {game.cover && <img src={game.cover} alt="" />}
    </span>
  );

  if (variant === 'shelf') {
    return (
      <motion.a {...pressable} href={href} onClick={open} className={`cj-club-game cj-club-game--shelf`} style={color}>
        {backdrop}
        <ClubGameCover title={game.title} cover={game.cover} hue={hue ?? undefined} width={88} decorative />
        <span className="cj-club-game__info">
          <span className="cj-club-game__overline">{period}</span>
          <span className="cj-club-game__shelf-title">{game.title}</span>
          <span className="cj-club-game__rate cj-club-game__rate--shelf">
            <Stars value={rating} />
            <span className="cj-club-game__overline">Nota do clube: {decimal(rating)}</span>
          </span>
          <span className="cj-club-game__done">
            <span className="cj-club-game__done-text cj-club-game__count"><IconUsers size={16} aria-hidden="true" /><span className="cj-club-game__count-text">{finishedText}</span></span>
          </span>
        </span>
      </motion.a>
    );
  }

  const left = daysLeft === undefined ? null : daysLeft === 0 ? 'último dia' : daysLeft === 1 ? 'falta 1 dia' : `faltam ${daysLeft} dias`;
  const overline = variant === 'current' && left ? `${period} · ${left}` : period;
  const counts = progress ?? { playing: 0, stopped: 0, abandoned: 0, finished: 0 };
  const choices: Choice[] = STATUS.map((s) => ({
    value: s.value, label: s.label, count: counts[s.value], countLabel: plural(counts[s.value], s.one, s.many), icon: s.icon, selectedIcon: s.filled,
  }));

  return (
    <motion.article {...pressable} className={`cj-club-game cj-club-game--${variant}`} style={color}>
      {backdrop}
      <div className="cj-club-game__row">
        <ClubGameCover title={game.title} cover={game.cover} hue={hue ?? undefined} width={128} decorative />
        <div className="cj-club-game__info cj-club-game__info--centered">
          <div>
            <p className="cj-club-game__overline">{overline}</p>
            <h3 className="cj-club-game__title">
              <a href={href} onClick={open} className="cj-club-game__link">{game.title}</a>
            </h3>
            {game.year && <p className="cj-club-game__year">{game.year}</p>}
            {genres.length > 0 && <GenrePills genres={genres} hue={hue} className="cj-club-game__genres" />}
          </div>
          {variant === 'current' && (
            <Button icon={<IconPlus size={20} />} fullWidth onClick={onPublish} className="cj-club-game__action">Publicar</Button>
          )}
        </div>
      </div>
      {variant === 'current' ? (
        <div className="cj-club-game__status">
          <ChoiceGroup label="Seu status no jogo" appearance="icon" surface="card" options={choices} value={status ?? null} onChange={(v) => onStatusChange?.(v as GameStatus)} />
        </div>
      ) : (
        <ul className="cj-club-game__progress" aria-label="Progresso do clube">
          {STATUS.map((s) => (
            <ChoiceButton
              key={s.value}
              readOnly
              surface="card"
              hideLabel
              label={`${plural(counts[s.value], s.one, s.many)}${status === s.value ? ', incluindo você' : ''}`}
              selected={status === s.value}
              icon={s.icon}
              selectedIcon={s.filled}
              count={counts[s.value]}
            />
          ))}
        </ul>
      )}
    </motion.article>
  );
}
