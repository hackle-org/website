import type { CSSProperties } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const PROFILES = [
  { name: 'Desarrollo', shape: 'rounded-full', color: 'bg-violeta' },
  { name: 'Diseño', shape: 'rounded-t-full', color: 'bg-magenta' },
  { name: 'Negocio', shape: 'rounded-none', color: 'bg-amarillo' },
  { name: 'Datos y ciencia', shape: 'rounded-b-full', color: 'bg-lima' },
  { name: 'Estudiantes', shape: 'rounded-full', color: 'bg-cian' },
  { name: 'Mentes curiosas', shape: 'rounded-tl-full', color: 'bg-plomo' },
]

const NOTES = [
  'No necesitas venir con equipo: te ayudamos a formarlo.',
  'No hace falta ser experto: hay retos para todos los niveles.',
  'Las condiciones de participación se publicarán con la convocatoria.',
]

export function Participants() {
  return (
    <section id="participa" aria-labelledby="participa-title" className="mx-auto max-w-[1440px] px-4 py-24 md:px-8 md:py-36">
      <div className="grid gap-16 lg:grid-cols-12">
        <div className="flex flex-col gap-10 lg:col-span-6">
          <SectionHeading
            id="participa-title"
            kicker="Participantes"
            title="Si tienes ganas de construir, tienes sitio."
            intro="HackLE reúne perfiles muy distintos. Cuanto más variada es la vidriera, más luz deja pasar."
          />
          <Reveal as="ul" className="flex flex-col">
            {NOTES.map((n, i) => (
              <li
                key={n}
                className="reveal-up flex gap-4 border-t border-luz/15 py-4 leading-relaxed last:border-b"
                style={{ ['--d' as string]: i } as CSSProperties}
              >
                <span aria-hidden="true" className="mt-2 size-2 shrink-0 rotate-45 bg-magenta" />
                {n}
              </li>
            ))}
          </Reveal>
          <a
            href="#contacto"
            className="group inline-flex w-fit items-center gap-2 bg-violeta px-6 py-3.5 text-sm font-semibold text-noche transition-colors hover:bg-magenta"
          >
            Quiero participar
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        </div>

        <Reveal as="ul" className="grid grid-cols-2 gap-x-4 gap-y-10 self-center sm:grid-cols-3 lg:col-span-5 lg:col-start-8">
          {PROFILES.map((p, i) => (
            <li
              key={p.name}
              className="reveal-up group flex flex-col items-start gap-4"
              style={{ ['--d' as string]: i } as CSSProperties}
            >
              <span
                aria-hidden="true"
                className={`block size-20 transition-transform duration-500 ease-out group-hover:-rotate-12 group-hover:scale-110 md:size-24 ${p.shape} ${p.color}`}
              />
              <span className="font-display text-lg font-bold leading-tight">{p.name}</span>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
