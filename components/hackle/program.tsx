'use client'

import { useTranslations } from 'next-intl'
import { Divider } from './divider'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

/*
Programa anterior completo. Se conserva por si se confirma este formato.
import type { CSSProperties } from 'react'

const PHASES = [
  {
    name: 'Trabajo por tu cuenta',
    text: 'Desde donde quieras y a tu ritmo, investiga el reto, prueba ideas y prepara una primera versión de tu prototipo.',
    marker: 'rounded-t-full bg-cian',
  },
  {
    name: 'Un día presencial en León',
    text: 'Nos reunimos en la EIIIA para pulir los prototipos con ayuda de mentores. Al final del día, cada equipo presenta su solución ante el jurado.',
    marker: 'rounded-full bg-amarillo',
  },
]

export function Program() {
  return (
    <div>
      <Divider shape="ola" className="text-plomo" />
      <section id="programa" aria-labelledby="programa-title" className="bg-plomo text-luz">
        <div className="mx-auto grid max-w-[1440px] gap-14 section-space lg:grid-cols-12">
          <SectionHeading
            id="programa-title"
            title="Dos fases, un proyecto."
            intro="Con la convocatoria publicaremos la duración de la primera fase y el horario de la jornada presencial."
            className="lg:col-span-5"
          />
          <Reveal as="ol" className="flex flex-col lg:col-span-7 lg:col-start-6">
            {PHASES.map((phase, i) => (
              <li
                key={phase.name}
                className="reveal-up flex items-start gap-4 border-t border-luz/20 py-7 last:border-b md:gap-7"
                style={{ ['--d' as string]: i } as CSSProperties}
              >
                <span aria-hidden="true" className={`grid size-11 shrink-0 place-items-center font-display text-lg font-bold text-noche md:size-14 ${phase.marker}`}>
                  0{i + 1}
                </span>
                <div>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-balance md:text-4xl">{phase.name}</h3>
                  <p className="mt-3 max-w-xl leading-relaxed text-pretty text-luz/75">{phase.text}</p>
                </div>
              </li>
            ))}
          </Reveal>
        </div>
      </section>
    </div>
  )
}
*/

export function Program() {
  const t = useTranslations('program')
  return (
    <div>
      <Divider shape="ola" className="text-plomo" />
      <section id="programa" aria-labelledby="programa-title" className="bg-plomo text-luz">
        <div className="mx-auto grid max-w-[1440px] gap-14 section-space lg:grid-cols-12">
          <SectionHeading
            id="programa-title"
            title={
              <span className="whitespace-nowrap text-[length:min(11cqi,1em)]">
                {t('heading')}<code dir="ltr" className="font-mono text-amarillo">.soon()</code>
              </span>
            }
            intro={t('intro')}
            className="@container self-center lg:col-span-5"
          />

          <Reveal aria-hidden="true" className="self-center lg:col-span-6 lg:col-start-7">
            <svg viewBox="0 0 540 216" className="mask-circle mx-auto w-full max-w-xl">
              <path className="fill-cian" d="M0 208V88a76 76 0 0 1 152 0v120Z" />
              <path className="fill-noche" d="M38 208V88a38 38 0 0 1 76 0v120Z" />
              <circle cx="76" cy="90" r="23" className="fill-lima" />
              <g transform="translate(270 108)">
                <circle r="106" className="fill-amarillo" />
                <g className="stroke-noche" strokeLinecap="round">
                  {Array.from({ length: 12 }, (_, i) => (
                    <path key={i} transform={`rotate(${i * 30})`} d="M0 -88V-78" strokeWidth="5" />
                  ))}
                  <path d="M-39 -24 0 0 45 -45" fill="none" strokeWidth="11" strokeLinejoin="round" />
                </g>
                <circle r="10" className="fill-magenta" />
              </g>
              <path className="fill-violeta" d="M388 8h152v96H388z" />
              <path className="fill-noche" d="M388 8h152l-76 96Z" />
              <path className="fill-magenta" d="M388 116h152l-76 92Z" />
            </svg>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
