import type { ReactNode } from 'react';
import './Badge.css';

export type BadgeTone = 'neutral' | 'brand' | 'success' | 'danger' | 'attention';

export interface BadgeProps {
  tone?: BadgeTone;
  label?: string;
  /** Ícone decorativo (o texto carrega o significado). */
  icon?: ReactNode;
  iconPosition?: 'start' | 'end';
  /** Ênfase: borda e texto mais fortes. */
  strong?: boolean;
  /** Obrigatório quando não há `label` (selo só com ícone). */
  ariaLabel?: string;
}

/**
 * Selo de status (Admin, Votação aberta, Falta seu voto). A cor nunca é o único portador
 * de significado (WCAG 1.4.1): sempre há texto ou `ariaLabel`.
 */
export function Badge({ tone = 'neutral', label, icon, iconPosition = 'start', strong, ariaLabel }: BadgeProps) {
  const iconEl = icon ? <span className="cj-badge__icon" aria-hidden="true">{icon}</span> : null;
  return (
    <span
      className={`cj-badge cj-badge--${tone}${strong ? ' cj-badge--strong' : ''}${!label ? ' cj-badge--icon-only' : ''}`}
      role={!label ? 'img' : undefined}
      aria-label={!label ? ariaLabel : undefined}
    >
      {iconPosition === 'start' && iconEl}
      {label && <span className="cj-badge__label">{label}</span>}
      {iconPosition === 'end' && iconEl}
    </span>
  );
}
