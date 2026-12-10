import {
  useCallback, useEffect, useId, useLayoutEffect, useRef, useState,
  type KeyboardEvent as ReactKeyboardEvent, type ReactNode,
} from 'react';
import { AnimatePresence, animate as animateEl, motion, useReducedMotion } from 'motion/react';
import { IconCheck } from '../../../icons';
import { IconButton } from '../IconButton/IconButton';
import { useSpecular } from '../../../glass/useSpecular';
import { duration, easing } from '../../../motion/motion';
import '../../../glass/glass.css';
import './Menu.css';

export interface MenuItem {
  key: string;
  label: string;
  icon?: ReactNode;
  /** Item marcado (menus de escolha única, como filtros). */
  checked?: boolean;
  /** Ação destrutiva (texto vermelho). */
  danger?: boolean;
  onSelect: () => void;
}

/** Ação de um toque, em ícone, na fileira do rodapé do menu. */
export interface MenuQuickAction {
  key: string;
  /** Nome acessível, fixo. Em ações de liga/desliga o estado vai em `aria-checked`, não no nome. */
  label: string;
  icon: ReactNode;
  /** Ícone preenchido mostrado quando a ação está ligada. */
  activeIcon?: ReactNode;
  /** Liga/desliga (ex.: favoritar). Com valor definido, o toque não fecha o menu. */
  pressed?: boolean;
  /** Cor do ícone ligado. Padrão: cor do texto. */
  tone?: 'default' | 'danger';
  onSelect: () => void;
}

export interface MenuSection {
  title?: string;
  items: MenuItem[];
}

export interface MenuTriggerProps {
  ref: (el: HTMLButtonElement | null) => void;
  'aria-haspopup': 'menu';
  'aria-expanded': boolean;
  'aria-controls': string;
  onClick: () => void;
  onKeyDown: (e: ReactKeyboardEvent) => void;
}

export interface MenuProps {
  /** Nome do menu para leitores de tela. */
  label: string;
  sections: MenuSection[];
  /** Renderiza o botão que abre o menu. Espalhe as props recebidas nele. */
  trigger: (props: MenuTriggerProps, open: boolean) => ReactNode;
  /** `single` = itens com marca de seleção (menuitemradio). */
  selection?: 'none' | 'single';
  align?: 'start' | 'end';
  width?: number;
  /** Fileira de ações rápidas em ícone, abaixo das seções. */
  quickActions?: MenuQuickAction[];
}

/**
 * Menu flutuante de vidro, ancorado no botão que o abre.
 * Teclado no padrão WAI-ARIA Menu Button: Enter, Espaço ou ↓ abrem; ↑/↓, Home e End navegam;
 * Enter/Espaço escolhem; Esc fecha e devolve o foco ao botão.
 */
export function Menu({ label, sections, trigger, selection = 'none', align = 'start', width = 192, quickActions = [] }: MenuProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const reduced = useReducedMotion();
  const [shift, setShift] = useState(0);
  useSpecular(menuRef, open);

  const flat = [...sections.flatMap((s) => s.items), ...quickActions];
  const quickStart = flat.length - quickActions.length;
  const initialIndex = Math.max(0, sections.flatMap((s) => s.items).findIndex((i) => i.checked));

  const close = useCallback((restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) triggerRef.current?.focus();
  }, []);

  useLayoutEffect(() => {
    if (open) itemsRef.current[initialIndex]?.focus();
  }, [open, initialIndex]);

  // Mantém o menu dentro da área visível: desloca para o lado se ele passar da borda
  // do contêiner que corta o conteúdo (ou da janela).
  useLayoutEffect(() => {
    if (!open) { setShift(0); return; }
    const el = menuRef.current;
    if (!el) return;
    let clip = el.parentElement?.parentElement ?? null;
    while (clip && clip !== document.body && getComputedStyle(clip).overflowX === 'visible') clip = clip.parentElement;
    const box = clip && clip !== document.body ? clip.getBoundingClientRect() : { left: 0, right: window.innerWidth };
    const r = el.getBoundingClientRect();
    const pad = 8;
    setShift(r.left < box.left + pad ? box.left + pad - r.left : r.right > box.right - pad ? box.right - pad - r.right : 0);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!menuRef.current?.contains(t) && !triggerRef.current?.contains(t)) close(false);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [open, close]);

  const onTriggerKey = (e: ReactKeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      setOpen(true);
    }
  };

  const onMenuKey = (e: ReactKeyboardEvent) => {
    const i = itemsRef.current.findIndex((el) => el === document.activeElement);
    const last = flat.length - 1;
    const go = (n: number) => { e.preventDefault(); itemsRef.current[n]?.focus(); };
    const inRow = i >= quickStart && quickActions.length > 0;
    if (inRow && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
      const r = i - quickStart, len = quickActions.length;
      go(quickStart + (e.key === 'ArrowRight' ? (r + 1) % len : (r - 1 + len) % len));
    }
    else if (e.key === 'ArrowDown') go(inRow ? 0 : i >= quickStart - 1 ? (quickActions.length ? quickStart : 0) : i + 1);
    else if (e.key === 'ArrowUp') go(inRow ? Math.max(0, quickStart - 1) : i <= 0 ? last : i - 1);
    else if (e.key === 'Home') go(0);
    else if (e.key === 'End') go(last);
    else if (e.key === 'Escape') { e.preventDefault(); close(); }
    else if (e.key === 'Tab') close(false);
  };

  let n = -1;
  return (
    <span className="cj-menu-anchor">
      {trigger(
        {
          ref: (el) => { triggerRef.current = el; },
          'aria-haspopup': 'menu',
          'aria-expanded': open,
          'aria-controls': id,
          onClick: () => setOpen((o) => !o),
          onKeyDown: onTriggerKey,
        },
        open,
      )}
      <AnimatePresence>
        {open && (
          <motion.div
            ref={menuRef}
            id={id}
            role="menu"
            aria-label={label}
            onKeyDown={onMenuKey}
            className={`cj-glass cj-glass--strong cj-menu cj-menu--${align}`}
            style={{ minWidth: width, transformOrigin: align === 'end' ? '100% 0%' : '0% 0%', translate: shift ? `${shift}px 0` : undefined }}
            initial={{ opacity: 0, y: reduced ? 0 : -4, scale: reduced ? 1 : 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: reduced ? duration.quick : duration.base, ease: easing.out } }}
            exit={{ opacity: 0, y: reduced ? 0 : -4, transition: { duration: duration.quick, ease: easing.in } }}
          >
            {sections.map((s, si) => (
              <div key={si} role="group" aria-label={s.title} className="cj-menu__section">
                {si > 0 && <div className="cj-menu__divider" role="separator" />}
                {s.title && <p className="cj-menu__title" aria-hidden="true">{s.title}</p>}
                {s.items.map((item) => {
                  n += 1;
                  const idx = n;
                  return (
                    <button
                      key={item.key}
                      ref={(el) => { itemsRef.current[idx] = el; }}
                      type="button"
                      role={selection === 'single' ? 'menuitemradio' : 'menuitem'}
                      aria-checked={selection === 'single' ? !!item.checked : undefined}
                      tabIndex={-1}
                      className={`cj-menu__item${item.danger ? ' cj-menu__item--danger' : ''}`}
                      onClick={() => { item.onSelect(); close(); }}
                    >
                      {item.icon && <span className="cj-menu__icon" aria-hidden="true">{item.icon}</span>}
                      <span className="cj-menu__label">{item.label}</span>
                      {selection === 'single' && item.checked && (
                        <IconCheck aria-hidden="true" size={20} stroke={2} className="cj-menu__check" />
                      )}
                    </button>
                  );
                })}
              </div>
            ))}
            {quickActions.length > 0 && (
              <div role="group" aria-label="Ações rápidas" className="cj-menu__quick">
                <div className="cj-menu__divider" role="separator" />
                <div className="cj-menu__quick-row">
                  {quickActions.map((a, qi) => {
                    const idx = quickStart + qi;
                    const toggle = a.pressed !== undefined;
                    return (
                      <IconButton
                        key={a.key}
                        ref={(el) => { itemsRef.current[idx] = el; }}
                        variant="plain"
                        role={toggle ? 'menuitemcheckbox' : 'menuitem'}
                        aria-checked={toggle ? a.pressed : undefined}
                        label={a.label}
                        title={a.label}
                        tabIndex={-1}
                        icon={a.pressed && a.activeIcon ? a.activeIcon : a.icon}
                        className={`cj-menu__quick-btn${a.pressed ? ` is-on cj-menu__quick-btn--${a.tone ?? 'default'}` : ''}`}
                        onClick={(e) => {
                          a.onSelect();
                          if (!toggle) { close(); return; }
                          if (!reduced) animateEl(e.currentTarget, { scale: [0.82, 1] }, { duration: 0.32, ease: [0.34, 1.8, 0.64, 1] });
                        }}
                      />
                    );
                  })}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </span>
  );
}
