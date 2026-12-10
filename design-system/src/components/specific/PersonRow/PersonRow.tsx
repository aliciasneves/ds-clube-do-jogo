import { Avatar } from '../../global/Avatar/Avatar';
import { Button } from '../../global/Button/Button';
import './PersonRow.css';

export interface PersonRowProps {
  name: string;
  initials: string;
  hue?: number;
  /** Subtítulo: clube ou “N clubes”. */
  meta: string;
  following: boolean;
  onToggle: () => void;
}

/**
 * Linha de pessoa com botão Seguir/Seguindo (Button ghost, como no app). O estado é comunicado pela troca do rótulo
 * (padrão WAI-ARIA para toggles que mudam de texto) e o nome acessível começa pelo texto
 * visível — “Seguir Ana Ribeiro” / “Seguindo Ana Ribeiro” — atendendo ao WCAG 2.5.3.
 */
export function PersonRow({ name, initials, hue, meta, following, onToggle }: PersonRowProps) {
  return (
    <div className="cj-person">
      <Avatar name={name} initials={initials} hue={hue} decorative />
      <div className="cj-person__text">
        <p className="cj-person__name">{name}</p>
        <p className="cj-person__meta">{meta}</p>
      </div>
      <Button variant="ghost" onClick={onToggle} className={`cj-person__follow${following ? ' is-following' : ''}`}>
        {following ? 'Seguindo' : 'Seguir'}
        <span className="cj-visually-hidden"> {name}</span>
      </Button>
    </div>
  );
}
