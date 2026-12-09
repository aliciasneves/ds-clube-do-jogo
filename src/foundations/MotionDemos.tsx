import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { spring, springOf, pressable, duration, easing } from '../motion/motion';
import { Glass } from '../glass/Glass';
import { Stage } from '../docs/DocBlocks';
import { ValueTable, byPrefix } from './TokenTable';

/** Toque: encolhe a 0.98 em 100ms e volta com a mola do botão. */
export function PressDemo() {
  return (
    <Stage height={180}>
      <motion.button {...pressable} type="button" className="cj-glass cj-reset-button" style={{ padding: '14px 24px', borderRadius: 999, color: '#fff', font: '600 15px Inter' }}>
        Toque e segure
      </motion.button>
    </Stage>
  );
}

/** Indicador: desliza com mola (rigidez 400, amortecimento 30). */
export function IndicatorDemo() {
  const [i, setI] = useState(0);
  const reduced = useReducedMotion();
  const labels = ['Posts', 'Jogos', 'Listas', 'Pessoas'];
  return (
    <Stage height={160}>
      <Glass variant="strong" style={{ position: 'relative', display: 'flex', padding: 4, borderRadius: 999, width: 340 }}>
        <motion.span
          aria-hidden="true"
          style={{ position: 'absolute', top: 4, bottom: 4, left: 4, width: 'calc((100% - 8px) / 4)', borderRadius: 999, background: 'var(--cj-theme-color-background-default-selected)' }}
          animate={{ x: `${i * 100}%` }}
          transition={reduced ? { duration: 0 } : springOf(spring.indicator)}
        />
        {labels.map((l, n) => (
          <button key={l} type="button" aria-pressed={i === n} onClick={() => setI(n)} className="cj-reset-button" style={{ position: 'relative', flex: 1, height: 44, color: i === n ? '#fff' : 'var(--cj-theme-color-content-default-subtle)', font: '600 14px Inter' }}>
            {l}
          </button>
        ))}
      </Glass>
    </Stage>
  );
}

/** Entrada de menus: 0.97 → 1, sobe 4px, 200ms com easing out. */
export function AppearDemo() {
  const [open, setOpen] = useState(true);
  const reduced = useReducedMotion();
  return (
    <Stage height={220} align="start">
      <div style={{ display: 'grid', gap: 12, justifyItems: 'center' }}>
        <button type="button" className="cj-glass cj-reset-button" aria-expanded={open} onClick={() => setOpen(!open)} style={{ padding: '10px 18px', borderRadius: 999, color: '#fff', font: '600 14px Inter' }}>
          {open ? 'Esconder menu' : 'Mostrar menu'}
        </button>
        {open && (
          <motion.div
            key="m"
            className="cj-glass cj-glass--strong"
            style={{ width: 200, height: 110, borderRadius: 18, transformOrigin: '50% 0%' }}
            initial={{ opacity: 0, y: reduced ? 0 : -4, scale: reduced ? 1 : 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: duration.base, ease: easing.out }}
          />
        )}
      </div>
    </Stage>
  );
}

export function MotionTokens() {
  return <ValueTable list={byPrefix('cj-theme-animation')} />;
}

export function GlassTokens() {
  return <ValueTable list={byPrefix('cj-theme-glass')} />;
}
