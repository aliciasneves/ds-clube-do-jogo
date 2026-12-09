import { useRef, type KeyboardEvent, type ReactNode } from 'react';
import './ChoiceGroup.css';

export interface Choice {
  value: string;
  label: string;
  icon?: ReactNode;
  /** Contagem visível (ex.: 9 jogando). */
  count?: number;
  /** Texto da contagem para o leitor de tela (ex.: “9 jogando”). */
  countLabel?: string;
}

export interface ChoiceGroupProps {
  /** Pergunta do grupo — vira o nome do `radiogroup`. */
  label: string;
  /** Mostra a pergunta na tela. */
  showLabel?: boolean;
  options: Choice[];
  value: string | null;
  onChange: (value: string) => void;
  /** `icon` = só ícone + contagem (status do jogo) · `text` = pílulas com texto (RSVP) */
  appearance?: 'text' | 'icon';
}

/**
 * Escolha única em pílulas, no padrão WAI-ARIA Radio Group: Setas movem e selecionam,
 * só a opção marcada (ou a primeira) entra na ordem de Tab.
 */
export function ChoiceGroup({ label, showLabel, options, value, onChange, appearance = 'text' }: ChoiceGroupProps) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const focusIndex = Math.max(0, options.findIndex((o) => o.value === value));

  const onKey = (e: KeyboardEvent, i: number) => {
    const n = options.length;
    const next =
      e.key === 'ArrowRight' || e.key === 'ArrowDown' ? (i + 1) % n
      : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? (i - 1 + n) % n
      : null;
    if (next === null) {
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); onChange(options[i].value); }
      return;
    }
    e.preventDefault();
    onChange(options[next].value);
    refs.current[next]?.focus();
  };

  return (
    <div className={`cj-choice cj-choice--${appearance}`}>
      {showLabel && <p className="cj-choice__legend" aria-hidden="true">{label}</p>}
      <div role="radiogroup" aria-label={label} className="cj-choice__group">
        {options.map((o, i) => {
          const checked = o.value === value;
          const name = [o.label, o.countLabel].filter(Boolean).join(', ');
          return (
            <button
              key={o.value}
              ref={(el) => { refs.current[i] = el; }}
              type="button"
              role="radio"
              aria-checked={checked}
              aria-label={appearance === 'icon' ? name : undefined}
              tabIndex={i === focusIndex ? 0 : -1}
              onClick={() => onChange(o.value)}
              onKeyDown={(e) => onKey(e, i)}
              className="cj-choice__option"
            >
              {o.icon && <span aria-hidden="true" className="cj-choice__icon">{o.icon}</span>}
              {appearance === 'text' && <span>{o.label}</span>}
              {o.count !== undefined && <span aria-hidden={appearance === 'icon'} className="cj-choice__count">{o.count}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
