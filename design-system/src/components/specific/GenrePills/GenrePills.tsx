import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { Tag } from '../../global/Tag/Tag';
import { accentColor, pillShade } from '../../../color/genreColor';
import './GenrePills.css';

export interface GenrePillsProps {
  genres: string[];
  /** Matiz da capa do jogo. Sem ele, usa o roxo da marca. */
  hue?: number | null;
  /**
   * `fit`: mostra quantos couberem na linha e resume o resto em “+N”, como no jogo do mês.
   * Número: mostra no máximo esse total, sem resumo, como na votação rápida.
   */
  limit?: 'fit' | number;
  className?: string;
}

/** Lista de gêneros de um jogo: uma Tag `genre` por gênero, todas na cor do jogo, numa linha só. */
export function GenrePills({ genres, hue, limit = 'fit', className = '' }: GenrePillsProps) {
  const box = useRef<HTMLUListElement>(null);
  const measure = useRef<HTMLDivElement>(null);
  const n = genres.length;
  const [shown, setShown] = useState(typeof limit === 'number' ? Math.min(limit, n) : n);

  useLayoutEffect(() => {
    if (typeof limit === 'number') { setShown(Math.min(limit, n)); return; }
    const run = () => {
      const b = box.current, m = measure.current;
      if (!b || !m) return;
      const gap = parseFloat(getComputedStyle(b).columnGap) || 0;
      const kids = Array.from(m.children) as HTMLElement[];
      const plus = kids[n]?.offsetWidth ?? 28;
      let best = 0, sum = 0;
      for (let i = 0; i < n; i++) {
        sum += kids[i].offsetWidth + (i ? gap : 0);
        if (sum + (i < n - 1 ? gap + plus : 0) <= b.clientWidth) best = i + 1;
        else break;
      }
      setShown(best);
    };
    run();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(run) : null;
    if (ro && box.current) ro.observe(box.current);
    document.fonts?.ready.then(run);
    return () => ro?.disconnect();
  }, [genres.join('|'), limit, n]);

  if (n === 0) return null;
  // A cor vai no grupo: as tags herdam, sem recalcular uma a uma.
  const style = { '--cj-tag-accent': accentColor(hue), '--cj-tag-shade': pillShade(hue) } as CSSProperties;
  // Com limite fixo, o que passa do limite some sem resumo; com `fit`, vira “+N”.
  const rest = limit === 'fit' ? genres.slice(shown) : [];
  return (
    <div className={`cj-genre-pills ${className}`} style={style}>
      <ul ref={box} className="cj-genre-pills__list" aria-label="Gêneros">
        {genres.slice(0, shown).map((g) => <li key={g}><Tag>{g}</Tag></li>)}
        {rest.length > 0 && (
          <li>
            <Tag title={rest.join(', ')}>
              <span aria-hidden="true">+{rest.length}</span>
              <span className="cj-visually-hidden">e mais {rest.join(', ')}</span>
            </Tag>
          </li>
        )}
      </ul>
      {limit === 'fit' && (
        <div ref={measure} className="cj-genre-pills__measure" aria-hidden="true">
          {genres.map((g) => <Tag key={g}>{g}</Tag>)}
          <Tag>+{n}</Tag>
        </div>
      )}
    </div>
  );
}
