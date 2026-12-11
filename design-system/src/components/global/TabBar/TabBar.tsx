import { useCallback, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { AnimatePresence, motion, useAnimate, useReducedMotion } from 'motion/react';
import { IconPlus } from '../../../icons';
import { choreography as C, duration as D, easing as E, spring as S, springTo, scale } from '../../../motion/motion';
import { useSpecular } from '../../../glass/useSpecular';
import '../../../glass/glass.css';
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
  /** Ações do botão Criar. Abrem num painel de vidro que flutua acima da barra. */
  createActions: CreateAction[];
  /** Recolhe a barra (ex.: ao rolar para baixo). Ela volta quando recebe foco pelo teclado; abrir o Criar não a traz de volta. */
  collapsed?: boolean;
  /** Véu escuro atrás da barra, como no app: o conteúdo que passa por baixo escurece e o vidro fica legível. Desligue só se a tela já tiver o seu. */
  fade?: boolean;
}

const BAR = 60;
const GAP = 12;
const INSET = 4;
const IND = 1.27;
const ROW = 64;
/** Distância que a barra desce ao recolher: a altura dela e mais um respiro. */
const DROP = BAR + 32;

/**
 * Barra de navegação principal + botão Criar.
 * As telas são links (`aria-current="page"`), com ícone e nome. O botão Criar fica acima da barra,
 * à direita, e abre um painel de ações que flutua ao lado dele.
 */
export function TabBar({ items, current, onNavigate, createActions, collapsed = false, fade = true }: TabBarProps) {
  const reduced = useReducedMotion();
  const [scope, animate] = useAnimate();
  const slotRef = useRef<HTMLDivElement>(null);
  const surfaceRef = useRef<HTMLDivElement>(null);
  const actionRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const fabRef = useRef<HTMLButtonElement>(null);
  const [pillW, setPillW] = useState(0);
  const [open, setOpen] = useState(false);
  const [focusExpand, setFocusExpand] = useState(false);
  // Abrir o Criar não traz a barra de volta: o botão fica onde está e o painel abre ao lado dele.
  const isCollapsed = collapsed && !focusExpand;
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
  const move = reduced ? { duration: 0 } : { duration: D.collapse, ease: E.inOut };

  /** Toque no botão Criar: cresce um instante e volta com mola, com um clarão. */
  const press = useCallback(() => {
    if (reduced) return;
    animate('.cj-tabbar__fab', { scale: scale.press }, { duration: D.quick, ease: E.out }).then(() =>
      animate('.cj-tabbar__fab', { scale: 1 }, { ...springTo(S.button, 1), delay: C.pressHold }),
    );
    animate('.cj-tabbar__fab-flash', { opacity: 1 }, { duration: D.quick, ease: E.out }).then(() =>
      animate('.cj-tabbar__fab-flash', { opacity: 0 }, { duration: D.base, ease: E.out, delay: C.pressHold }),
    );
  }, [animate, reduced]);

  // O foco vai para a primeira ação assim que o painel existe, sem esperar a animação.
  useEffect(() => {
    if (open) actionRefs.current[0]?.focus();
  }, [open]);

  const close = useCallback(() => {
    press();
    setOpen(false);
    fabRef.current?.focus();
  }, [press]);

  const toggle = () => {
    if (open) close();
    else { press(); setOpen(true); }
  };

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
      {/* Toque fora fecha o painel. Não escurece a tela: o conteúdo continua visível atrás do vidro. */}
      {open && <div className="cj-tabbar__dismiss" aria-hidden="true" onClick={close} />}
      {fade && <div className="cj-tabbar__fade" aria-hidden="true" />}
      <div
        ref={slotRef}
        className="cj-tabbar__slot"
        onFocus={() => setFocusExpand(true)}
        onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setFocusExpand(false); }}
      >
        <motion.div
          ref={surfaceRef}
          className="cj-tabbar__surface cj-glass"
          initial={false}
          animate={isCollapsed ? { y: DROP, opacity: 0, width: BAR } : { y: 0, opacity: 1, width: pillW || '100%' }}
          transition={move}
          style={{ height: BAR }}
        >
          <nav aria-label="Principal" className="cj-tabbar__tabs" style={{ width: pillW, paddingInline: padX }}>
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
                      <span aria-hidden="true" className="cj-tabbar__icon">{active && it.activeIcon ? it.activeIcon : it.icon}</span>
                      <span className="cj-tabbar__label">{it.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </motion.div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className={`cj-tabbar__panel cj-glass cj-glass--strong${isCollapsed ? ' cj-tabbar__panel--low' : ''}`}
            role="dialog"
            aria-modal="true"
            aria-label="Criar"
            id="cj-create-panel"
            style={{ height: panelH }}
            initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0, transition: { duration: D.base, ease: E.out } }}
            exit={reduced ? { opacity: 0, transition: { duration: D.quick } } : { opacity: 0, scale: 0.96, y: 8, transition: { duration: D.quick, ease: E.in } }}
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
          </motion.div>
        )}
      </AnimatePresence>

      {/* Acima da barra; quando ela recolhe, o botão desce e ocupa o lugar dela. */}
      <motion.div className="cj-tabbar__fab-slot" initial={false} animate={{ y: isCollapsed ? 0 : -(BAR + GAP) }} transition={move}>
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
          <motion.span
            className="cj-tabbar__fab-icon"
            aria-hidden="true"
            initial={false}
            animate={{ rotate: open ? 45 : 0 }}
            transition={reduced ? { duration: 0 } : { delay: C.iconRotateDelay, duration: C.iconRotateDuration, ease: E.inOut }}
          >
            <IconPlus size={24} stroke={2} />
          </motion.span>
        </button>
      </motion.div>
    </div>
  );
}
