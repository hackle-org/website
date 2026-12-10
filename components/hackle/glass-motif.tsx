import { useId, type CSSProperties, type ReactNode } from 'react'
import { arch, GLASS, sector, semicircle, type GlassColor } from '@/lib/geometry'
import { cn } from '@/lib/utils'
import { Reveal } from './reveal'

export type MotifVariant = 'rosa' | 'ojiva' | 'semicirculos' | 'triangulos' | 'ondas' | 'lancetas'

type Props = {
  variant: MotifVariant
  palette: GlassColor[]
  className?: string
}

const f = (i: number, color: string): CSSProperties =>
  ({ ['--i' as string]: i, fill: color }) as CSSProperties

function pick(palette: GlassColor[], i: number) {
  return GLASS[palette[i % palette.length]]
}

function Rosa({ palette }: { palette: GlassColor[] }) {
  const items: ReactNode[] = []
  let i = 0
  const rings: [number, number, number][] = [
    [12, 34, 6],
    [38, 64, 12],
    [68, 92, 24],
  ]
  rings.forEach(([r1, r2, n], ring) => {
    const step = 360 / n
    for (let k = 0; k < n; k++) {
      items.push(
        <path
          key={`${ring}-${k}`}
          className="frag"
          d={sector(100, 100, r1, r2, k * step + 1.2, (k + 1) * step - 1.2)}
          style={f(i, pick(palette, k + ring))}
        />,
      )
      i++
    }
  })
  items.push(<circle key="c" className="frag" cx="100" cy="100" r="8" style={f(i, pick(palette, 1))} />)
  return <>{items}</>
}

function Ojiva({ palette, clipId }: { palette: GlassColor[]; clipId: string }) {
  const cells: ReactNode[] = []
  let i = 0
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 6; col++) {
      const x = 20 + col * 27
      const y = 8 + row * 25
      const up = (row + col) % 2 === 0
      cells.push(
        <path
          key={`${row}-${col}`}
          className="frag"
          d={up ? `M${x} ${y + 24} L${x + 13} ${y} L${x + 26} ${y + 24} Z` : `M${x} ${y} H${x + 26} V${y + 24} H${x} Z`}
          style={f(i, pick(palette, row * 2 + col))}
        />,
      )
      i++
    }
  }
  return (
    <>
      <defs>
        <clipPath id={clipId}>
          <path d={arch(22, 8, 156, 192)} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>{cells}</g>
    </>
  )
}

function Semicirculos({ palette }: { palette: GlassColor[] }) {
  const items: ReactNode[] = []
  let i = 0
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      const cx = 25 + col * 50
      const cy = 25 + row * 50
      const rot = ((row + col) % 4) * 90
      items.push(
        <g key={`${row}-${col}`} transform={`rotate(${rot} ${cx} ${cy})`}>
          <path className="frag" d={semicircle(cx, cy + 10, 22)} style={f(i, pick(palette, row + col))} />
        </g>,
      )
      i++
    }
  }
  return <>{items}</>
}

function Triangulos({ palette }: { palette: GlassColor[] }) {
  const items: ReactNode[] = []
  let i = 0
  const s = 40
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 5; col++) {
      const x = col * s
      const y = row * s
      const flip = (row * 3 + col) % 2 === 0
      items.push(
        <path
          key={`a${row}-${col}`}
          className="frag"
          d={flip ? `M${x} ${y} L${x + s} ${y} L${x} ${y + s} Z` : `M${x} ${y} L${x + s} ${y + s} L${x} ${y + s} Z`}
          style={f(i++, pick(palette, row + col * 2))}
        />,
        <path
          key={`b${row}-${col}`}
          className="frag"
          d={flip ? `M${x + s} ${y} L${x + s} ${y + s} L${x} ${y + s} Z` : `M${x} ${y} L${x + s} ${y} L${x + s} ${y + s} Z`}
          style={f(i++, pick(palette, row + col * 2 + 1))}
        />,
      )
    }
  }
  return <>{items}</>
}

function Ondas({ palette }: { palette: GlassColor[] }) {
  const bands: ReactNode[] = []
  for (let k = 0; k < 6; k++) {
    const y = 30 + k * 30
    bands.push(
      <path
        key={k}
        className="frag"
        d={`M0 ${y} C 50 ${y - 30}, 100 ${y + 30}, 200 ${y - 10} V200 H0 Z`}
        style={f(k * 3, pick(palette, k))}
      />,
    )
  }
  return (
    <>
      <circle className="frag" cx="140" cy="52" r="30" style={f(0, pick(palette, 3))} />
      {bands}
    </>
  )
}

function Lancetas({ palette }: { palette: GlassColor[] }) {
  const items: ReactNode[] = []
  let i = 0
  ;[18, 76, 134].forEach((x, k) => {
    items.push(<path key={`l${k}`} className="frag" d={arch(x, 70, 48, 130)} style={f(i++, pick(palette, k))} />)
    for (let p = 0; p < 3; p++) {
      items.push(
        <rect
          key={`p${k}-${p}`}
          className="frag"
          x={x + 8}
          y={124 + p * 24}
          width="32"
          height="16"
          style={f(i++, pick(palette, k + p + 1))}
        />,
      )
    }
  })
  ;[
    [70, 34],
    [130, 34],
    [100, 14],
  ].forEach(([cx, cy], k) => {
    items.push(<circle key={`c${k}`} className="frag" cx={cx} cy={cy + 10} r="18" style={f(i++, pick(palette, k + 2))} />)
  })
  return <>{items}</>
}

export function GlassMotif({ variant, palette, className }: Props) {
  const clipId = useId().replace(/:/g, '')
  return (
    <Reveal className={cn('relative', className)} threshold={0.15}>
      <svg
        viewBox="0 0 200 200"
        className="h-full w-full transition-transform duration-700 ease-out group-hover:-rotate-3 group-hover:scale-[1.04]"
        aria-hidden="true"
      >
        {variant === 'rosa' && <Rosa palette={palette} />}
        {variant === 'ojiva' && <Ojiva palette={palette} clipId={`ojiva-${clipId}`} />}
        {variant === 'semicirculos' && <Semicirculos palette={palette} />}
        {variant === 'triangulos' && <Triangulos palette={palette} />}
        {variant === 'ondas' && <Ondas palette={palette} />}
        {variant === 'lancetas' && <Lancetas palette={palette} />}
      </svg>
    </Reveal>
  )
}
