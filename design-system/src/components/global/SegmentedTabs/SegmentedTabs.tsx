import { useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { springOf, spring } from '../../../motion/motion';
import './SegmentedTabs.css';

export interface TabItem {
  key: string;
  label: string;
  /** Ícone opcional; se `iconOnly`, o `label` vira o nome acessível. */
  icon?: ReactNode;
  /** Ícone da aba selecionada (ex.: a versão preenchida), como no TabBar. Sem ele, usa `icon`. */
  activeIcon?: ReactNode;
  /** Ponto de novidade. Anunciado via `dotLabel`. */
  dot?: boolean;
  dotLabel?: string;
  panel?: ReactNode;
}

export interface SegmentedTabsProps {
  items: TabItem[];
  value: string;
  onChange: (key: string) => void;
  /** Nome do grupo de abas para leitores de tela. */
  label: string;
  /** Mostra só ícones (o texto fica disponível ao leitor de tela). */
  iconOnly?: boolean;
  /** Mostra o texto só na aba ativa; nas demais, só o ícone (ex.: seções do clube). */
  labelOnSelected?: boolean;
  /** `pill` = indicador em pílula (Explorar) · `underline` = sublinhado (tela do clube) */
  appearance?: 'pill' | 'underline';
}

/**
 * Abas no padrão WAI-ARIA Tabs: Setas ←/→ movem entre abas, Home/End vão às pontas,
 * só a aba ativa entra na ordem de Tab (roving tabindex) e cada aba controla seu painel.
 */
export function SegmentedTabs({ items, value, onChange, label, iconOnly, labelOnSelected, appearance = 'pill' }: SegmentedTabsProps) {
  const base = useId();
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [ind, setInd] = useState<{ x: number; w: number } | null>(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const el = refs.current[value];
    if (el) setInd({ x: el.offsetLeft, w: el.offsetWidth });
  }, [value, items.length]);

  const move = (e: KeyboardEvent, i: number) => {
    const last = items.length - 1;
    const next =
      e.key === 'ArrowRight' ? (i === last ? 0 : i + 1)
      : e.key === 'ArrowLeft' ? (i === 0 ? last : i - 1)
      : e.key === 'Home' ? 0
      : e.key === 'End' ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    const k = items[next].key;
    onChange(k);
    refs.current[k]?.focus();
  };

  const active = items.find((t) => t.key === value);

  return (
    <div className={`cj-tabs cj-tabs--${appearance}`}>
      <div role="tablist" aria-label={label} className="cj-tabs__list">
        {ind && (
          <motion.span
            className="cj-tabs__indicator"
            aria-hidden="true"
            initial={false}
            animate={{ x: ind.x, width: ind.w }}
            transition={reduced ? { duration: 0 } : springOf(spring.indicator)}
          />
        )}
        {items.map((t, i) => {
          const selected = t.key === value;
          return (
            <button
              key={t.key}
              ref={(el) => { refs.current[t.key] = el; }}
              role="tab"
              type="button"
              id={`${base}-tab-${t.key}`}
              aria-selected={selected}
              aria-controls={t.panel !== undefined ? `${base}-panel-${t.key}` : undefined}
              tabIndex={selected ? 0 : -1}
              onClick={() => onChange(t.key)}
              onKeyDown={(e) => move(e, i)}
              className="cj-tabs__tab"
            >
              {t.icon && <span aria-hidden="true" className="cj-tabs__icon">{selected && t.activeIcon ? t.activeIcon : t.icon}</span>}
              <span className={t.icon && (iconOnly || (labelOnSelected && !selected)) ? 'cj-visually-hidden' : undefined}>{t.label}</span>
              {t.dot && (
                <>
                  <span className="cj-tabs__dot" aria-hidden="true" />
                  {t.dotLabel && <span className="cj-visually-hidden">, {t.dotLabel}</span>}
                </>
              )}
            </button>
          );
        })}
      </div>
      {active?.panel !== undefined && (
        <div
          role="tabpanel"
          id={`${base}-panel-${active.key}`}
          aria-labelledby={`${base}-tab-${active.key}`}
          tabIndex={0}
          className="cj-tabs__panel"
        >
          {active.panel}
        </div>
      )}
    </div>
  );
}
