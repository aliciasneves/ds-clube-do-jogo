import { IconCrown, IconCheckbox, IconDeviceGamepad2 } from '@tabler/icons-react';
import { motion } from 'motion/react';
import { Badge } from '../Badge/Badge';
import { pressable } from '../../motion/motion';
import { AvatarGroup } from '../Avatar/Avatar';
import './ClubCard.css';

export interface ClubCardProps {
  name: string;
  cover?: string;
  memberCount: number;
  members: { name: string; initials: string; hue: number }[];
  isAdmin?: boolean;
  votingOpen?: boolean;
  currentGame?: { title: string; month: string; cover?: string };
  href?: string;
}

/**
 * Cartão de clube. Nome é o link principal (área estendida ao cartão). Texto sobre imagem
 * fica sempre num painel com véu (`background-media-scrim`) para garantir contraste com qualquer capa.
 */
export function ClubCard({ name, cover, memberCount, members, isAdmin, votingOpen, currentGame, href = '#' }: ClubCardProps) {
  return (
    <motion.article {...pressable} className={`cj-club${cover ? '' : ' cj-club--no-cover'}`}>
      {cover && <img className="cj-club__cover" src={cover} alt="" />}
      <div className="cj-club__badges">
        {isAdmin ? <Badge tone="neutral" label="Admin" icon={<IconCrown size={18} stroke={2} />} /> : <span />}
        {votingOpen && <Badge tone="attention" label="Votação aberta" icon={<IconCheckbox size={18} stroke={2} />} />}
      </div>
      <div className="cj-club__panel">
        <h3 className="cj-club__name">
          <a className="cj-club__link" href={href}>{name}</a>
        </h3>
        <div className="cj-club__members">
          <AvatarGroup people={members} total={memberCount} />
          <span>{memberCount} membros</span>
        </div>
        <div className="cj-club__band">
          <div className="cj-club__game-cover" aria-hidden="true">
            {currentGame?.cover ? <img src={currentGame.cover} alt="" /> : <IconDeviceGamepad2 size={22} stroke={2} />}
          </div>
          <div>
            <p className="cj-club__game-title">{currentGame ? currentGame.title : 'Sem jogo do mês'}</p>
            <p className="cj-club__game-meta">
              {currentGame ? `Jogo de ${currentGame.month}` : votingOpen ? 'A votação está rolando' : 'Abra uma votação para escolher'}
            </p>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
