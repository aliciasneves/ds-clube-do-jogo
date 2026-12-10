import { forwardRef, useRef, useImperativeHandle, type ReactNode, type MouseEvent } from 'react';
import { motion, type HTMLMotionProps } from 'motion/react';
import { pressable } from '../../../motion/motion';
import { useSpecular } from '../../../glass/useSpecular';
import '../../../glass/glass.css';
import './Button.css';

export type ButtonVariant = 'primary' | 'secondary' | 'glass' | 'ghost';
export type ButtonSize = 'md' | 'sm';

export interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  /** `primary` para a ação principal · `secondary` para a alternativa ao lado dela · `glass` sobre imagens · `ghost` para ações discretas */
  variant?: ButtonVariant;
  /** `md` tem 44px de altura · `sm` tem 32px, para cabeçalhos de painel */
  size?: ButtonSize;
  /** Ícone antes do texto. */
  icon?: ReactNode;
  /** Ocupa toda a largura disponível. */
  fullWidth?: boolean;
  children: ReactNode;
}

/** Botão de ação. Encolhe ao toque e volta com mola. */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'md', icon, fullWidth, className = '', children, disabled, onClick, type = 'button', ...rest },
  ref,
) {
  const inner = useRef<HTMLButtonElement>(null);
  useImperativeHandle(ref, () => inner.current as HTMLButtonElement);
  useSpecular(inner, variant === 'glass' && !disabled);
  return (
    <motion.button
      ref={inner}
      type={type}
      {...(disabled ? {} : pressable)}
      className={[
        'cj-button',
        `cj-button--${variant}`,
        `cj-button--${size}`,
        variant === 'glass' ? 'cj-glass' : '',
        fullWidth ? 'cj-button--full' : '',
        className,
      ].join(' ')}
      aria-disabled={disabled || undefined}
      onClick={(e: MouseEvent<HTMLButtonElement>) => {
        if (disabled) { e.preventDefault(); return; }
        onClick?.(e);
      }}
      {...rest}
    >
      {icon && <span className="cj-button__icon" aria-hidden="true">{icon}</span>}
      <span>{children}</span>
    </motion.button>
  );
});
