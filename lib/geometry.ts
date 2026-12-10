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

const round = (n: number) => Math.round(n * 100) / 100

export function polar(cx: number, cy: number, r: number, deg: number): [number, number] {
  const rad = ((deg - 90) * Math.PI) / 180
  return [round(cx + r * Math.cos(rad)), round(cy + r * Math.sin(rad))]
}

/** Annular sector (stained-glass wedge) between radii r1..r2 and angles a0..a1 in degrees. */
export function sector(cx: number, cy: number, r1: number, r2: number, a0: number, a1: number) {
  const [x0, y0] = polar(cx, cy, r2, a0)
  const [x1, y1] = polar(cx, cy, r2, a1)
  const [x2, y2] = polar(cx, cy, r1, a1)
  const [x3, y3] = polar(cx, cy, r1, a0)
  const large = a1 - a0 > 180 ? 1 : 0
  return `M${x0} ${y0} A${r2} ${r2} 0 ${large} 1 ${x1} ${y1} L${x2} ${y2} A${r1} ${r1} 0 ${large} 0 ${x3} ${y3} Z`
}

/** Equilateral pointed (ogival) arch, apex at (x + w/2, y), base at y + h. */
export function arch(x: number, y: number, w: number, h: number) {
  const rise = w * 0.866
  const s = round(y + rise)
  return `M${round(x)} ${round(y + h)} V${s} A${w} ${w} 0 0 1 ${round(x + w / 2)} ${round(y)} A${w} ${w} 0 0 1 ${round(x + w)} ${s} V${round(y + h)} Z`
}

/** Semicircle with flat side at the bottom. */
export function semicircle(cx: number, cy: number, r: number) {
  return `M${round(cx - r)} ${round(cy)} A${r} ${r} 0 0 1 ${round(cx + r)} ${round(cy)} Z`
}
