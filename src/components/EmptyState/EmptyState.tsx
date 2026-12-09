import type { ReactNode } from 'react';
import './EmptyState.css';

export interface EmptyStateProps {
  title: string;
  body?: string;
  icon?: ReactNode;
  action?: ReactNode;
  /** Anuncia a mudança (ex.: busca sem resultado) via `role="status"`. */
  live?: boolean;
}

/** Estado vazio. Com `live`, leitores de tela anunciam o resultado sem mover o foco (WCAG 4.1.3). */
export function EmptyState({ title, body, icon, action, live }: EmptyStateProps) {
  return (
    <div className="cj-empty" role={live ? 'status' : undefined}>
      {icon && <span className="cj-empty__icon" aria-hidden="true">{icon}</span>}
      <p className="cj-empty__title">{title}</p>
      {body && <p className="cj-empty__body">{body}</p>}
      {action && <div className="cj-empty__action">{action}</div>}
    </div>
  );
}
