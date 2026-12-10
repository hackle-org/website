import type { CSSProperties } from 'react'
import { Divider } from './divider'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const PHASES = [
  { name: 'Apertura', text: 'Bienvenida, presentación de retos y formación de equipos.' },
  { name: 'Ideación', text: 'Exploración del problema y definición de la propuesta.' },
  { name: 'Desarrollo', text: 'Construcción del prototipo con apoyo de mentores.' },
  { name: 'Mentorías y talleres', text: 'Sesiones de acompañamiento técnico, de diseño y de negocio.' },
  { name: 'Presentaciones', text: 'Demostraciones finales ante el jurado.' },
  { name: 'Clausura', text: 'Reconocimientos y celebración con la comunidad.' },
]

export function Program() {
  return (
    <div>
      <Divider shape="ola" className="text-plomo" />
      <section id="programa" aria-labelledby="programa-title" className="bg-plomo text-luz">
        <div className="mx-auto grid max-w-[1440px] gap-14 px-4 py-24 md:px-8 md:py-32 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                id="programa-title"
                kicker="Programa"
                kickerClassName="text-cian"
                title="El fin de semana, por fases."
                intro="Estructura orientativa. El horario detallado se publicará con la convocatoria."
              />
            </div>
          </div>

          <Reveal as="ol" className="flex flex-col lg:col-span-7 lg:col-start-6">
            {PHASES.map((p, i) => (
              <li
                key={p.name}
                className="reveal-up group grid grid-cols-[3rem_1fr] items-baseline gap-4 border-t border-luz/20 py-7 last:border-b md:grid-cols-[4rem_1fr_1fr] md:gap-8"
                style={{ ['--d' as string]: i } as CSSProperties}
              >
                <span aria-hidden="true" className="relative top-1 flex h-6 w-12 items-end">
                  <span className="block h-6 w-6 rounded-t-full bg-violeta transition-all duration-500 ease-out group-hover:w-12 group-hover:bg-magenta" />
                </span>
                <h3 className="font-display text-3xl font-bold tracking-tight md:text-4xl">{p.name}</h3>
                <p className="col-start-2 leading-relaxed text-luz/75 md:col-start-3">{p.text}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>
    </div>
  )
}
