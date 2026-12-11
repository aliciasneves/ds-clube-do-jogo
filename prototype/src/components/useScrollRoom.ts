import { useLayoutEffect, useRef } from 'react';

/**
 * Espaço no fim de uma tela que rola sob a barra de abas.
 *
 * Página que rola: no fim a barra já recolheu e só o Criar fica na tela, ao lado do conteúdo,
 * então a rolagem termina perto da borda (`.proto-scroll`).
 * Página que não chega a rolar: a barra fica aberta, então o fim do conteúdo precisa ficar
 * acima dela (`.proto-scroll--short`). Sem isso, o último item ficaria embaixo da barra sem
 * como rolar até ele.
 */
export function useScrollRoom<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const update = () => {
      if (el.hidden) return;
      const top = el.scrollTop;
      el.classList.remove('proto-scroll--short');
      el.classList.toggle('proto-scroll--short', el.scrollHeight <= el.clientHeight);
      el.scrollTop = top;
    };

    // Mede de novo quando a tela muda de tamanho ou o conteúdo cresce e encolhe (abas, filtros, busca).
    const resize = new ResizeObserver(update);
    const watch = () => {
      resize.disconnect();
      resize.observe(el, { box: 'border-box' });
      for (const child of Array.from(el.children)) resize.observe(child);
    };
    const children = new MutationObserver(watch);
    children.observe(el, { childList: true });
    watch();

    return () => {
      resize.disconnect();
      children.disconnect();
    };
  }, []);

  return ref;
}
