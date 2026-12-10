import type { CSSProperties, ReactNode } from 'react';
import { IconCheck, IconX } from '../icons';
import './docs.css';

const SCENE_TITLES = ['Hollow Knight: Silksong', 'Hades II', 'Balatro', 'Celeste', 'Outer Wilds', 'Disco Elysium'];

/**
 * Palco para exemplos.
 * `scene="colorful"`: formas coloridas atrás, para ver a refração do vidro.
 * `scene="dark"`: títulos sobre o fundo escuro, o caso mais comum no app.
 * Os dois são os mesmos palcos do Figma (Materials e páginas de componentes com vidro).
 * `sb-unstyled` impede que o estilo de texto do MDX (margens de <p>) mexa nos componentes do palco.
 */
export function Stage({ children, image, scene, height, align = 'center', style }: {
  children: ReactNode; image?: string; scene?: 'colorful' | 'dark'; height?: number; align?: 'center' | 'end' | 'start'; style?: CSSProperties;
}) {
  const plain = !image && !scene;
  return (
    <div className={`sb-unstyled cj-stage cj-stage--${align}${plain ? ' cj-stage--plain' : ''}${scene ? ` cj-stage--${scene}` : ''}`} style={{ minHeight: height, ...style }}>
      {image && <img className="cj-stage__bg" src={image} alt="" />}
      {scene === 'colorful' && (
        <div className="cj-stage__scene" aria-hidden="true">
          {[1, 2, 3, 4, 5].map((n) => <span key={n} className={`cj-stage__blob cj-stage__blob--${n}`} />)}
        </div>
      )}
      {scene === 'dark' && (
        <div className="cj-stage__scene cj-stage__titles" aria-hidden="true">
          {SCENE_TITLES.map((t) => <span key={t}>{t}</span>)}
        </div>
      )}
      <div className="cj-stage__content">{children}</div>
    </div>
  );
}

/** Par “Faça / Não faça”. */
export function DoDont({ doo, dont, doText, dontText }: { doo: ReactNode; dont: ReactNode; doText: string; dontText: string }) {
  return (
    <div className="cj-dodont">
      <figure className="cj-dodont__item cj-dodont__item--do">
        <div className="cj-dodont__demo">{doo}</div>
        <figcaption><IconCheck size={18} stroke={2.5} aria-hidden="true" /><span><strong>Faça.</strong> {doText}</span></figcaption>
      </figure>
      <figure className="cj-dodont__item cj-dodont__item--dont">
        <div className="cj-dodont__demo">{dont}</div>
        <figcaption><IconX size={18} stroke={2.5} aria-hidden="true" /><span><strong>Não faça.</strong> {dontText}</span></figcaption>
      </figure>
    </div>
  );
}

/** Anatomia: exemplo com marcadores numerados + lista das partes. */
export function Anatomy({ children, parts }: { children: ReactNode; parts: { name: string; text: string }[] }) {
  return (
    <div className="cj-anatomy">
      <div className="cj-anatomy__demo">{children}</div>
      <ol className="cj-anatomy__list">
        {parts.map((p) => <li key={p.name}><span><strong>{p.name}.</strong> {p.text}</span></li>)}
      </ol>
    </div>
  );
}

/** Marcador numerado para pôr sobre partes do exemplo de anatomia. */
export function Pin({ n, style }: { n: number; style?: CSSProperties }) {
  return <span className="cj-pin" style={style} aria-hidden="true">{n}</span>;
}

/** Lista de pontos curtos com ícone (ex.: Acessibilidade). */
export function Checklist({ items }: { items: ReactNode[] }) {
  return (
    <ul className="cj-checklist">
      {items.map((it, i) => <li key={i}><IconCheck size={16} stroke={2.5} aria-hidden="true" />{it}</li>)}
    </ul>
  );
}
