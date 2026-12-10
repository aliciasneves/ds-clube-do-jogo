import type { ReactNode } from 'react';
import { IconDeviceGamepad2, IconDots, IconStarFilled } from '../../../icons';
import { motion } from 'motion/react';
import { Tag } from '../../global/Tag/Tag';
import { Menu, type MenuItem, type MenuQuickAction } from '../../global/Menu/Menu';
import { pressable } from '../../../motion/motion';
import './DefaultGameCover.css';

export interface Game {
  title: string;
  year: number;
  cover?: string;
  isNew?: boolean;
}

export interface DefaultGameCoverProps {
  game: Game;
  /** `grid` = capa vertical em colunas · `row` = linha compacta de lista */
  layout?: 'grid' | 'row';
  href?: string;
  onOpen?: () => void;
  onMore?: () => void;
  /** Ações do menu “Mais opções”. Com elas, o botão abre um menu de vidro. */
  moreActions?: MenuItem[];
  /** Ações rápidas em ícone no rodapé do menu: favoritar, salvar, compartilhar. */
  quickActions?: MenuQuickAction[];
  /** Conteúdo extra na linha (ex.: selo de status). */
  extra?: ReactNode;
}

/**
 * Cartão de jogo. Padrão “cartão com link principal”: o título é o link e sua área se estende
 * ao cartão todo via pseudo-elemento — um único ponto de Tab, sem botões aninhados em links.
 * O menu “Mais opções” é um botão irmão, alcançável à parte.
 */
export function DefaultGameCover({ game, layout = 'grid', href = '#', onOpen, onMore, moreActions, quickActions, extra }: DefaultGameCoverProps) {
  const releaseLabel = 'Lançamento';
  return (
    <motion.article {...pressable} className={`cj-default-cover cj-default-cover--${layout}`}>
      <div className="cj-default-cover__cover">
        {game.cover ? (
          <img src={game.cover} alt="" loading="lazy" />
        ) : (
          <span className="cj-default-cover__placeholder" aria-hidden="true"><IconDeviceGamepad2 size={24} stroke={2} /></span>
        )}
        {game.isNew && layout === 'grid' && (
          <span className="cj-default-cover__release"><Tag variant="release" icon={<IconStarFilled size={14} />}>{releaseLabel}</Tag></span>
        )}
      </div>
      <div className="cj-default-cover__info">
        <div className="cj-default-cover__text">
          <h3 className="cj-default-cover__title">
            <a href={href} onClick={(e) => { if (onOpen) { e.preventDefault(); onOpen(); } }} className="cj-default-cover__link">
              {game.title}
            </a>
          </h3>
          <p className="cj-default-cover__year">
            <span className="cj-visually-hidden">Lançado em </span>{game.year}
            {game.isNew && layout === 'row' && <> · <span className="cj-default-cover__new">{releaseLabel}</span></>}
          </p>
          {extra}
        </div>
        {moreActions ? (
          <Menu
            label={`Opções de ${game.title}`}
            align="end"
            sections={[{ items: moreActions }]}
            quickActions={quickActions}
            width={260}
            trigger={(p) => (
              <button {...p} type="button" className="cj-default-cover__more" aria-label={`Mais opções para ${game.title}`} onPointerDown={(e) => e.stopPropagation()}>
                <IconDots aria-hidden="true" size={20} stroke={2} />
              </button>
            )}
          />
        ) : onMore && (
          <button type="button" className="cj-default-cover__more" aria-label={`Mais opções para ${game.title}`} onClick={onMore} onPointerDown={(e) => e.stopPropagation()}>
            <IconDots aria-hidden="true" size={20} stroke={2} />
          </button>
        )}
      </div>
    </motion.article>
  );
}
