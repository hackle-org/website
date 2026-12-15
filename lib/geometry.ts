export const GLASS = {
  magenta: 'var(--magenta)',
  violeta: 'var(--violeta)',
  amarillo: 'var(--amarillo)',
  cian: 'var(--cian)',
  lima: 'var(--lima)',
  luz: 'var(--luz)',
  noche: 'var(--noche)',
} as const

export type GlassColor = keyof typeof GLASS
