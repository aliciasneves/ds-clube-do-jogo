import { IconStar, IconStarFilled, IconStarHalfFilled } from '@clube-do-jogo/design-system/icons';

const decimal = (n: number) => String(n).replace('.', ',');

/** Nota de 0 a 5, em meios. As estrelas são decorativas: a nota vem por extenso para leitores de tela. */
export function Stars({ value, size = 16 }: { value: number; size?: number }) {
  return (
    <span className="proto-stars">
      <span className="proto-stars__icons" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((i) => {
          const Icon = value >= i ? IconStarFilled : value >= i - 0.5 ? IconStarHalfFilled : IconStar;
          return <span key={i} className={value >= i - 0.5 ? 'is-on' : 'is-off'}><Icon size={size} /></span>;
        })}
      </span>
      <span className="cj-visually-hidden">Nota {decimal(value)} de 5</span>
    </span>
  );
}

export { decimal };
