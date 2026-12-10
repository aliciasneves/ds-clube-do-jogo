import { useId } from 'react';
import { ChoiceButton, useChoiceGroupKeys, type ChoiceButtonTone } from '../../global/ChoiceButton/ChoiceButton';
import { ClubGameCover } from '../ClubGameCover/ClubGameCover';
import { GenrePills } from '../GenrePills/GenrePills';
import { useCoverHue } from '../../../color/useCoverHue';
import { AvatarGroup, type AvatarProps } from '../../global/Avatar/Avatar';
import type { ClubGame } from '../ClubGameCard/ClubGameCard';
import './ClubGameVoteCard.css';

export type Vote = 'no' | 'maybe' | 'yes';

export interface Voter extends Pick<AvatarProps, 'name' | 'initials' | 'hue' | 'src'> {
  vote: Vote;
}

export interface ClubGameVoteCardProps {
  game: ClubGame & { platforms?: string[] };
  /** O seu voto. Sem voto, nenhuma opção fica marcada. */
  vote?: Vote | null;
  /** Total de votos em cada opção, já contando o seu. Aparece só na opção marcada. */
  counts: Record<Vote, number>;
  /** Quem já votou. A pilha mostra até três, primeiro quem jogaria. */
  voters?: Voter[];
  /** Você já usou todos os seus “Jogaria”: a opção fica bloqueada neste jogo até você desmarcar outro. */
  yesBlocked?: boolean;
  onVote?: (vote: Vote) => void;
  /** Abre a lista de votos. Sem nenhum voto, o botão dá lugar a “Nenhum voto ainda”. */
  onSeeVotes?: () => void;
}

const CHOICES: { value: Vote; label: string; tone: ChoiceButtonTone }[] = [
  { value: 'no', label: 'Não jogaria', tone: 'danger' },
  { value: 'maybe', label: 'Neutro', tone: 'neutral' },
  { value: 'yes', label: 'Jogaria', tone: 'brand' },
];

const people = (n: number) => (n === 1 ? '1 pessoa' : `${n} pessoas`);

/**
 * Candidato de uma votação do clube: capa, dados do jogo, quem já votou e os três votos.
 * Usa o ClubGameCover para a capa.
 */
export function ClubGameVoteCard({ game, vote = null, counts, voters = [], yesBlocked, onVote, onSeeVotes }: ClubGameVoteCardProps) {
  const hint = useId();
  const coverHue = useCoverHue(game.hue == null ? game.cover : undefined);
  const hue = game.hue ?? coverHue;
  const stack = [...voters.filter((v) => v.vote === 'yes'), ...voters.filter((v) => v.vote !== 'yes')];
  const hasVotes = stack.length > 0 || counts.no + counts.maybe + counts.yes > 0;
  const isDisabled = (v: Vote) => v === 'yes' && !!yesBlocked && vote !== 'yes';
  const keys = useChoiceGroupKeys(CHOICES.map((c) => c.value), vote, (v) => onVote?.(v), isDisabled);

  return (
    <article className="cj-vote-card">
      <div className="cj-vote-card__top">
        <ClubGameCover title={game.title} cover={game.cover} hue={hue ?? undefined} width={96} decorative />
        <div className="cj-vote-card__info">
          <h3 className="cj-vote-card__title">{game.title}</h3>
          {game.year && <p className="cj-vote-card__meta cj-vote-card__meta--year">{game.year}</p>}
          {(game.genres?.length ?? 0) > 0 && <GenrePills genres={game.genres!} hue={hue} className="cj-vote-card__genres" />}
          {(game.platforms?.length ?? 0) > 0 && <p className="cj-vote-card__meta cj-vote-card__meta--platforms">{game.platforms!.join(' · ')}</p>}
          <span className="cj-vote-card__spacer" />
          {hasVotes ? (
            <button type="button" className="cj-vote-card__votes" onClick={onSeeVotes}>
              {stack.length > 0 && <span aria-hidden="true"><AvatarGroup people={stack} max={3} size={24} /></span>}
              <span>Ver votos<span className="cj-visually-hidden"> de {game.title}</span></span>
            </button>
          ) : (
            <p className="cj-vote-card__votes cj-vote-card__votes--empty">Nenhum voto ainda</p>
          )}
        </div>
      </div>
      <div className="cj-vote-card__choices" role="radiogroup" aria-label={game.title}>
        {CHOICES.map((c, i) => {
          const disabled = isDisabled(c.value);
          return (
            <ChoiceButton
              key={c.value}
              {...keys(i)}
              label={c.label}
              selected={vote === c.value}
              count={counts[c.value]}
              countLabel={people(counts[c.value])}
              showCount="selected"
              tone={c.tone}
              surface="raised"
              shape="rounded"
              disabled={disabled}
              aria-describedby={disabled ? hint : undefined}
              onClick={() => onVote?.(c.value)}
            />
          );
        })}
      </div>
      {yesBlocked && vote !== 'yes' && <p id={hint} className="cj-visually-hidden">Desmarque um jogo para trocar o voto</p>}
    </article>
  );
}
