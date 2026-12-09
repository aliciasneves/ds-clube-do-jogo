/**
 * Movimento do Clube do Jogo. Valores idênticos aos do app:
 * durações curtas, easings "out" para entrar e molas para tudo que o dedo empurra.
 */
export const duration = { instant: 0.067, quick: 0.1, base: 0.2, scrim: 0.25, collapse: 0.3 } as const;

export const easing = {
  out: [0.215, 0.61, 0.355, 1],
  in: [0.55, 0.055, 0.675, 0.19],
  inOut: [0.645, 0.045, 0.355, 1],
} as const satisfies Record<string, [number, number, number, number]>;

type Spring = { stiffness: number; damping: number; mass: number; velocity: number };

export const spring = {
  /** Vidro se expandindo em painel (largura / altura) */
  expandWidth: { stiffness: 260, damping: 26, mass: 1, velocity: 4.45 },
  expandHeight: { stiffness: 280, damping: 30, mass: 1, velocity: 6.5 },
  /** Painel voltando ao tamanho de origem */
  settleWidth: { stiffness: 320, damping: 30, mass: 1, velocity: 5.36 },
  settleHeight: { stiffness: 360, damping: 36, mass: 1, velocity: -11.5 },
  /** Botão voltando após o toque (com quique) */
  button: { stiffness: 228, damping: 14.4, mass: 1, velocity: -1.6 },
  /** Indicador de aba deslizando */
  indicator: { stiffness: 400, damping: 30, mass: 1, velocity: 0 },
} as const satisfies Record<string, Spring>;

/** Mola com a velocidade proporcional à distância, como no app. */
export const springTo = (s: Spring, target: number) => ({
  type: 'spring' as const,
  stiffness: s.stiffness,
  damping: s.damping,
  mass: s.mass,
  velocity: s.velocity * target,
});

export const springOf = (s: Spring) => ({ type: 'spring' as const, stiffness: s.stiffness, damping: s.damping, mass: s.mass });

export const scale = { press: 1.12, cardPress: 0.98 } as const;
export const blur = { morph: 8 } as const;

/** Coreografia da transformação do vidro em painel (ms → s). */
export const choreography = {
  morphDelayOpen: 0.067,
  morphDelayClose: 0.05,
  pressHold: 0.033,
  iconRotateDelay: 0.067,
  iconRotateDuration: 0.07,
  contentInDelay: 0.017,
  openBlob: { widthRatio: 0.53, heightRatio: 0.57 },
  closeBlob: { widthRatio: 0.62, heightRatio: 1.45 },
} as const;

/** Toque padrão: encolhe para 0.98 rápido e volta com a mola do botão. */
export const pressable = {
  whileTap: { scale: scale.cardPress, transition: { duration: duration.quick, ease: easing.out } },
  transition: springOf(spring.button),
} as const;
