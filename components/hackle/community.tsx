import type { CSSProperties } from 'react'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const SHOW_TEAM = false
export const TEAM_HREF = SHOW_TEAM ? '#equipo' : '/manifiesto#who-makes-it-possible'

const ROLES = [
  { name: 'Organización', color: 'bg-violeta', shape: 'rounded-t-full' },
  { name: 'Mentoría', color: 'bg-amarillo', shape: 'rounded-full' },
  { name: 'Voluntariado', color: 'bg-lima', shape: 'rounded-b-full' },
  { name: 'Jurado', color: 'bg-magenta', shape: 'rounded-tr-full' },
]

export function Team() {
  if (!SHOW_TEAM) return null

  return (
    <section id="equipo" aria-labelledby="equipo-title" className="mx-auto max-w-[1440px] px-4 py-24 md:px-8 md:py-36">
      <SectionHeading
        id="equipo-title"
        title="Pronto conocerás a quienes hacen posible HackLE."
        intro="Estamos formando el equipo de la próxima edición. ¿Quieres formar parte?"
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
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-luz/50">Por anunciar</span>
            </div>
          </li>
        ))}
      </Reveal>
    </section>
  )
}
