'use client'

import { useTranslations } from 'next-intl'
import type { CSSProperties } from 'react'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const SHOW_TEAM = false
export const TEAM_HREF = SHOW_TEAM ? '#equipo' : '/manifiesto#who-makes-it-possible'

export function Team() {
  const t = useTranslations('community')
  const ROLES = [
    { name: t('organisers'), color: 'bg-violeta', shape: 'rounded-t-full' },
    { name: t('mentors'), color: 'bg-amarillo', shape: 'rounded-full' },
    { name: t('volunteers'), color: 'bg-lima', shape: 'rounded-b-full' },
    { name: t('judges'), color: 'bg-magenta', shape: 'rounded-tr-full' },
  ]
  if (!SHOW_TEAM) return null

  return (
    <section id="equipo" aria-labelledby="equipo-title" className="mx-auto max-w-[1440px] section-space">
      <SectionHeading
        id="equipo-title"
        title={t('heading')}
        intro={t('intro')}
        className="max-w-4xl"
      />
      <Reveal as="ul" className="mt-14 grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3">
        {ROLES.map((r, i) => (
          <li
            key={r.name}
            className="reveal-up group flex flex-col gap-5 border border-luz/15 p-5 transition-colors hover:border-luz md:p-6"
            style={{ ['--d' as string]: i } as CSSProperties}
          >
            <span
              aria-hidden="true"
              className={`block aspect-square w-full transition-transform duration-500 ease-out group-hover:scale-95 ${r.color} ${r.shape}`}
            />
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-display text-xl font-bold">{r.name}</span>
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-luz/50">{t('pending')}</span>
            </div>
          </li>
        ))}
      </Reveal>
    </section>
  )
}
