import {
  forwardRef, useEffect, useId, useRef, type ButtonHTMLAttributes, type KeyboardEvent, type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useDragControls, useIsPresent, useReducedMotion, type PanInfo } from 'motion/react';
import { IconCheck, IconX } from '../../../icons';
import { duration as D, easing as E } from '../../../motion/motion';
import { IconButton } from '../IconButton/IconButton';
import './Drawer.css';

export interface DrawerProps {
  open: boolean;
  /** Chamado ao tocar no véu, no botão de fechar, ao apertar Esc ou ao arrastar o topo para baixo. */
  onClose: () => void;
  /** Título no topo. Também é o nome do diálogo para o leitor de tela. */
  title: string;
  children: ReactNode;
  /** Nome do botão de fechar. */
  closeLabel?: string;
  /**
   * Onde o drawer é montado. Sem ele, vai para o `document.body` e cobre a janela.
   * Passe um elemento posicionado para cobrir só ele (ex.: a tela de um protótipo).
   * `null` quer dizer que o elemento ainda não existe: o drawer espera por ele.
   */
  container?: Element | null;
}

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
/** Arrastar o topo para baixo além desta distância (px) ou desta velocidade (px/s) fecha o drawer. */
const CLOSE_DISTANCE = 96;
const CLOSE_SPEED = 600;

/**
 * Painel que sobe da borda de baixo sobre um véu escuro, para escolhas e ações que não cabem na tela.
 * É um diálogo modal: o foco entra nele, fica preso nele e volta para onde estava ao fechar.
 */
export function Drawer({ open, container, ...props }: DrawerProps) {
  if (typeof document === 'undefined' || container === null) return null;
  return createPortal(
    <AnimatePresence>{open && <Sheet key="drawer" contained={!!container} {...props} />}</AnimatePresence>,
    container ?? document.body,
  );
}

function Sheet({ onClose, title, children, closeLabel = 'Fechar', contained }: Omit<DrawerProps, 'open' | 'container'> & { contained: boolean }) {
  const reduced = useReducedMotion();
  const titleId = useId();
  const sheetRef = useRef<HTMLDivElement>(null);
  const drag = useDragControls();
  // Falso enquanto o drawer desce para sair: ele já não responde a toque nem teclado.
  const isPresent = useIsPresent();
  const releaseRef = useRef<(() => void) | null>(null);

  // Ao abrir: foco no item marcado com data-autofocus, senão no primeiro do conteúdo, senão no Fechar.
  // Sobre a janela inteira, a página de trás para de rolar enquanto o drawer está aberto.
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const sheet = sheetRef.current;
    const target =
      sheet?.querySelector<HTMLElement>('[data-autofocus]')
      ?? sheet?.querySelector('.cj-drawer__body')?.querySelector<HTMLElement>(FOCUSABLE)
      ?? sheet?.querySelector<HTMLElement>(FOCUSABLE);
    target?.focus({ preventScroll: true });

    const overflow = document.body.style.overflow;
    if (!contained) document.body.style.overflow = 'hidden';
    let released = false;
    const release = () => {
      if (released) return;
      released = true;
      if (!contained) document.body.style.overflow = overflow;
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    };
    releaseRef.current = release;
    return release;
  }, [contained]);

  // Ao fechar, o foco volta para quem abriu na hora, sem esperar o drawer terminar de descer.
  useEffect(() => {
    if (!isPresent) releaseRef.current?.();
  }, [isPresent]);

  const onKeyDown = (e: KeyboardEvent) => {
    if (!isPresent) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      onClose();
      return;
    }
    if (e.key !== 'Tab' || !sheetRef.current) return;
    const els = [...sheetRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)];
    if (els.length === 0) return;
    const first = els[0];
    const last = els[els.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  };

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.y > CLOSE_DISTANCE || info.velocity.y > CLOSE_SPEED) onClose();
  };

  return (
    <div className={`cj-drawer${contained ? ' cj-drawer--contained' : ''}${isPresent ? '' : ' cj-drawer--leaving'}`} onKeyDown={onKeyDown}>
      <motion.div
        className="cj-drawer__scrim"
        aria-hidden="true"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { duration: D.scrim, ease: E.out } }}
        exit={{ opacity: 0, transition: { duration: D.scrim, ease: E.in } }}
      />
      <motion.div
        ref={sheetRef}
        className="cj-drawer__sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        initial={reduced ? { opacity: 0 } : { y: '100%' }}
        animate={reduced
          ? { opacity: 1, transition: { duration: D.base } }
          : { y: 0, transition: { duration: D.collapse, ease: E.out } }}
        exit={reduced
          ? { opacity: 0, transition: { duration: D.quick } }
          : { y: '100%', transition: { duration: D.scrim, ease: E.in } }}
        drag={reduced ? false : 'y'}
        dragListener={false}
        dragControls={drag}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 1 }}
        dragMomentum={false}
        onDragEnd={onDragEnd}
      >
        {/* O topo é a alça: arrastar para baixo fecha. */}
        <div className="cj-drawer__header" onPointerDown={(e) => drag.start(e)}>
          <h2 id={titleId} className="cj-drawer__title">{title}</h2>
          <IconButton variant="glass" label={closeLabel} icon={<IconX size={22} stroke={2} />} onClick={onClose} />
        </div>
        <div className="cj-drawer__body">{children}</div>
      </motion.div>
    </div>
  );
}

export interface DrawerItemProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'title'> {
  title: string;
  /** Texto de apoio embaixo do título (ex.: "15 membros"). */
  description?: ReactNode;
  /** Novidade depois da descrição, com um ponto na cor da marca (ex.: "1 atividade"). */
  news?: string;
  /** Imagem ou iniciais no quadrado à esquerda (ex.: a foto do clube). */
  media?: ReactNode;
  /** Ícone no quadrado à esquerda, sobre fundo elevado. Use `media` ou `icon`. */
  icon?: ReactNode;
  /** Opção atual: mostra o ✓ e o leitor de tela anuncia como atual. */
  current?: boolean;
}

/** Linha de opção ou ação dentro do Drawer: quadrado com imagem ou ícone, título, descrição e ✓ na opção atual. */
export const DrawerItem = forwardRef<HTMLButtonElement, DrawerItemProps>(function DrawerItem(
  { title, description, news, media, icon, current, className = '', type = 'button', ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={`cj-drawer-item ${className}`}
      aria-current={current ? 'true' : undefined}
      {...rest}
    >
      {(media || icon) && (
        <span className={`cj-drawer-item__tile${icon && !media ? ' cj-drawer-item__tile--icon' : ''}`} aria-hidden="true">
          {media ?? icon}
        </span>
      )}
      <span className="cj-drawer-item__texts">
        <span className="cj-drawer-item__title">{title}</span>
        {(description || news) && (
          <span className="cj-drawer-item__desc">
            {description && <span>{description}</span>}
            {news && (
              <span className="cj-drawer-item__news">
                <span className="cj-visually-hidden">, </span>
                <span className="cj-drawer-item__dot" aria-hidden="true" />
                {news}
              </span>
            )}
          </span>
        )}
      </span>
      {current && <span className="cj-drawer-item__check" aria-hidden="true"><IconCheck size={22} stroke={2} /></span>}
    </button>
  );
});

/** Linha que separa grupos dentro do Drawer (ex.: os clubes das ações de criar e entrar). */
export function DrawerDivider() {
  return <div role="separator" className="cj-drawer__divider" />;
}
