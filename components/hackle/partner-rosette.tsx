import { publicAsset } from '@/lib/public-asset'
import { useId, type CSSProperties } from 'react'
import { GLASS, polar, sector, type GlassColor } from '@/lib/geometry'
import glass from './partner-glass.module.css'

export type Partner = {
  name: string
  href: string
  logo: string
  color: GlassColor
  plate?: 'circle' | 'rectangle'
  whiteLettering?: boolean
}

const CENTER_RADIUS = 88
const COLLABORATOR_RING = { inner: 101, outer: 217, logoRadius: 157 }
const SPONSOR_RING = { inner: 224, outer: 286, logoRadius: 254 }
const RESERVED_COLORS: GlassColor[] = ['violeta', 'cian', 'magenta', 'amarillo', 'lima']

function PartnerRing({ partners, ring, label, whiteLetteringFilter }: {
  partners: Partner[]
  ring: typeof COLLABORATOR_RING
  label: string
  whiteLetteringFilter: string
}) {
  if (partners.length === 0) return null

  const sweep = 360 / partners.length
  const inset = Math.min(0.9, sweep / 7)
  const thickness = ring.outer - ring.inner
  const logoWidth = Math.min(thickness * 0.8, (ring.logoRadius * Math.PI * sweep / 180) * 0.62)
  const logoHeight = Math.min(thickness * 0.49, logoWidth)

  return (
    <g role="group" aria-label={label}>
      {partners.map((partner, index) => {
        const angle = index * sweep
        const [x, y] = polar(0, 0, ring.logoRadius, angle)
        const d = sector(0, 0, ring.inner, ring.outer, angle - sweep / 2 + inset, angle + sweep / 2 - inset)
        const height = logoHeight * 0.84
        const width = partner.plate === 'circle' ? height : logoWidth * 0.88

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
              {partner.plate === 'circle' && (
                <circle
                  cx={x}
                  cy={y}
                  r={logoHeight / 2}
                  className={glass.logoPlate}
                  stroke="white"
                  strokeWidth="2.5"
                  vectorEffect="non-scaling-stroke"
                />
              )}
              {partner.plate === 'rectangle' && (
                <rect x={x - logoWidth / 2} y={y - logoHeight / 2} width={logoWidth} height={logoHeight} rx="10" className={glass.logoPlate} />
              )}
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

function ReservedRing() {
  const sweep = 360 / 15

  return (
    <g aria-hidden="true">
      {Array.from({ length: 15 }, (_, index) => {
        const angle = index * sweep
        const color = GLASS[RESERVED_COLORS[index % RESERVED_COLORS.length]]
        const [topX, topY] = polar(0, 0, 278, angle)
        const [rightX, rightY] = polar(0, 0, 257, angle + 6.5)
        const [bottomX, bottomY] = polar(0, 0, 232, angle)
        const [leftX, leftY] = polar(0, 0, 257, angle - 6.5)

        return (
          <g key={angle} style={{ '--glass-color': color } as CSSProperties}>
            <path className={glass.reservedPane} d={sector(0, 0, SPONSOR_RING.inner, SPONSOR_RING.outer, angle - sweep / 2 + 0.6, angle + sweep / 2 - 0.6)} />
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

export function PartnerRosette({ collaborators, sponsors }: { collaborators: Partner[]; sponsors: Partner[] }) {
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
          <circle r="69" />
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
        <circle r="94" className={glass.frame} />
      </g>

      <a href="#equipo" aria-label="Ver equipo organizador de HackLE" className={glass.paneLink} style={{ '--glass-color': GLASS.lima } as CSSProperties}>
        <circle r={CENTER_RADIUS} className={glass.center} />
        <image href={publicAsset('/images/hackle-logo.png')} x="-69" y="-69" width="138" height="138" clipPath={`url(#${logoClipId})`} aria-hidden="true" pointerEvents="none" />
      </a>
      <PartnerRing partners={collaborators} ring={COLLABORATOR_RING} label="Colaboradores, anillo interior" whiteLetteringFilter={whiteLetteringFilter} />
      {sponsors.length > 0 ? (
        <PartnerRing partners={sponsors} ring={SPONSOR_RING} label="Patrocinadores, anillo exterior" whiteLetteringFilter={whiteLetteringFilter} />
      ) : <ReservedRing />}
    </svg>
  )
}
