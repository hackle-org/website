import { publicAsset } from '@/lib/public-asset'
import type { CSSProperties } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { GLASS } from '@/lib/geometry'
import { GlassMotif } from './glass-motif'
import { PartnerRosette, type Partner } from './partner-rosette'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const PRIZE_TYPES = ['Mejor proyecto', 'Premios por reto', 'Impacto en el territorio', 'Reconocimiento del público']

export function Prizes() {
  return (
    <section id="premios" aria-labelledby="premios-title" className="mx-auto max-w-[1440px] px-4 py-24 md:px-8 md:py-36">
      <div className="grid items-center gap-14 lg:grid-cols-12">
        <div className="group relative mx-auto aspect-square w-full max-w-md lg:col-span-5">
          <GlassMotif
            variant="rosa"
            palette={['magenta', 'amarillo', 'violeta', 'cian', 'lima']}
            className="h-full w-full"
          />
        </div>
        <div className="flex flex-col gap-10 lg:col-span-6 lg:col-start-7">
          <SectionHeading
            id="premios-title"
            kicker="Premios y reconocimientos"
            title="Premios por anunciar."
            intro="Estamos definiendo los premios junto a las entidades colaboradoras. Este es el tipo de reconocimientos que buscamos:"
          />
          <Reveal as="ul" className="grid gap-2 sm:grid-cols-2">
            {PRIZE_TYPES.map((p, i) => (
              <li
                key={p}
                className="reveal-up flex items-center gap-3 border border-luz/15 px-4 py-4 font-display text-lg font-bold"
                style={{ ['--d' as string]: i } as CSSProperties}
              >
                <span aria-hidden="true" className="size-3 rounded-full bg-amarillo" />
                {p}
              </li>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}

const COLLABORATORS: Partner[] = [
  {
    name: 'EIIIA · Universidad de León',
    href: 'https://ingenierias.unileon.es/',
    logo: publicAsset('/logos/colaboradores/eiiia-ule-ingenierias-blanco.png'),
    color: 'cian',
  },
  {
    name: 'Universidad de León',
    href: 'https://www.unileon.es/',
    logo: publicAsset('/logos/colaboradores/universidad-de-leon-blanco.png'),
    color: 'violeta',
  },
  {
    name: 'ADS · Asociación de Desarrollo Software',
    href: 'https://www.linkedin.com/company/ads-ule/home/',
    logo: publicAsset('/logos/colaboradores/ads.png'),
    color: 'magenta',
    plate: 'circle',
  },
  {
    name: 'Código Activo',
    href: 'https://www.codigoactivo.es/',
    logo: publicAsset('/logos/colaboradores/cropped-CODIGO-ACTIVO2-COLOR.png'),
    color: 'amarillo',
    plate: 'rectangle',
  },
  {
    name: 'INCIBE',
    href: 'https://www.incibe.es/',
    logo: publicAsset('/logos/colaboradores/incibe.png'),
    color: 'lima',
    whiteLettering: true,
  },
]

const SPONSORS: Partner[] = []

function PartnerNames({ partners }: { partners: Partner[] }) {
  return (
    <ul className="mt-3 space-y-2" role="list">
      {partners.map((partner) => (
        <li key={partner.name}>
          <a
            href={partner.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-baseline gap-2.5 rounded-sm text-sm text-luz/80 underline-offset-4 hover:text-luz hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cian"
          >
            <span aria-hidden="true" className="size-1.5 shrink-0 self-center rounded-full" style={{ backgroundColor: GLASS[partner.color] }} />
            {partner.name}
          </a>
        </li>
      ))}
    </ul>
  )
}

export function Sponsors() {
  return (
    <section
      aria-labelledby="sponsors-title"
      className="mx-auto max-w-[1440px] border-t border-luz/10 px-4 py-24 md:px-8 md:py-32"
    >
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          id="sponsors-title"
          kicker="Aliados de HackLE"
          kickerClassName="text-lima"
          title="Construyamos León juntos."
          className="max-w-3xl"
        />
        <a
          href="#contacto"
          className="group inline-flex w-fit shrink-0 items-center gap-2 border border-luz px-6 py-3.5 text-sm font-semibold transition-colors hover:bg-plomo hover:text-luz"
        >
          Quiero colaborar
          <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
        </a>
      </div>

      <div className="mt-10 grid items-center gap-8 lg:mt-14 lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)] lg:gap-16">
        <PartnerRosette collaborators={COLLABORATORS} sponsors={SPONSORS} />

        <div className="mx-auto w-full max-w-xl divide-y divide-luz/15">
          <section id="organizadores" aria-labelledby="organizers-title" className="py-5">
            <h3 id="organizers-title" className="font-display text-2xl font-bold tracking-tight">Organizadores</h3>
            <a href="#equipo" className="mt-2 inline-flex items-center gap-2 text-sm text-luz/80 underline-offset-4 hover:text-luz hover:underline">
              Equipo HackLE <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </a>
          </section>
          <section id="colaboradores" aria-labelledby="collaborators-title" className="py-5">
            <h3 id="collaborators-title" className="font-display text-2xl font-bold tracking-tight">Colaboradores</h3>
            <PartnerNames partners={COLLABORATORS} />
          </section>
          <section id="patrocinadores" aria-labelledby="sponsors-ring-title" className="py-5">
            <h3 id="sponsors-ring-title" className="font-display text-2xl font-bold tracking-tight">Patrocinadores</h3>
            {SPONSORS.length > 0 ? (
              <PartnerNames partners={SPONSORS} />
            ) : (
              <>
                <p className="mt-2 text-sm text-luz/65">Por anunciar.</p>
                <a href="#contacto" className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-lima underline-offset-4 hover:underline">
                  Patrocina HackLE <ArrowUpRight aria-hidden="true" className="size-3.5" />
                </a>
              </>
            )}
          </section>
        </div>
      </div>
    </section>
  )
}
