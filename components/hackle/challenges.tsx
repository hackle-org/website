import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import type { GlassColor } from '@/lib/geometry'
import { Divider } from './divider'
import { GlassMotif, type MotifVariant } from './glass-motif'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const RETOS: {
  title: string
  text: string
  variant: MotifVariant
  palette: GlassColor[]
  bg: string
  fg: string
  span: string
}[] = [
  {
    title: 'IA y datos',
    text: 'Modelos, análisis y herramientas que ayuden a tomar mejores decisiones.',
    variant: 'rosa',
    palette: ['magenta', 'amarillo', 'cian', 'lima'],
    bg: 'bg-violeta',
    fg: 'text-luz',
    span: 'lg:col-span-5 lg:row-span-2',
  },
  {
    title: 'Territorio y sostenibilidad',
    text: 'Soluciones para el medio rural, la energía y el cuidado del entorno.',
    variant: 'ondas',
    palette: ['lima', 'violeta', 'cian', 'luz', 'amarillo'],
    bg: 'bg-cian',
    fg: 'text-noche',
    span: 'lg:col-span-4',
  },
  {
    title: 'Patrimonio y cultura',
    text: 'Nuevas formas de vivir, conservar y compartir el patrimonio leonés.',
    variant: 'lancetas',
    palette: ['amarillo', 'cian', 'luz', 'lima'],
    bg: 'bg-magenta',
    fg: 'text-noche',
    span: 'lg:col-span-3 lg:row-span-2',
  },
  {
    title: 'Salud y bienestar',
    text: 'Tecnología al servicio de las personas y de su calidad de vida.',
    variant: 'semicirculos',
    palette: ['magenta', 'violeta', 'luz', 'lima'],
    bg: 'bg-amarillo',
    fg: 'text-noche',
    span: 'lg:col-span-4',
  },
  {
    title: 'Ciudad y movilidad',
    text: 'Servicios urbanos más accesibles, conectados y eficientes.',
    variant: 'triangulos',
    palette: ['amarillo', 'magenta', 'cian', 'luz', 'violeta'],
    bg: 'bg-lima',
    fg: 'text-noche',
    span: 'lg:col-span-6',
  },
  {
    title: 'Industria y agroalimentación',
    text: 'Digitalización de los sectores que mueven la economía de la provincia.',
    variant: 'ojiva',
    palette: ['violeta', 'amarillo', 'magenta', 'cian'],
    bg: 'bg-noche',
    fg: 'text-luz',
    span: 'lg:col-span-6',
  },
]

export function Challenges() {
  return (
    <div>
      <Divider shape="semicirculos" className="text-plomo" />
      <section id="retos" aria-labelledby="retos-title" className="bg-plomo text-luz">
        <div className="mx-auto max-w-[1440px] px-4 py-24 md:px-8 md:py-32">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              id="retos-title"
              kicker="Categorías y retos"
              kickerClassName="text-amarillo"
              title="Seis vidrieras, seis retos."
              className="max-w-3xl"
            />
            <p className="max-w-xs text-sm leading-relaxed text-luz/60">
              Categorías orientativas. Los retos definitivos se anunciarán junto a las entidades colaboradoras.
            </p>
          </div>

          <Reveal className="mt-14 grid grid-cols-1 gap-2 md:grid-cols-2 md:gap-3 lg:auto-rows-[minmax(15rem,auto)] lg:grid-cols-12">
            {RETOS.map((r, i) => (
              <article
                key={r.title}
                tabIndex={0}
                className={cn(
                  'reveal-up group relative flex min-h-80 flex-col justify-between gap-6 overflow-hidden p-6 outline-none focus-visible:ring-2 focus-visible:ring-amarillo md:p-8',
                  r.bg,
                  r.fg,
                  r.span,
                )}
                style={{ ['--d' as string]: i } as CSSProperties}
              >
                <GlassMotif
                  variant={r.variant}
                  palette={r.palette}
                  className="pointer-events-none absolute -right-8 -top-8 size-52 md:size-64"
                />
                <span aria-hidden="true" className="relative font-display text-sm font-bold opacity-60">
                  Reto
                </span>
                <div className="relative flex max-w-sm flex-col gap-3">
                  <h3 className="font-display text-3xl font-bold leading-none tracking-tight text-balance md:text-4xl">
                    {r.title}
                  </h3>
                  <p className="leading-relaxed opacity-80 text-pretty">{r.text}</p>
                </div>
              </article>
            ))}
          </Reveal>
        </div>
      </section>
    </div>
  )
}
