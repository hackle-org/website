'use client'

import { useTranslations } from 'next-intl'
import Link from 'next/link'
import { TEAM_HREF } from './community'
import Image from 'next/image'
import { publicAsset } from '@/lib/public-asset'
import { cn } from '@/lib/utils'
import { Icon } from './icon'
import { GLASS } from '@/lib/geometry'
import { PartnerRosette, type Partner } from './partner-rosette'
import { SectionHeading } from './section-heading'

const COLLABORATORS = [
  {
    name: 'EIIIA · Universidad de León',
    href: 'https://ingenierias.unileon.es/',
    logo: publicAsset('/logos/colaboradores/eiiia-ule-ingenierias-blanco.png'),
  },
  {
    name: 'Universidad de León',
    href: 'https://www.unileon.es/',
    logo: publicAsset('/logos/colaboradores/universidad-de-leon-blanco.png'),
  },
  {
    name: 'INCIBE',
    href: 'https://www.incibe.es/',
    logo: publicAsset('/logos/colaboradores/incibe.png'),
    whiteLettering: true,
  },
  {
    name: 'Código Activo',
    href: 'https://www.codigoactivo.es/',
    logo: publicAsset('/logos/colaboradores/cropped-CODIGO-ACTIVO2-COLOR.png'),
  },
  {
    name: 'ADS · Asociación de Desarrollo Software',
    href: 'https://www.linkedin.com/company/ads-ule/home/',
    logo: publicAsset('/logos/colaboradores/ads.png'),
    round: true,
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
  const t = useTranslations('sponsors')
  return (
    <section
      id="patrocinadores"
      aria-labelledby="sponsors-title"
      className="mx-auto max-w-[1440px] scroll-mt-[-7.2rem] border-t border-luz/10 section-space"
    >
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          id="sponsors-title"
          title={t('heading')}
          className="max-w-3xl"
        />
        <Link
          href="/patrocinio"
          className="group inline-flex w-fit shrink-0 items-center gap-2 border border-luz px-6 py-3.5 text-sm font-semibold transition-colors hover:bg-plomo hover:text-luz"
        >
          {t('collaborate')}
          <Icon name="ArrowUpRight" className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>

      <div className="mt-10 grid items-center gap-8 lg:mt-14 lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)] lg:gap-16">
        <PartnerRosette partners={SPONSORS} />

        <div className="mx-auto w-full max-w-xl divide-y divide-luz/15">
          <section id="organizadores" aria-labelledby="organizers-title" className="py-5">
            <h3 id="organizers-title" className="font-display text-2xl font-bold tracking-tight">{t('organisers')}</h3>
            <Link prefetch={false} href={TEAM_HREF} className="mt-2 inline-flex items-center gap-2 text-sm text-luz/80 underline-offset-4 hover:text-luz hover:underline">
              {t('team')} <Icon name="ArrowUpRight" className="size-3.5" />
            </Link>
          </section>
          <section aria-labelledby="sponsors-ring-title" className="py-5">
            <h3 id="sponsors-ring-title" className="font-display text-2xl font-bold tracking-tight">{t('sponsors')}</h3>
            {SPONSORS.length > 0 ? (
              <PartnerNames partners={SPONSORS} />
            ) : (
              <>
                <p className="mt-2 text-sm text-luz/65">{t('pending')}</p>
                <Link prefetch={false} href="/patrocinio" className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-lima underline-offset-4 hover:underline">
                  {t('sponsor')} <Icon name="ArrowUpRight" className="size-3.5" />
                </Link>
              </>
            )}
          </section>
        </div>
      </div>

      <section id="colaboradores" aria-labelledby="collaborators-title" className="mt-12 border-t border-luz/15 pt-10 md:mt-16">
        <h3 id="collaborators-title" className="text-center text-sm font-bold uppercase tracking-[0.18em]">
          {t('partners')}
        </h3>
        <ul className="mt-8 grid grid-cols-2 items-center justify-items-center gap-8 md:grid-cols-5" role="list">
          {COLLABORATORS.map(({ name, href, logo, whiteLettering, round }) => (
            <li key={name} className="w-full max-w-52 max-md:last:odd:col-span-2">
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  'relative block h-20 transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cian md:h-28',
                  round && 'mx-auto aspect-square overflow-hidden rounded-full bg-black',
                )}
              >
                <Image
                  src={logo}
                  alt={name}
                  fill
                  unoptimized
                  className={whiteLettering ? 'object-contain brightness-200 saturate-170' : 'object-contain'}
                />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </section>
  )
}
