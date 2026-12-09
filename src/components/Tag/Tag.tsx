import type { ReactNode } from 'react';
import './Tag.css';

export interface TagProps {
  children: ReactNode;
  /** `genre` = pílula de gênero · `release` = selo “Lançamento” em destaque · `count` = contador */
  variant?: 'genre' | 'release' | 'count';
  icon?: ReactNode;
}

/** Rótulo informativo não interativo (gêneros, lançamento, contagem). */
export function Tag({ children, variant = 'genre', icon }: TagProps) {
  return (
    <span className={`cj-tag cj-tag--${variant}`}>
      {icon && <span aria-hidden="true" className="cj-tag__icon">{icon}</span>}
      {children}
    </span>
  );
}
