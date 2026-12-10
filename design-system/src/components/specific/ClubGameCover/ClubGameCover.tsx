import { useId, type CSSProperties } from 'react';
import {
  FRONT_PATH, FRONT_W, FRONT_H, FULL_W, FULL_H, PANEL_PATH, LOGO_PATHS, BADGE_GLYPH, PATTERN_SVG, PATTERN_FILL_SVG,
} from './art';
import { useCoverHue } from '../../../color/useCoverHue';
import { GenrePills } from '../GenrePills/GenrePills';
import { accentColor } from '../../../color/genreColor';
import './ClubGameCover.css';

export interface ClubGameCoverProps {
  title: string;
  year?: string | number;
  /** URL da capa. Sem capa, o card mostra o título (capa) ou o logo do clube (completo). */
  cover?: string;
  /**
   * `cover`: só a arte, para estante, topo do clube e listas de votos.
   * `full`: arte com painel de título, ano, gêneros e plataformas, como na votação rápida.
   */
  variant?: 'cover' | 'full';
  /** Largura em px. Padrão: 128 (capa) ou 336 (completo). A altura segue a proporção do card. */
  width?: number;
  /** Até 3 gêneros, mostrados como pílulas no card completo. */
  genres?: string[];
  /** Plataformas, numa linha no card completo. */
  platforms?: string[];
  /** Matiz (0–360) do losango e das pílulas. Sem ele, vem da cor dominante da capa. */
  hue?: number;
  /** Só na capa: esconde o card de leitores de tela quando o texto ao lado já nomeia o jogo. */
  decorative?: boolean;
  className?: string;
}


const clean = (id: string) => id.replace(/[^a-zA-Z0-9_-]/g, '');

/** Capa recortada no formato do card, com degradê por trás e traço claro na borda. */
function Art({ id, cover, width, height, stroke }: { id: string; cover?: string; width: number; height: number; stroke: number }) {
  return (
    <svg className="cj-club-cover__svg" width={width} height={height} viewBox={`0 0 ${FRONT_W} ${FRONT_H}`} aria-hidden="true">
      <defs>
        <clipPath id={`${id}c`}><path d={FRONT_PATH} /></clipPath>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="cj-club-cover__stop-top" />
          <stop offset="1" className="cj-club-cover__stop-bottom" />
        </linearGradient>
      </defs>
      <g clipPath={`url(#${id}c)`}>
        <rect width={FRONT_W} height={FRONT_H} fill={`url(#${id}g)`} />
        {cover && <image href={cover} width={FRONT_W} height={FRONT_H} preserveAspectRatio="xMidYMid slice" />}
        <path d={FRONT_PATH} className="cj-club-cover__frame" strokeWidth={stroke} fill="none" />
      </g>
    </svg>
  );
}

/** Losango facetado do card pequeno. */
function Diamond({ id }: { id: string }) {
  const rect = { x: 20.7966, width: 29.4109, height: 29.4109, rx: 3.02204, transform: 'rotate(45 20.7966 0)' };
  return (
    <svg width="42" height="42" viewBox="0 0 42 42" fill="none" aria-hidden="true">
      <defs><clipPath id={`${id}d`}><rect {...rect} /></clipPath></defs>
      <g clipPath={`url(#${id}d)`}>
        <rect width="42" height="42" className="cj-club-cover__accent" />
        <path d="M0 20.8L20.8 0L20.8 20.8Z" fill="#fff" fillOpacity="0.34" />
        <path d="M20.8 0L41.6 20.8L20.8 20.8Z" fill="#fff" fillOpacity="0.12" />
        <path d="M41.6 20.8L20.8 41.6L20.8 20.8Z" fill="#000" fillOpacity="0.24" />
        <path d="M20.8 41.6L0 20.8L20.8 20.8Z" fill="#000" fillOpacity="0.08" />
        <rect {...rect} stroke="#fff" strokeOpacity="0.22" strokeWidth="2" />
      </g>
    </svg>
  );
}

/**
 * Card de jogo do clube: a capa dentro da moldura recortada, com o losango no topo.
 * Use para o jogo do mês, a estante e as votações. Jogos do catálogo usam `DefaultGameCover`.
 */
export function ClubGameCover({
  title, year, cover, variant = 'cover', width, genres = [], platforms = [], hue, decorative, className = '',
}: ClubGameCoverProps) {
  const id = clean(useId());
  const coverHue = useCoverHue(hue == null ? cover : undefined);
  const accentHue = hue ?? coverHue;
  const accent = accentColor(accentHue);
  const label = year ? `${title}, ${year}` : title;

  if (variant === 'full') {
    const w = width ?? FULL_W;
    const scale = w / FULL_W;
    const style = { width: w, height: Math.round(FULL_H * scale), '--cj-club-cover-accent': accent } as CSSProperties;
    const plat = platforms.join(' · ');
    return (
      <div className={`cj-club-cover cj-club-cover--full ${className}`} style={style}>
        <div className="cj-club-cover__stage" style={{ transform: `scale(${scale})` }}>
          <div className="cj-club-cover__face" aria-hidden="true">
            <div className="cj-club-cover__pattern" dangerouslySetInnerHTML={{ __html: PATTERN_SVG }} />
            <div className="cj-club-cover__front">
              <Art id={id} cover={cover} width={FRONT_W} height={FRONT_H} stroke={2} />
              {!cover && (
                <svg className="cj-club-cover__logo" width="104" height="85" viewBox="0 0 104 85" dangerouslySetInnerHTML={{ __html: LOGO_PATHS }} />
              )}
            </div>
            <div className="cj-club-cover__panel">
              <svg className="cj-club-cover__panel-shadow" width={FULL_W} height="156" viewBox={`0 0 ${FULL_W} 156`} fill="none">
                <defs>
                  <filter id={`${id}s`} x="-30" y="-30" width="396" height="230" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="12" /></filter>
                  <mask id={`${id}m`} maskUnits="userSpaceOnUse" x="-40" y="-40" width="416" height="250">
                    <rect x="-40" y="-40" width="416" height="250" fill="white" />
                    <path d={PANEL_PATH} fill="black" />
                  </mask>
                </defs>
                <g mask={`url(#${id}m)`}>
                  <path d={PANEL_PATH} fill="black" fillOpacity="0.28" transform="translate(0 8)" filter={`url(#${id}s)`} />
                </g>
              </svg>
              <div className="cj-club-cover__panel-fill" style={{ clipPath: `path('${PANEL_PATH}')` }}>
                {cover && (
                  <div className="cj-club-cover__panel-blur" style={{ clipPath: `path('${FRONT_PATH}')` }}>
                    <img src={cover} alt="" draggable={false} />
                  </div>
                )}
              </div>
              <svg className="cj-club-cover__panel-edge" width={FULL_W} height="156" viewBox={`0 0 ${FULL_W} 156`} fill="none">
                <defs><clipPath id={`${id}p`}><path d={PANEL_PATH} /></clipPath></defs>
                <g clipPath={`url(#${id}p)`}>
                  <path d={PANEL_PATH} transform="translate(0 1)" stroke="#fff" strokeOpacity="0.16" strokeWidth="2" />
                  <path d={PANEL_PATH} stroke="#fff" strokeOpacity="0.12" strokeWidth="2" />
                </g>
              </svg>
            </div>
            <svg className="cj-club-cover__badge" width="42" height="42" viewBox="0 0 42 42" fill="none">
              <rect x="20.7966" width="29.4109" height="29.4109" rx="3.02204" transform="rotate(45 20.7966 0)" className="cj-club-cover__accent" />
              <g dangerouslySetInnerHTML={{ __html: BADGE_GLYPH }} />
            </svg>
          </div>
          <div className="cj-club-cover__info">
            <p className="cj-club-cover__title">{title}</p>
            <div className="cj-club-cover__meta">
              {year && <p className="cj-club-cover__year">{year}</p>}
              <GenrePills genres={genres} hue={accentHue} limit={3} />
              {plat && <p className="cj-club-cover__platforms">{plat}</p>}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const w = width ?? 128;
  const pad = Math.round(w * 0.045);
  const cw = w - pad * 2;
  const s = cw / FRONT_W;
  const ch = Math.round(FRONT_H * s);
  const style = { width: w, height: ch + pad * 2, '--cj-club-cover-accent': accent } as CSSProperties;
  const a11y = decorative ? { 'aria-hidden': true as const } : { role: 'img', 'aria-label': label };
  return (
    <div className={`cj-club-cover cj-club-cover--cover${w <= 104 ? ' cj-club-cover--compact' : ''} ${className}`} style={style} {...a11y}>
      <div className="cj-club-cover__pattern" dangerouslySetInnerHTML={{ __html: PATTERN_FILL_SVG }} />
      <div className="cj-club-cover__art" style={{ left: pad, top: pad, width: cw, height: ch }}>
        <Art id={id} cover={cover} width={cw} height={ch} stroke={3} />
        {!cover && (
          <span className="cj-club-cover__fallback" style={{ fontSize: `${Math.max(12, Math.round(cw / 9)) / 16}rem` }}>{title}</span>
        )}
        <span className="cj-club-cover__diamond" style={{ left: cw / 2 - 21 * s, top: -11 * s, transform: `scale(${s})` }}>
          <Diamond id={id} />
        </span>
      </div>
    </div>
  );
}
