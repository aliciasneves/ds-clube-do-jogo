import { useEffect, type RefObject } from 'react';

/**
 * Brilho especular que acompanha o ponteiro, como o Liquid Glass reage ao movimento.
 * Escreve --cj-mx / --cj-my no elemento. Desligado com prefers-reduced-motion.
 */
export function useSpecular(ref: RefObject<HTMLElement | null>, enabled = true) {
  useEffect(() => {
    const el = ref.current;
    if (!enabled || !el || typeof window === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--cj-mx', `${e.clientX - r.left}px`);
        el.style.setProperty('--cj-my', `${e.clientY - r.top}px`);
        el.style.setProperty('--cj-spec', '1');
      });
    };
    const leave = () => el.style.setProperty('--cj-spec', '0');
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
    };
  }, [ref, enabled]);
}
