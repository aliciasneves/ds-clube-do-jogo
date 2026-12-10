import type { ReactNode } from 'react';
import { ChoiceButton, useChoiceGroupKeys } from '../ChoiceButton/ChoiceButton';
import './ChoiceGroup.css';

export interface Choice {
  value: string;
  label: string;
  icon?: ReactNode;
  /** Versão preenchida do ícone, mostrada quando a opção está marcada. */
  selectedIcon?: ReactNode;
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
  /** `card` para pílulas sobre cartões com imagem de fundo: fundo escuro translúcido e contorno claro. */
  surface?: 'default' | 'card';
}

/**
 * Escolha única em pílulas, no padrão WAI-ARIA Radio Group: Setas movem e selecionam,
 * só a opção marcada (ou a primeira) entra na ordem de Tab. Cada opção é um ChoiceButton.
 */
export function ChoiceGroup({ label, showLabel, options, value, onChange, appearance = 'text', surface = 'default' }: ChoiceGroupProps) {
  const keys = useChoiceGroupKeys(options.map((o) => o.value), value, onChange);
  return (
    <div className={`cj-choice cj-choice--${appearance} cj-choice--on-${surface}`}>
      {showLabel && <p className="cj-choice__legend" aria-hidden="true">{label}</p>}
      <div role="radiogroup" aria-label={label} className="cj-choice__group">
        {options.map((o, i) => (
          <ChoiceButton
            key={o.value}
            {...keys(i)}
            label={o.label}
            selected={o.value === value}
            icon={o.icon}
            selectedIcon={o.selectedIcon}
            hideLabel={appearance === 'icon'}
            count={o.count}
            countLabel={appearance === 'icon' ? o.countLabel : undefined}
            surface={surface === 'card' ? 'card' : 'subtle'}
            compact={surface === 'card' && appearance === 'text'}
            onClick={() => onChange(o.value)}
          />
        ))}
      </div>
    </div>
  );
}
