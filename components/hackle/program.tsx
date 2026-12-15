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
        <div className="mx-auto grid max-w-[1440px] gap-14 px-4 py-24 md:px-8 md:py-32 lg:grid-cols-12">
          <SectionHeading
            id="programa-title"
            kicker="Programa"
            kickerClassName="text-cian"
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
  return (
    <div>
      <Divider shape="ola" className="text-plomo" />
      <section id="programa" aria-labelledby="programa-title" className="bg-plomo text-luz">
        <div className="mx-auto grid max-w-[1440px] gap-14 px-4 py-24 md:px-8 md:py-32 lg:grid-cols-12">
          <SectionHeading
            id="programa-title"
            kicker="Programa"
            kickerClassName="text-cian"
            title="El programa está en preparación."
            intro="Compartiremos el formato, los horarios y las actividades cuando estén definidos."
            className="lg:col-span-5"
          />

          <Reveal className="flex flex-col justify-end lg:col-span-6 lg:col-start-7">
            <p className="reveal-up border-y border-luz/20 py-7 font-display text-2xl font-bold tracking-tight text-luz/70 md:text-4xl">
              Próximamente
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
