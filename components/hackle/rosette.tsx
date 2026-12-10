'use client'

import { useMemo, useState } from 'react'
import { arch, GLASS, polar, sector, type GlassColor } from '@/lib/geometry'
import { cn } from '@/lib/utils'
import { Reveal } from './reveal'

type Segment = { d?: string; circle?: [number, number, number]; transform?: string; ring: number; idx: number }

function buildRosette(): Segment[] {
  const segs: Segment[] = []
  let idx = 0
  for (let i = 0; i < 8; i++) {
    const [x, y] = polar(0, 0, 21, i * 45)
    segs.push({ circle: [x, y, 10], ring: 0, idx: idx++ })
  }
  for (let i = 0; i < 16; i++) {
    segs.push({ d: sector(0, 0, 34, 52, i * 22.5 + 1, (i + 1) * 22.5 - 1), ring: 1, idx: idx++ })
  }
  for (let i = 0; i < 12; i++) {
    segs.push({ d: arch(-9, -84, 18, 28), transform: `rotate(${i * 30 + 15})`, ring: 2, idx: idx++ })
  }
  for (let i = 0; i < 12; i++) {
    const [x, y] = polar(0, 0, 63, i * 30)
    segs.push({ circle: [x, y, 6], ring: 3, idx: idx++ })
  }
  for (let i = 0; i < 24; i++) {
    const [x, y] = polar(0, 0, 92, i * 15 + 7.5)
    segs.push({ circle: [x, y, 3.2], ring: 4, idx: idx++ })
  }
  return segs
}

const SEGMENTS = buildRosette()

type RosetteProps = {
  palette?: GlassColor[]
  lead?: GlassColor
  line?: GlassColor
  className?: string
  interactive?: boolean
  label?: string
}

export function Rosette({
  palette = ['magenta', 'amarillo', 'cian', 'lima', 'luz'],
  lead = 'luz',
  line = 'luz',
  className,
  interactive = true,
  label = 'Rosetón geométrico de HackLE',
}: RosetteProps) {
  const [shift, setShift] = useState(0)

  const colors = useMemo(
    () =>
      SEGMENTS.map((s) => palette[(s.ring * 2 + s.idx + shift) % palette.length]),
    [palette, shift],
  )

  const content = (
    <svg viewBox="-100 -100 200 200" className="h-full w-full overflow-visible" aria-hidden="true">
      <g style={{ transform: 'rotate(calc(var(--scroll, 0) * 0.04deg))', transformOrigin: 'center' }}>
        <circle r="97" fill="none" stroke={GLASS[line]} strokeWidth="0.8" opacity="0.6" />
        <circle r="56" fill="none" stroke={GLASS[line]} strokeWidth="0.8" opacity="0.6" />
        {SEGMENTS.map((s, i) => {
          const common = {
            className: cn('frag', interactive && 'rose-seg'),
            style: { ['--i' as string]: i, fill: GLASS[colors[i]] } as React.CSSProperties,
          }
          return s.circle ? (
            <circle key={i} cx={s.circle[0]} cy={s.circle[1]} r={s.circle[2]} {...common} />
          ) : (
            <g key={i} transform={s.transform}>
              <path d={s.d} {...common} />
            </g>
          )
        })}
        <circle r="9" className="frag" style={{ fill: GLASS[lead], ['--i' as string]: 0 } as React.CSSProperties} />
      </g>
    </svg>
  )

  if (!interactive) {
    return (
      <Reveal className={cn('aspect-square', className)} threshold={0.1}>
        {content}
      </Reveal>
    )
  }

  return (
    <Reveal className={cn('aspect-square', className)} threshold={0.1}>
      <button
        type="button"
        onClick={() => setShift((v) => v + 1)}
        className="group block h-full w-full cursor-pointer rounded-full transition-transform duration-700 ease-out hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amarillo"
        aria-label={`${label}. Pulsa para recomponer sus colores.`}
      >
        {content}
      </button>
    </Reveal>
  )
}
