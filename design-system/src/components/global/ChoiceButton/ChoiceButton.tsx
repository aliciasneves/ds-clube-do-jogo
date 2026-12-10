import { forwardRef, useRef, type KeyboardEvent, type ReactNode } from 'react';
import { motion, type HTMLMotionProps } from 'motion/react';
import { pressable } from '../../../motion/motion';
import './ChoiceButton.css';

export type ChoiceButtonTone = 'accent' | 'brand' | 'danger' | 'neutral';
export type ChoiceButtonSurface = 'subtle' | 'raised' | 'card';

export interface ChoiceButtonProps extends Omit<HTMLMotionProps<'button'>, 'children' | 'role'> {
  /** Nome da opção. Fica visível, a não ser com `hideLabel`. */
  label: string;
  /** Opção marcada no grupo. */
  selected: boolean;
  icon?: ReactNode;
  /** Versão preenchida do ícone, mostrada quando a opção está marcada. */
  selectedIcon?: ReactNode;
  /** Mostra só o ícone; o nome continua para o leitor de tela. */
  hideLabel?: boolean;
  /** Contagem visível, como “9” em “9 jogando”. */
  count?: number;
  /** Contagem por extenso para o leitor de tela: “9 jogando”, “3 pessoas”. */
  countLabel?: string;
  /** `always` mostra a contagem sempre · `selected` só na opção marcada, para não puxar a escolha. */
  showCount?: 'always' | 'selected';
  /** Cor da opção marcada. `accent`: fundo leve e borda de marca · `brand`, `danger`, `neutral`: as cores dos selos. */
  tone?: ChoiceButtonTone;
  /** Onde a opção fica. `subtle`: na página · `raised`: dentro de cartões lisos · `card`: sobre capas e fotos. */
  surface?: ChoiceButtonSurface;
  /** `pill`: cantos redondos · `rounded`: cantos de 12px, para opções largas como os votos. */
  shape?: 'pill' | 'rounded';
  /** Espaços e ícone menores, para três opções com texto sobre um cartão estreito. */
  compact?: boolean;
  /** Indisponível: continua focável e anunciada, mas não marca. */
  disabled?: boolean;
  /**
   * Só leitura: mostra o resultado de uma escolha que já fechou, com o mesmo visual.
   * Vira um item de lista (`li`), sem toque nem foco. Use dentro de um `ul` com nome.
   */
  readOnly?: boolean;
}

/**
 * Uma opção de escolha única (radio). Sempre dentro de um grupo com `role="radiogroup"` e nome.
 * Use `useChoiceGroupKeys` no grupo para as setas e a ordem de Tab.
 */
export const ChoiceButton = forwardRef<HTMLButtonElement, ChoiceButtonProps>(function ChoiceButton(
  {
    label, selected, icon, selectedIcon, hideLabel, count, countLabel, showCount = 'always',
    tone = 'accent', surface = 'subtle', shape = 'pill', compact, disabled, readOnly, onClick, className = '', ...rest
  },
  ref,
) {
  const countShown = count !== undefined && (showCount === 'always' || selected);
  // Com contagem por extenso, o nome vira “Rótulo, contagem” e o número visível sai da leitura.
  const named = countShown && countLabel ? `${label}, ${countLabel}` : hideLabel ? label : undefined;
  const classes = [
    'cj-choice-btn',
    `cj-choice-btn--${surface}`,
    `cj-choice-btn--${shape}`,
    `cj-choice-btn--tone-${tone}`,
    compact ? 'cj-choice-btn--compact' : '',
    className,
  ];
  const iconEl = icon && <span aria-hidden="true" className="cj-choice-btn__icon">{selected && selectedIcon ? selectedIcon : icon}</span>;

  if (readOnly) {
    // Sem papel de radio: o texto escondido diz o resultado, e o visual some da leitura.
    return (
      <li className={[...classes, 'cj-choice-btn--static', selected ? 'is-selected' : ''].join(' ')}>
        {iconEl}
        {!hideLabel && <span aria-hidden="true">{label}</span>}
        {countShown && <span aria-hidden="true" className="cj-choice-btn__count">{count}</span>}
        <span className="cj-visually-hidden">{named ?? label}</span>
      </li>
    );
  }

  return (
    <motion.button
      ref={ref}
      type="button"
      role="radio"
      aria-checked={selected}
      aria-disabled={disabled || undefined}
      aria-label={named}
      {...(disabled ? {} : pressable)}
      className={classes.join(' ')}
      onClick={(e) => { if (disabled) { e.preventDefault(); return; } onClick?.(e); }}
      {...rest}
    >
      {iconEl}
      {!hideLabel && <span>{label}</span>}
      {countShown && <span aria-hidden={countLabel ? true : undefined} className="cj-choice-btn__count">{count}</span>}
    </motion.button>
  );
});

/**
 * Teclado de um grupo de escolha única (padrão WAI-ARIA Radio Group):
 * setas movem e marcam, pulando opções indisponíveis; só a marcada (ou a primeira disponível) entra no Tab.
 */
export function useChoiceGroupKeys<T extends string>(
  values: readonly T[],
  value: T | null | undefined,
  onChange: (v: T) => void,
  isDisabled: (v: T) => boolean = () => false,
) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const enabled = values.filter((v) => !isDisabled(v));
  const tabbable = value != null && enabled.includes(value) ? value : enabled[0];

  return (i: number) => ({
    ref: (el: HTMLButtonElement | null) => { refs.current[i] = el; },
    tabIndex: values[i] === tabbable ? 0 : -1,
    onKeyDown: (e: KeyboardEvent) => {
      const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
      if (!step) return;
      e.preventDefault();
      let next = i;
      do { next = (next + step + values.length) % values.length; } while (isDisabled(values[next]) && next !== i);
      refs.current[next]?.focus();
      onChange(values[next]);
    },
  });
}
