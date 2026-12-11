import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { duration, easing } from '@clube-do-jogo/design-system';

/** Aviso curto para ações que o protótipo ainda não faz. */
export function useToast() {
  const [message, setMessage] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const show = useCallback((text: string) => {
    window.clearTimeout(timer.current);
    setMessage(text);
    timer.current = window.setTimeout(() => setMessage(null), 2600);
  }, []);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  return { message, show };
}

export type ShowToast = (text: string) => void;

export function Toast({ message }: { message: string | null }) {
  const reduced = useReducedMotion();
  return (
    <div className="proto-toast-slot" role="status" aria-live="polite">
      <AnimatePresence>
        {message && (
          <motion.p
            key={message}
            className="proto-toast cj-glass cj-glass--strong"
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0, transition: { duration: duration.base, ease: easing.out } }}
            exit={{ opacity: 0, transition: { duration: duration.quick, ease: easing.in } }}
          >
            {message}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
