'use client'

import { useTranslations } from 'next-intl'
import { publicAsset } from '@/lib/public-asset'
import type { CSSProperties } from 'react'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

export function HowItWorks() {
  const t = useTranslations('howItWorks')
  const STEPS = [
    { title: t('register'), text: t('registrationDetails'), color: 'bg-magenta' },
    { title: t('team'), text: t('teamDetails'), color: 'bg-amarillo' },
    { title: t('challenge'), text: t('challengeDetails'), color: 'bg-cian' },
    { title: t('build'), text: t('buildDetails'), color: 'bg-lima' },
    { title: t('present'), text: t('presentationDetails'), color: 'bg-violeta' },
  ]
  return (
    <section
      id="funcionamiento"
      aria-labelledby="how-title"
      className="mx-auto max-w-[1440px] border-t border-luz/10 section-space"
    >
      <SectionHeading
        id="how-title"
        title={t('heading')}
        intro={t('intro')}

      />

      <Reveal
        as="ol"
        className="relative mt-16 grid gap-10 lg:mt-24 lg:grid-cols-5 lg:gap-6 before:pointer-events-none before:absolute before:top-6 before:hidden before:h-12 before:w-full before:bg-[length:100%_100%] before:bg-no-repeat before:opacity-20 lg:before:block before:bg-(image:--steps)"
        style={{ '--steps': `url("${publicAsset('/images/ui/pasos.png')}")` } as CSSProperties}
      >
        {STEPS.map((s, i) => (
          <li
            key={s.title}
            className="reveal-up group relative flex gap-5 lg:flex-col"
            style={{ ['--d' as string]: i } as CSSProperties}
          >
            <span
              className={`relative flex size-14 shrink-0 items-center justify-center rounded-full font-display text-lg font-bold transition-[border-radius,transform] duration-500 ease-out group-hover:-translate-y-1 group-hover:rounded-b-none group-hover:rounded-t-full ${s.color} ${s.color === 'bg-amarillo' || s.color === 'bg-cian' ? 'text-noche' : 'text-noche'}`}
            >
              {i + 1}
            </span>
            <div className="flex flex-col gap-2">
              <h3 className="font-display text-2xl font-bold tracking-tight">{s.title}</h3>
              <p className="leading-relaxed text-luz/75 text-pretty">{s.text}</p>
            </div>
          </li>
        ))}
      </Reveal>
    </section>
  )
}
