import type { CSSProperties, ReactNode } from 'react';
import { accentColor, pillShade } from '../../../color/genreColor';
import './Tag.css';

export interface TagProps {
  children: ReactNode;
  /** `genre` = gênero, na cor do jogo · `release` = selo “Lançamento” em destaque · `count` = contador */
  variant?: 'genre' | 'release' | 'count';
  icon?: ReactNode;
  /**
   * Só em `genre`: matiz da capa do jogo. Sem ele, a tag herda a cor do grupo (GenrePills)
   * ou usa o roxo da marca.
   */
  hue?: number | null;
  /** Texto completo, mostrado ao passar o mouse. Útil no resumo “+N”. */
  title?: string;
  className?: string;
}

/** Rótulo informativo não interativo (gêneros, lançamento, contagem). */
export function Tag({ children, variant = 'genre', icon, hue, title, className = '' }: TagProps) {
  const style = variant === 'genre' && hue != null
    ? ({ '--cj-tag-accent': accentColor(hue), '--cj-tag-shade': pillShade(hue) } as CSSProperties)
    : undefined;
  return (
    <span className={`cj-tag cj-tag--${variant} ${className}`} style={style} title={title}>
      {icon && <span aria-hidden="true" className="cj-tag__icon">{icon}</span>}
      {children}
    </span>
  );
}
