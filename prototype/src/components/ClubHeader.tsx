import { useState, type CSSProperties } from 'react';
import { Drawer, DrawerDivider, DrawerItem, IconButton } from '@clube-do-jogo/design-system';
import { IconBell, IconCirclePlus, IconKey, IconSend } from '@clube-do-jogo/design-system/icons';
import { LOGO_PATHS } from '@clube-do-jogo/design-system/components/specific/ClubGameCover/art';
import type { Club } from '../data';
import type { ShowToast } from './Toast';
import { useScreen } from './PhoneFrame';

const initialsOf = (club: Club) => club.name.split(/\s+/).filter((w) => /^\p{Lu}/u.test(w)).slice(0, 2).map((w) => w[0]).join('');

/** Miniatura redonda do clube: a foto ou, sem foto, as iniciais sobre o fundo de clube sem capa. */
export function ClubThumb({ club, size = 32 }: { club: Club; size?: number }) {
  return (
    <span className="club-thumb" style={{ '--club-thumb-size': `${size / 16}rem` } as CSSProperties} aria-hidden="true">
      {club.cover ? <img src={club.cover} alt="" /> : <span>{initialsOf(club)}</span>}
    </span>
  );
}

const activityLabel = (n: number) => (n === 1 ? '1 atividade' : `${n} atividades`);

interface ClubHeaderProps {
  club: Club;
  clubs: Club[];
  memberCount: number;
  onClubChange: (id: string) => void;
  toast: ShowToast;
}

/** Topo da tela do clube: foto, troca de clube, conversas, notificações, nome e números. */
export function ClubHeader({ club, clubs, memberCount, onClubChange, toast }: ClubHeaderProps) {
  const [switching, setSwitching] = useState(false);
  const screen = useScreen();
  const pending = clubs.some((c) => c.id !== club.id && c.activities > 0);
  const later = (text: string) => { setSwitching(false); toast(text); };
  return (
    <header className="club-hero">
      <div className="club-hero__media" aria-hidden="true">
        {club.cover && <img src={club.cover} alt="" />}
      </div>

      <div className="club-hero__bar">
        {/* Clube e conversas dividem a mesma pílula de vidro. O vidro fica atrás, como irmão,
            para não virar a base do desfoque do menu de clubes que abre por cima. */}
        <div className="club-hero__pill">
          <span className="club-hero__pill-glass cj-glass" aria-hidden="true" />
          <button
            type="button"
            className="club-switch"
            aria-haspopup="dialog"
            aria-expanded={switching}
            aria-label={`Trocar de clube. ${club.name}`}
            onClick={() => setSwitching(true)}
          >
            <span className="club-switch__thumb">
              <ClubThumb club={club} size={36} />
              {pending && <span className="club-switch__dot" />}
            </span>
          </button>
          <IconButton
            variant="plain"
            label="Conversas do clube"
            count={club.unreadChats}
            icon={<IconSend size={22} />}
            onClick={() => toast('Conversas do clube chegam na próxima versão')}
          />
        </div>

        <svg className="club-hero__logo" role="img" aria-label="Clube do Jogo" viewBox="0 0 104 85" dangerouslySetInnerHTML={{ __html: LOGO_PATHS }} />

        <div className="club-hero__actions">
          <IconButton
            variant="glass"
            label="Notificações"
            count={club.unreadNotifications}
            icon={<IconBell size={22} />}
            onClick={() => toast('Notificações chegam na próxima versão')}
          />
        </div>
      </div>

      <Drawer open={switching} onClose={() => setSwitching(false)} title="Seus clubes" container={screen}>
        {clubs.map((c) => (
          <DrawerItem
            key={c.id}
            title={c.name}
            description={`${c.members.length} membros`}
            news={c.activities > 0 ? activityLabel(c.activities) : undefined}
            media={c.cover ? <img src={c.cover} alt="" /> : <span className="club-tile-initials">{initialsOf(c)}</span>}
            current={c.id === club.id}
            data-autofocus={c.id === club.id ? '' : undefined}
            onClick={() => { setSwitching(false); if (c.id !== club.id) onClubChange(c.id); }}
          />
        ))}
        <DrawerDivider />
        <DrawerItem
          title="Criar grupo"
          description="Monte um grupo e convide pessoas"
          icon={<IconCirclePlus size={24} stroke={2} />}
          onClick={() => later('Criar grupo chega na próxima versão')}
        />
        <DrawerItem
          title="Entrar com código"
          description="Use um código de convite"
          icon={<IconKey size={24} stroke={2} />}
          onClick={() => later('Entrar com código chega na próxima versão')}
        />
      </Drawer>

      <h1 className="club-hero__name">{club.name}</h1>
      <ul className="club-hero__stats">
        <li><strong>{memberCount}</strong> membros</li>
        <li><strong>{club.shelf.length}</strong> jogos na estante</li>
        <li><strong>{club.postCount}</strong> publicações</li>
      </ul>
    </header>
  );
}
