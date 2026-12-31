'use client'

import { useTranslations } from 'next-intl'
import type { CSSProperties } from 'react'
import { Icon } from './icon'
import { EditionCarousel } from './edition-carousel'
import { Reveal } from './reveal'

export function NextEdition() {
  const t = useTranslations('nextEdition')
  const DETAILS = [
    { label: t('date'), value: t('dateRange') },
    { label: t('venue'), value: t('campus') },
    { label: t('places'), value: t('pending') },
    { label: t('price'), value: <span className="text-lima">{t('free')}</span> },
    { label: t('registration'), value: t('soon') },
  ]
  return (
    <section
      id="edicion"
      aria-labelledby="edition-title"
      className="mx-auto my-4 grid min-h-[calc(100dvh-6rem)] max-w-[1440px] content-center px-[clamp(1rem,3vw,2rem)]"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <Reveal className="relative lg:col-span-6">
          <EditionCarousel />
        </Reveal>

        <Reveal className="flex flex-col justify-center gap-8 lg:col-span-5 lg:col-start-8 lg:gap-[clamp(1rem,4svh,2rem)]">
          <h2
            id="edition-title"
            className="reveal-up font-display text-subsection font-extrabold leading-[1.02] tracking-tight text-balance lg:text-[length:clamp(2rem,min(4.1vw,7svh),3.75rem)]"
            style={{ ['--d' as string]: 1 } as CSSProperties}
          >
            {t('heading')}
          </h2>
          <dl className="reveal-up flex flex-col" style={{ ['--d' as string]: 2 } as CSSProperties}>
            {DETAILS.map((d) => (
              <div key={d.label} className="flex items-baseline justify-between gap-6 border-b border-luz/15 py-4 lg:py-[clamp(0.5rem,5svh_-_1.25rem,1rem)]">
                <dt className="text-sm font-semibold uppercase tracking-[0.16em] text-luz/60">{d.label}</dt>
                <dd className="font-display text-xl font-bold md:text-2xl">{d.value}</dd>
              </div>
            ))}
          </dl>
          <a
            href="#contacto"
            className="reveal-up group inline-flex w-fit items-center gap-2 text-base font-semibold text-magenta"
            style={{ ['--d' as string]: 3 } as CSSProperties}
          >
            <span className="border-b-2 border-current pb-0.5">{t('enquire')}</span>
            <Icon name="ArrowUpRight" className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
