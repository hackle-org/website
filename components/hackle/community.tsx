import { publicAsset } from '@/lib/public-asset'
import Image from 'next/image'
import type { CSSProperties } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Divider } from './divider'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const ACTIVITIES = ['Encuentros', 'Talleres', 'Mentorías', 'Charlas', 'Proyectos abiertos']

export function Community() {
  return (
    <div>
      <Divider shape="arcos" className="text-plomo" />
      <section id="comunidad" aria-labelledby="comunidad-title" className="overflow-hidden bg-plomo text-luz">
        <div className="mx-auto grid max-w-[1440px] gap-14 px-4 py-24 md:px-8 md:py-32 lg:grid-cols-12 lg:items-center">
          <div className="flex flex-col gap-10 lg:col-span-6">
            <SectionHeading
              id="comunidad-title"
              kicker="Comunidad"
              kickerClassName="text-amarillo"
              title="El hackathon dura un fin de semana. La comunidad, todo el año."
              intro="HackLE es también una comunidad abierta para quienes quieren aprender, compartir y crear tecnología desde León."
            />
            <Reveal as="ul" className="flex flex-wrap gap-2">
              {ACTIVITIES.map((a, i) => (
                <li
                  key={a}
                  className="reveal-up rounded-full border border-luz/40 px-4 py-2 text-sm font-semibold transition-colors hover:bg-noche hover:text-magenta"
                  style={{ ['--d' as string]: i } as CSSProperties}
                >
                  {a}
                </li>
              ))}
            </Reveal>
            <a
              href="#contacto"
              className="group inline-flex w-fit items-center gap-2 bg-noche px-6 py-3.5 text-sm font-semibold text-magenta transition-colors hover:bg-amarillo hover:text-noche"
            >
              Únete a la comunidad
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          </div>
          <Reveal className="relative lg:col-span-5 lg:col-start-8">
            <div className="mask-circle relative aspect-square overflow-hidden rounded-full">
              <div data-parallax="-0.05" className="absolute -inset-8">
                <Image
                  src={publicAsset('/images/vidriera-natural/colaboracion.png')}
                  alt="Personas de la comunidad trabajando juntas"
                  fill
                  sizes="(min-width: 1024px) 36vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}

const ROLES = [
  { name: 'Organización', color: 'bg-violeta', shape: 'rounded-t-full' },
  { name: 'Mentoría', color: 'bg-amarillo', shape: 'rounded-full' },
  { name: 'Voluntariado', color: 'bg-lima', shape: 'rounded-b-full' },
  { name: 'Jurado', color: 'bg-magenta', shape: 'rounded-tr-full' },
]

export function Team() {
  return (
    <section id="equipo" aria-labelledby="equipo-title" className="mx-auto max-w-[1440px] px-4 py-24 md:px-8 md:py-36">
      <SectionHeading
        id="equipo-title"
        kicker="Equipo organizador"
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
