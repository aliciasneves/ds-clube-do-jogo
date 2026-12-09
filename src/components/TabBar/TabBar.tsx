import { useCallback, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { motion, useAnimate, useReducedMotion } from 'motion/react';
import { IconPlus } from '@tabler/icons-react';
import { choreography as C, duration as D, easing as E, spring as S, springTo, scale, blur } from '../../motion/motion';
import { useSpecular } from '../../glass/useSpecular';
import '../../glass/glass.css';
import './TabBar.css';

export interface TabBarItem {
  key: string;
  label: string;
  icon: ReactNode;
  /** Ícone preenchido mostrado quando a tela está ativa. */
  activeIcon?: ReactNode;
  href: string;
}

export interface CreateAction {
  key: string;
  title: string;
  description: string;
  icon: ReactNode;
  onSelect: () => void;
}

export interface TabBarProps {
  items: TabBarItem[];
  current: string;
  onNavigate?: (key: string) => void;
  /** Ações do botão Criar. Abrem num painel de vidro que nasce da barra. */
  createActions: CreateAction[];
  /** Recolhe a barra (ex.: ao rolar para baixo). Ela volta quando recebe foco. */
  collapsed?: boolean;
}

const BAR = 60;
const GAP = 12;
const INSET = 4;
const IND = 1.27;
const ROW = 64;

/**
 * Barra de navegação principal + botão Criar.
 * As telas são links (`aria-current="page"`). O botão Criar transforma a barra num painel de ações.
 */
export function TabBar({ items, current, onNavigate, createActions, collapsed = false }: TabBarProps) {
  const reduced = useReducedMotion();
  const [scope, animate] = useAnimate();
  const slotRef = useRef<HTMLDivElement>(null);
  const surfaceRef = useRef<HTMLDivElement>(null);
  const actionRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const fabRef = useRef<HTMLButtonElement>(null);
  const [pillW, setPillW] = useState(0);
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [focusExpand, setFocusExpand] = useState(false);
  const openAnimated = useRef(false);
  const isCollapsed = collapsed && !open && !focusExpand;
  const panelH = 2 * 8 + ROW * createActions.length;
  useSpecular(surfaceRef);

  useLayoutEffect(() => {
    const el = slotRef.current;
    if (!el) return;
    setPillW(el.getBoundingClientRect().width);
    const ro = new ResizeObserver(([e]) => setPillW(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const tabW = pillW ? (pillW - 2 * INSET) / (items.length - 1 + IND) : 0;
  const indW = tabW * IND;
  const padX = INSET + (indW - tabW) / 2;
  const index = Math.max(0, items.findIndex((i) => i.key === current));

  const press = useCallback(() => {
    if (reduced) return;
    animate('.cj-tabbar__fab', { scale: scale.press }, { duration: D.quick, ease: E.out }).then(() =>
      animate('.cj-tabbar__fab', { scale: 1 }, { ...springTo(S.button, 1), delay: C.pressHold }),
    );
    animate('.cj-tabbar__fab-flash', { opacity: 1 }, { duration: D.quick, ease: E.out }).then(() =>
      animate('.cj-tabbar__fab-flash', { opacity: 0 }, { duration: D.base, ease: E.out, delay: C.pressHold }),
    );
  }, [animate, reduced]);

  // Abrir: a pílula encolhe um instante e estica com mola até virar o painel.
  useEffect(() => {
    if (!open || !mounted || !pillW || openAnimated.current) return;
    openAnimated.current = true;
    animate('.cj-tabbar__scrim', { opacity: 1 }, { duration: D.scrim, ease: E.out });
    animate('.cj-tabbar__fab-icon', { rotate: 45 }, reduced ? { duration: D.base } : { delay: C.iconRotateDelay, duration: C.iconRotateDuration, ease: E.inOut });
    if (reduced) {
      animate('.cj-tabbar__tabs', { opacity: 0 }, { duration: D.quick });
      animate('.cj-tabbar__surface', { height: panelH }, { duration: D.base, ease: E.out });
      animate('.cj-tabbar__panel', { opacity: 1 }, { duration: D.base });
    } else {
      press();
      const t = { delay: C.morphDelayOpen, duration: D.instant, ease: E.in };
      animate('.cj-tabbar__tabs', { opacity: 0, filter: `blur(${blur.morph}px)` }, t);
      animate('.cj-tabbar__surface', { width: pillW * C.openBlob.widthRatio }, t).then(() =>
        animate('.cj-tabbar__surface', { width: pillW }, springTo(S.expandWidth, pillW)),
      );
      animate('.cj-tabbar__surface', { height: panelH * C.openBlob.heightRatio }, t).then(() =>
        animate('.cj-tabbar__surface', { height: panelH }, springTo(S.expandHeight, panelH)),
      );
      animate('.cj-tabbar__panel', { opacity: [0, 1], filter: [`blur(${blur.morph}px)`, 'blur(0px)'] }, {
        delay: C.morphDelayOpen + D.instant + C.contentInDelay, duration: D.quick, ease: E.out,
      });
    }
  }, [open, mounted, pillW]); // eslint-disable-line react-hooks/exhaustive-deps

  // O foco vai para a primeira ação assim que o painel existe, sem esperar a animação.
  useEffect(() => {
    if (open && mounted) actionRefs.current[0]?.focus();
  }, [open, mounted]);

  const close = useCallback(async () => {
    animate('.cj-tabbar__scrim', { opacity: 0 }, { duration: D.scrim, ease: E.out });
    animate('.cj-tabbar__fab-icon', { rotate: 0 }, reduced ? { duration: D.base } : { delay: C.iconRotateDelay, duration: C.iconRotateDuration, ease: E.inOut });
    if (reduced) {
      animate('.cj-tabbar__panel', { opacity: 0 }, { duration: D.quick });
      animate('.cj-tabbar__tabs', { opacity: 1 }, { duration: D.base });
      await animate('.cj-tabbar__surface', { height: BAR }, { duration: D.base, ease: E.out });
    } else {
      press();
      animate('.cj-tabbar__panel', { opacity: 0, filter: `blur(${blur.morph}px)` }, { delay: C.morphDelayClose, duration: D.instant + 0.016, ease: E.in });
      const t = { delay: C.morphDelayClose, duration: D.quick, ease: E.in };
      animate('.cj-tabbar__surface', { width: pillW * C.closeBlob.widthRatio }, t).then(() =>
        animate('.cj-tabbar__surface', { width: pillW }, springTo(S.settleWidth, pillW)),
      );
      animate('.cj-tabbar__tabs', { opacity: 1, filter: 'blur(0px)' }, { delay: C.morphDelayClose + D.quick, duration: D.quick, ease: E.out });
      await animate('.cj-tabbar__surface', { height: BAR * C.closeBlob.heightRatio }, t);
      await animate('.cj-tabbar__surface', { height: BAR }, springTo(S.settleHeight, BAR));
    }
    openAnimated.current = false;
    setOpen(false);
    setMounted(false);
    fabRef.current?.focus();
  }, [animate, press, pillW, reduced]);

  const toggle = () => {
    if (open) close();
    else { setOpen(true); setMounted(true); }
  };

  // Recolher ao rolar: a pílula encolhe até virar um círculo e some atrás do botão Criar.
  useEffect(() => {
    if (!pillW || open) return;
    const cfg = reduced ? { duration: 0 } : { duration: D.collapse, ease: E.inOut };
    animate('.cj-tabbar__surface', isCollapsed
      ? { width: BAR, x: pillW / 2 + GAP + BAR / 2, opacity: 0 }
      : { width: pillW, x: 0, opacity: 1 }, cfg);
  }, [isCollapsed, pillW]); // eslint-disable-line react-hooks/exhaustive-deps

  const onPanelKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key !== 'Tab') return;
    // Mantém o foco entre as ações e o botão Fechar enquanto o painel está aberto.
    const els = [...actionRefs.current.filter(Boolean), fabRef.current] as HTMLElement[];
    const i = els.indexOf(document.activeElement as HTMLElement);
    const next = e.shiftKey ? (i <= 0 ? els.length - 1 : i - 1) : (i === els.length - 1 ? 0 : i + 1);
    e.preventDefault();
    els[next]?.focus();
  };

  return (
    <div ref={scope} className="cj-tabbar" onKeyDown={open ? onPanelKey : undefined}>
      <div className="cj-tabbar__scrim" aria-hidden="true" style={{ pointerEvents: open ? 'auto' : 'none' }} onClick={() => open && close()} />
      <div
        ref={slotRef}
        className="cj-tabbar__slot"
        onFocus={() => setFocusExpand(true)}
        onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setFocusExpand(false); }}
      >
        <div
          ref={surfaceRef}
          className={`cj-tabbar__surface cj-glass${mounted ? ' cj-glass--strong' : ''}`}
          style={{ width: pillW || '100%', height: BAR }}
        >
          <nav aria-label="Principal" className="cj-tabbar__tabs" style={{ width: pillW, paddingInline: padX }} inert={open || undefined}>
            {pillW > 0 && (
              <motion.span
                className="cj-tabbar__indicator"
                aria-hidden="true"
                initial={false}
                animate={{ x: index * tabW + INSET }}
                transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: S.indicator.stiffness, damping: S.indicator.damping }}
                style={{ width: indW }}
              />
            )}
            <ul>
              {items.map((it) => {
                const active = it.key === current;
                return (
                  <li key={it.key}>
                    <a
                      href={it.href}
                      aria-current={active ? 'page' : undefined}
                      className="cj-tabbar__item"
                      onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate(it.key); } }}
                    >
                      <span aria-hidden="true">{active && it.activeIcon ? it.activeIcon : it.icon}</span>
                      <span className="cj-visually-hidden">{it.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
          {mounted && (
            <div
              className="cj-tabbar__panel"
              role="dialog"
              aria-modal="true"
              aria-label="Criar"
              id="cj-create-panel"
              style={{ width: pillW, height: panelH, opacity: 0 }}
            >
              {createActions.map((a, i) => (
                <button
                  key={a.key}
                  ref={(el) => { actionRefs.current[i] = el; }}
                  type="button"
                  className="cj-tabbar__action"
                  onClick={() => { a.onSelect(); close(); }}
                >
                  <span className="cj-tabbar__tile" aria-hidden="true">{a.icon}</span>
                  <span className="cj-tabbar__texts">
                    <span className="cj-tabbar__action-title">{a.title}</span>
                    <span className="cj-tabbar__action-desc">{a.description}</span>
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
      <button
        ref={fabRef}
        type="button"
        className="cj-tabbar__fab"
        aria-label={open ? 'Fechar' : 'Criar'}
        aria-expanded={open}
        aria-controls={open ? 'cj-create-panel' : undefined}
        onClick={toggle}
      >
        <span className="cj-tabbar__fab-flash" aria-hidden="true" />
        <span className="cj-tabbar__fab-icon" aria-hidden="true"><IconPlus size={24} stroke={2} /></span>
      </button>
    </div>
  );
}
