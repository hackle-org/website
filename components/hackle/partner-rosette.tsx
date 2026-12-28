'use client'

import { useTranslations } from 'next-intl'
import Image from 'next/image'
import Link from 'next/link'
import { TEAM_HREF } from './community'
import type { CSSProperties } from 'react'
import { GLASS, type GlassColor } from '@/lib/geometry'
import { publicAsset } from '@/lib/public-asset'
import glass from './partner-glass.module.css'

export type Partner = {
  name: string
  href: string
  logo: string
  color: GlassColor
  contributionTier: 'inner' | 'outer'
  whiteLettering?: boolean
}

const OUTER_PANES = 15
const RESERVED_COLORS: GlassColor[] = ['violeta', 'cian', 'magenta', 'amarillo', 'lima']

function paneStyle(index: number, count: number, color: GlassColor) {
  return {
    '--angle': `${(index * 360) / count}deg`,
    '--sweep': `${360 / count}deg`,
    '--glass': GLASS[color],
  } as CSSProperties
}

function Logo({ partner }: { partner: Partner }) {
  return (
    <Image
      src={partner.logo}
      alt=""
      fill
      unoptimized
      draggable={false}
      className={partner.whiteLettering ? glass.light : undefined}
    />
  )
}

function InnerRing({ partners }: { partners: Partner[] }) {
  const t = useTranslations('partnerRosette')
  const count = partners.length === 0 ? 5 : Math.max(2, partners.length)
  return (
    <div className={glass.inner} role="group" aria-label={t('innerRing')}>
      {Array.from({ length: count }, (_, i) => {
        const partner = partners[i]
        const style = paneStyle(i, count, partner?.color ?? RESERVED_COLORS[i % RESERVED_COLORS.length])
        if (!partner) {
          return (
            <div key={i} aria-hidden="true" className={glass.sector} style={style}>
              <span className={glass.pane}>
                <span className={glass.face} />
              </span>
            </div>
          )
        }
        return (
          <div key={partner.name} className={glass.sector} style={style}>
            <a
              href={partner.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={partner.name}
              className={glass.pane}
            >
              <span className={glass.face}>
                <span className={glass.logo}>
                  <Logo partner={partner} />
                </span>
              </span>
            </a>
          </div>
        )
      })}
    </div>
  )
}

function OuterRing({ partners }: { partners: Partner[] }) {
  const t = useTranslations('partnerRosette')
  const count = Math.max(OUTER_PANES, partners.length)
  return (
    <div role="group" aria-label={t('outerRing')}>
      {Array.from({ length: count }, (_, i) => {
        const partner = partners[i]
        const style = paneStyle(i, count, partner?.color ?? RESERVED_COLORS[i % RESERVED_COLORS.length])
        if (!partner) {
          return <span aria-hidden="true" key={i} className={glass.petal} style={style} />
        }

        return (
          <a
            key={partner.name}
            href={partner.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={partner.name}
            className={glass.petal}
            style={style}
          >
            <span className={glass.logo}>
              <Logo partner={partner} />
            </span>
          </a>
        )
      })}
    </div>
  )
}

export function PartnerRosette({ partners }: { partners: Partner[] }) {
  const t = useTranslations('partnerRosette')
  return (
    <div
      className={glass.rosette}
      role="group"
      aria-label={t('sponsors')}
    >
      <div className={glass.window}>
        <Link prefetch={false} href={TEAM_HREF} aria-label={t('team')} className={glass.center}>
          <Image src={publicAsset('/images/hackle-logo.png')} alt="" fill unoptimized draggable={false} />
        </Link>
        <InnerRing partners={partners.filter((partner) => partner.contributionTier === 'inner')} />
        <OuterRing partners={partners.filter((partner) => partner.contributionTier === 'outer')} />
      </div>
    </div>
  )
}
