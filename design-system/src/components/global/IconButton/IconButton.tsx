import { forwardRef, useImperativeHandle, useRef, type ReactNode } from 'react';
import { motion, type HTMLMotionProps } from 'motion/react';
import { pressable } from '../../../motion/motion';
import { useSpecular } from '../../../glass/useSpecular';
import '../../../glass/glass.css';
import './IconButton.css';

export interface IconButtonProps extends Omit<HTMLMotionProps<'button'>, 'aria-label' | 'children'> {
  /** Nome do botão para leitores de tela. Obrigatório, porque o ícone não tem texto. */
  label: string;
  icon: ReactNode;
  /** `glass` flutua sobre imagens · `subtle` fica sobre o fundo da página · `plain` não tem fundo */
  variant?: 'glass' | 'subtle' | 'plain';
  /** Número de itens não lidos. É lido junto com o nome. */
  count?: number;
  /** Para botões que ligam e desligam (ex.: salvar). */
  pressed?: boolean;
}

/** Botão redondo de 44px só com ícone. */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { label, icon, variant = 'glass', count, pressed, className = '', type = 'button', ...rest },
  ref,
) {
  const inner = useRef<HTMLButtonElement>(null);
  useImperativeHandle(ref, () => inner.current as HTMLButtonElement);
  useSpecular(inner, variant === 'glass');
  const name = count ? `${label}, ${count} ${count === 1 ? 'não lida' : 'não lidas'}` : label;
  return (
    <motion.button
      ref={inner}
      type={type}
      {...pressable}
      aria-label={name}
      aria-pressed={pressed}
      className={`cj-icon-button cj-icon-button--${variant}${variant === 'glass' ? ' cj-glass' : ''} ${className}`}
      {...rest}
    >
      <span aria-hidden="true" className="cj-icon-button__icon">{icon}</span>
      {count ? <span aria-hidden="true" className="cj-icon-button__count">{count > 9 ? '9+' : count}</span> : null}
    </motion.button>
  );
});
