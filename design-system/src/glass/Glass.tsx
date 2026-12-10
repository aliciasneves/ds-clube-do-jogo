import { forwardRef, useImperativeHandle, useRef, type HTMLAttributes } from 'react';
import { useSpecular } from './useSpecular';
import './glass.css';
import './lens';

export interface GlassProps extends HTMLAttributes<HTMLDivElement> {
  /** `regular` para controles · `strong` para menus, painéis e barras */
  variant?: 'regular' | 'strong';
  /** Brilho que segue o ponteiro. */
  specular?: boolean;
}

/** Superfície de vidro: desfoque + saturação do que está atrás, borda especular e reflexo. */
export const Glass = forwardRef<HTMLDivElement, GlassProps>(function Glass(
  { variant = 'regular', specular = true, className = '', children, ...rest },
  ref,
) {
  const inner = useRef<HTMLDivElement>(null);
  useImperativeHandle(ref, () => inner.current as HTMLDivElement);
  useSpecular(inner, specular);
  return (
    <div ref={inner} className={`cj-glass cj-glass--${variant} ${className}`} {...rest}>
      {children}
    </div>
  );
});
