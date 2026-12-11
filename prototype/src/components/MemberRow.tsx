import type { ReactElement } from 'react';
import { Avatar, Badge, IconButton, Menu, type GameStatus } from '@clube-do-jogo/design-system';
import { IconCheck, IconDots, IconMessageCircle, IconPlayerPause, IconPlayerPlay, IconPlayerStop, IconUserMinus } from '@clube-do-jogo/design-system/icons';
import type { Member } from '../data';
import type { ShowToast } from './Toast';
import { decimal } from './Stars';

const STATUS: Record<GameStatus, { label: string; icon: ReactElement }> = {
  playing: { label: 'Jogando', icon: <IconPlayerPlay size={12} /> },
  stopped: { label: 'Parou', icon: <IconPlayerPause size={12} /> },
  abandoned: { label: 'Abandonou', icon: <IconPlayerStop size={12} /> },
  finished: { label: 'Terminou', icon: <IconCheck size={12} /> },
};

/** Membro do clube com o status no jogo do mês. */
export function MemberRow({ member, canManage, toast }: { member: Member; canManage: boolean; toast: ShowToast }) {
  const s = STATUS[member.status];
  const status = member.status === 'finished' && member.rating != null ? `${s.label} · nota ${decimal(member.rating)}` : s.label;
  return (
    <div className="member">
      <Avatar name={member.name} initials={member.initials} hue={member.hue} decorative />
      <div className="member__text">
        <p className="member__name">
          {member.name}
          {member.admin && <Badge label="admin" />}
        </p>
        <p className={`member__status member__status--${member.status}`}>
          <span className="member__status-icon" aria-hidden="true">{s.icon}</span>
          {status}
        </p>
      </div>
      {!member.me && (
        <Menu
          label={`Opções de ${member.name}`}
          align="end"
          width={232}
          sections={[{
            items: [
              { key: 'chat', label: 'Mandar mensagem', icon: <IconMessageCircle size={20} />, onSelect: () => toast(`Conversa com ${member.name} chega na próxima versão`) },
              ...(canManage && !member.admin
                ? [{ key: 'remove', label: 'Remover do clube', icon: <IconUserMinus size={20} />, danger: true, onSelect: () => toast(`${member.name} não foi removido: é só um protótipo`) }]
                : []),
            ],
          }]}
          trigger={(p) => <IconButton {...p} variant="plain" label={`Mais opções para ${member.name}`} icon={<IconDots size={20} />} />}
        />
      )}
    </div>
  );
}
