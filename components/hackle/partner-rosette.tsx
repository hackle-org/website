import { publicAsset } from '@/lib/public-asset'
import { useId, type CSSProperties } from 'react'
import { GLASS, polar, sector, type GlassColor } from '@/lib/geometry'
import glass from './partner-glass.module.css'

export type Partner = {
  name: string
  href: string
  logo: string
  color: GlassColor
  contributionTier: 'inner' | 'outer'
  whiteLettering?: boolean
}

const CENTER_RADIUS = 76
const CENTER_LOGO_RADIUS = 60
const INNER_RING = { inner: 89, outer: 217, logoRadius: 153 }
const OUTER_RING = { inner: 224, outer: 286, logoRadius: 254 }
const OUTER_PANES = 15
const RESERVED_COLORS: GlassColor[] = ['violeta', 'cian', 'magenta', 'amarillo', 'lima']

function PartnerRing({ partners, ring, label, whiteLetteringFilter, paneCount }: {
  partners: Partner[]
  ring: typeof INNER_RING
  label: string
  whiteLetteringFilter: string
  paneCount: number
}) {
  if (partners.length === 0) return null

  const sweep = 360 / paneCount
  const inset = Math.min(ring === OUTER_RING ? 0.6 : 0.9, sweep / 7)
  const thickness = ring.outer - ring.inner
  const logoWidth = Math.min(thickness * 0.92, (ring.logoRadius * Math.PI * sweep / 180) * 0.72)
  const logoHeight = Math.min(thickness * 0.55, logoWidth)

  return (
    <g role="group" aria-label={label}>
      {partners.map((partner, index) => {
        const angle = index * sweep
        const [x, y] = polar(0, 0, ring.logoRadius, angle)
        const d = sector(0, 0, ring.inner, ring.outer, angle - sweep / 2 + inset, angle + sweep / 2 - inset)
        const height = logoHeight * 0.84
        const width = logoWidth * 0.88

        return (
          <a
            key={partner.name}
            href={partner.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={partner.name}
            className={glass.paneLink}
            style={{ '--glass-color': GLASS[partner.color] } as CSSProperties}
          >
            <path d={d} className={glass.pane} />
            <g aria-hidden="true" pointerEvents="none">
              <image
                href={partner.logo}
                x={x - width / 2}
                y={y - height / 2}
                width={width}
                height={height}
                preserveAspectRatio="xMidYMid meet"
                filter={partner.whiteLettering ? `url(#${whiteLetteringFilter})` : undefined}
              />
            </g>
          </a>
        )
      })}
    </g>
  )
}

function ReservedRing({ occupied, paneCount }: { occupied: number; paneCount: number }) {
  const sweep = 360 / paneCount

  return (
    <g aria-hidden="true">
      {Array.from({ length: paneCount - occupied }, (_, slot) => {
        const index = slot + occupied
        const angle = index * sweep
        const color = GLASS[RESERVED_COLORS[index % RESERVED_COLORS.length]]
        const [topX, topY] = polar(0, 0, 278, angle)
        const [rightX, rightY] = polar(0, 0, 257, angle + 6.5)
        const [bottomX, bottomY] = polar(0, 0, 232, angle)
        const [leftX, leftY] = polar(0, 0, 257, angle - 6.5)

        return (
          <g key={angle} style={{ '--glass-color': color } as CSSProperties}>
            <path className={glass.reservedPane} d={sector(0, 0, OUTER_RING.inner, OUTER_RING.outer, angle - sweep / 2 + 0.6, angle + sweep / 2 - 0.6)} />
            <path
              className={glass.facet}
              d={`M${topX} ${topY} Q${rightX} ${rightY} ${bottomX} ${bottomY} Q${leftX} ${leftY} ${topX} ${topY}Z`}
            />
          </g>
        )
      })}
    </g>
  )
}

export function PartnerRosette({ partners }: { partners: Partner[] }) {
  const innerPartners = partners.filter((partner) => partner.contributionTier === 'inner')
  const outerPartners = partners.filter((partner) => partner.contributionTier === 'outer')
  const outerPaneCount = Math.max(OUTER_PANES, outerPartners.length)
  const id = useId()
  const titleId = `${id}-title`
  const backgroundId = `${id}-background`
  const logoClipId = `${id}-logo-clip`
  const whiteLetteringFilter = `${id}-white-lettering`

  return (
    <svg viewBox="-306 -306 612 612" className={glass.rosette} aria-labelledby={titleId}>
      <title id={titleId}>Rosetón de HackLE: equipo, colaboradores y patrocinadores</title>
      <defs>
        <radialGradient id={backgroundId} cx="50%" cy="37%" r="68%">
          <stop offset="0" stopColor="var(--plomo)" />
          <stop offset="1" stopColor="var(--noche)" />
        </radialGradient>
        <clipPath id={logoClipId}>
          <circle r={CENTER_LOGO_RADIUS} />
        </clipPath>
        <filter id={whiteLetteringFilter} colorInterpolationFilters="sRGB">
          {/* White overlay fades to zero for the red and yellow pixels. */}
          <feColorMatrix
            in="SourceGraphic"
            type="matrix"
            values="0 0 0 0 1
                    0 0 0 0 1
                    0 0 0 0 1
                   -3 0 3 0 1"
            result="lettering"
          />
          <feComposite in="lettering" in2="SourceGraphic" operator="atop" />
        </filter>
      </defs>

      <g aria-hidden="true" pointerEvents="none">
        <circle r="301" fill={`url(#${backgroundId})`} />
        <circle r="300" className={glass.outerFrame} />
        <circle r="293" className={glass.frame} />
        <circle r="220" className={glass.frame} />
        <circle r={CENTER_RADIUS + 6} className={glass.frame} />
      </g>

      <a href="#equipo" aria-label="Ver equipo organizador de HackLE" className={glass.paneLink} style={{ '--glass-color': GLASS.lima } as CSSProperties}>
        <circle r={CENTER_RADIUS} className={glass.center} />
        <image
          href={publicAsset('/images/hackle-logo.png')}
          x={-CENTER_LOGO_RADIUS}
          y={-CENTER_LOGO_RADIUS}
          width={CENTER_LOGO_RADIUS * 2}
          height={CENTER_LOGO_RADIUS * 2}
          clipPath={`url(#${logoClipId})`}
          aria-hidden="true"
          pointerEvents="none"
        />
      </a>
      <PartnerRing partners={innerPartners} ring={INNER_RING} paneCount={Math.max(2, innerPartners.length)} label="Aportaciones de mayor volumen, anillo interior" whiteLetteringFilter={whiteLetteringFilter} />
      <ReservedRing occupied={outerPartners.length} paneCount={outerPaneCount} />
      <PartnerRing partners={outerPartners} ring={OUTER_RING} paneCount={outerPaneCount} label="Aportaciones de menor volumen, anillo exterior" whiteLetteringFilter={whiteLetteringFilter} />
    </svg>
  )
}
