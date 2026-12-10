import type { CSSProperties } from 'react'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const STEPS = [
  { title: 'Inscríbete', text: 'Individualmente o con tu equipo. Solo necesitas ganas de construir.', color: 'bg-magenta' },
  { title: 'Forma equipo', text: 'Conoce a personas con perfiles complementarios al tuyo.', color: 'bg-amarillo' },
  { title: 'Elige un reto', text: 'Escoge el desafío que más te motive entre las categorías.', color: 'bg-cian' },
  { title: 'Construye', text: 'Desarrolla tu prototipo acompañado por mentores y expertos.', color: 'bg-lima' },
  { title: 'Presenta', text: 'Comparte tu solución ante el jurado y la comunidad.', color: 'bg-violeta' },
]

export function HowItWorks() {
  return (
    <section
      id="funcionamiento"
      aria-labelledby="how-title"
      className="mx-auto max-w-[1440px] border-t border-luz/10 px-4 py-24 md:px-8 md:py-32"
    >
      <SectionHeading
        id="how-title"
        kicker="Funcionamiento"
        title="Cinco pasos, de la idea a la demo."
        intro="Un formato pensado para que cualquier persona pueda participar, aprender y llevarse algo construido."

      />

      <Reveal as="ol" className="relative mt-16 grid gap-10 md:mt-24 md:grid-cols-5 md:gap-6">
        <svg
          aria-hidden="true"
          viewBox="0 0 1000 60"
          preserveAspectRatio="none"
          className="pointer-events-none absolute left-0 top-6 hidden h-12 w-full md:block"
        >
          <path
            d="M20 30 C 120 -10, 220 70, 320 30 S 520 -10, 620 30 S 820 70, 980 30"
            fill="none"
            stroke="var(--noche)"
            strokeOpacity="0.2"
            strokeWidth="1.5"
            strokeDasharray="4 6"
          />
        </svg>
        {STEPS.map((s, i) => (
          <li
            key={s.title}
            className="reveal-up group relative flex gap-5 md:flex-col"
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
