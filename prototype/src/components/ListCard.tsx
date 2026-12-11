import { motion } from 'motion/react';
import { Avatar, Tag, pressable } from '@clube-do-jogo/design-system';
import { IconDeviceGamepad2 } from '@clube-do-jogo/design-system/icons';
import type { GameList } from '../data';

const SHOWN = 4;

/** Lista de jogos feita por alguém: título, descrição, prévia das capas e autor. */
export function ListCard({ list, onOpen }: { list: GameList; onOpen: () => void }) {
  const rest = list.games - SHOWN;
  return (
    <motion.article {...pressable} className="list-card">
      <div className="list-card__head">
        <h3 className="list-card__title">
          <a href="#" className="list-card__link" onClick={(e) => { e.preventDefault(); onOpen(); }}>{list.title}</a>
        </h3>
        <Tag variant="count">{list.games} jogos</Tag>
      </div>
      <p className="list-card__desc">{list.description}</p>
      <div className="list-card__covers" aria-hidden="true">
        {Array.from({ length: Math.min(SHOWN, list.games) }, (_, i) => (
          <span key={i} className="list-card__cover"><IconDeviceGamepad2 size={20} /></span>
        ))}
        {rest > 0 && <span className="list-card__cover list-card__cover--more">+{rest}</span>}
      </div>
      <div className="list-card__author">
        <Avatar name={list.author.name} initials={list.author.initials} hue={list.author.hue} size={32} decorative />
        <span>
          <span className="list-card__name">{list.author.name}</span>
          <span className="list-card__meta">{list.authorMeta}</span>
        </span>
      </div>
    </motion.article>
  );
}
