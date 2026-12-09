import type { CSSProperties, ReactNode } from 'react';
import { IconCheck, IconX } from '@tabler/icons-react';
import './docs.css';

/** Palco com capa de jogo ao fundo: é sobre imagem que o vidro mostra o que faz. */
export function Stage({ children, image, height, align = 'center', style }: {
  children: ReactNode; image?: string; height?: number; align?: 'center' | 'end' | 'start'; style?: CSSProperties;
}) {
  return (
    <div className={`cj-stage cj-stage--${align}${image ? '' : ' cj-stage--plain'}`} style={{ minHeight: height, ...style }}>
      {image && <img className="cj-stage__bg" src={image} alt="" />}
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
