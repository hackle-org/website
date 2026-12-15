import { publicAsset } from '@/lib/public-asset'
import { Icon } from './icon'
import Image from 'next/image'
import Link from 'next/link'
import type { CSSProperties } from 'react'
import { Divider } from './divider'
import { Reveal } from './reveal'

export function About() {
  return (
    <section id="hackathon" aria-labelledby="about-title" className="mx-auto max-w-[1440px] px-4 py-24 md:px-8 md:py-36">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
        <Reveal className="flex flex-col gap-10 lg:col-span-7">
          <p className="reveal-up flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-magenta">
            <span aria-hidden="true" className="inline-block size-2.5 rotate-45 bg-current" />
            ¿Quiénes somos?
          </p>
          <h2
            id="about-title"
            className="reveal-up font-display text-4xl font-extrabold leading-[0.98] tracking-tight text-balance md:text-6xl lg:text-[5.25rem]"
            style={{ ['--d' as string]: 1 } as CSSProperties}
          >
            Un hackathon para convertir ideas en prototipos.{' '}
            <span className="text-cian/45">Una comunidad para que sigan creciendo.</span>
          </h2>
          <div
            className="reveal-up grid gap-6 text-base leading-relaxed text-luz/80 md:grid-cols-2 md:text-lg"
            style={{ ['--d' as string]: 2 } as CSSProperties}
          >
            <p className="text-pretty">
              HackLE nace en León con una idea sencilla: reunir a personas con talento, curiosidad y ganas de construir,
              y darles el espacio, el tiempo y el acompañamiento para hacerlo juntas.
            </p>
            <p className="text-pretty">
              Durante el hackathon, equipos multidisciplinares trabajan sobre retos reales junto a mentores,
              empresas e instituciones.
            </p>
          </div>
          <div className="reveal-up" style={{ ['--d' as string]: 3 } as CSSProperties}>
            <Link
              href="/manifiesto"
              className="inline-flex items-center gap-2 border border-luz/25 px-5 py-3 text-sm font-semibold transition-colors hover:border-amarillo hover:text-amarillo focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amarillo"
            >
              Leer el manifiesto
              <Icon name="ArrowRight" className="size-4" />
            </Link>
          </div>
        </Reveal>

        <Reveal className="relative lg:col-span-5 lg:pt-16">
          <div className="mask-arch relative aspect-[4/5] overflow-hidden rounded-t-full bg-magenta">
            <div data-parallax="-0.05" className="absolute -inset-8">
              <Image
                src={publicAsset('/images/vidriera-natural/colaboracion.png')}
                alt="Equipo diverso colaborando alrededor de una mesa con portátiles y bocetos"
                fill
                sizes="(min-width: 1024px) 36vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
          <div
            aria-hidden="true"
            className="absolute -bottom-6 -left-6 hidden size-24 rounded-full bg-amarillo md:block"
            data-parallax="0.08"
          />
        </Reveal>
      </div>
    </section>
  )
}

const PILLARS = [
  {
    title: 'Misión',
    shape: 'arch',
    text: 'Impulsar el talento tecnológico de León creando espacios donde aprender, colaborar y transformar ideas en soluciones con impacto.',
  },
  {
    title: 'Visión',
    shape: 'half',
    text: 'Que León sea un punto de encuentro reconocido para la innovación, donde el talento local crezca sin tener que marcharse.',
  },
  {
    title: 'Objetivos',
    shape: 'circle',
    list: [
      'Conectar talento, empresas e instituciones.',
      'Fomentar proyectos con impacto en el territorio.',
      'Acompañar a las ideas más allá del evento.',
      'Construir una comunidad abierta y diversa.',
    ],
  },
] as const

function PillarGlyph({ shape }: { shape: 'circle' | 'arch' | 'half' }) {
  if (shape === 'circle') return <span aria-hidden="true" className="block size-10 rounded-full bg-amarillo" />
  if (shape === 'arch') return <span aria-hidden="true" className="block h-12 w-9 rounded-t-full bg-magenta" />
  return <span aria-hidden="true" className="block h-5 w-10 rounded-t-full bg-cian" />
}

export function Mission() {
  return (
    <div className="relative">
      <Divider shape="arcos" className="text-plomo" />
      <section id="mision" aria-labelledby="mission-title" className="relative overflow-hidden bg-plomo text-luz">
        <div
          aria-hidden="true"
          data-parallax="0.06"
          className="pointer-events-none absolute -right-40 top-10 w-[34rem] opacity-25 mix-blend-lighten md:-right-24 md:w-[44rem]"
        >
          <Reveal className="aspect-square" threshold={0.1}>
            <Image
              src={publicAsset('/images/hackle-logo.png')}
              alt=""
              width={1495}
              height={1495}
              className="mission-rosette h-full w-full rounded-full object-contain"
              style={{ rotate: 'calc(var(--scroll, 0) * 0.04deg)' }}
            />
          </Reveal>
        </div>
        <div className="relative mx-auto max-w-[1440px] px-4 py-24 md:px-8 md:py-32">
          <Reveal className="flex max-w-3xl flex-col gap-5">
            <p className="reveal-up flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-amarillo">
              <span aria-hidden="true" className="inline-block size-2.5 rotate-45 bg-current" />
              Por qué existimos
            </p>
            <h2
              id="mission-title"
              className="reveal-up font-display text-4xl font-extrabold leading-[0.95] tracking-tight text-balance md:text-6xl lg:text-7xl"
              style={{ ['--d' as string]: 1 } as CSSProperties}
            >
              La luz entra por muchos fragmentos.
            </h2>
            <p className="reveal-up max-w-xl text-base leading-relaxed text-luz/80 md:text-lg" style={{ ['--d' as string]: 2 } as CSSProperties}>
              Como en una vidriera, cada persona aporta un color distinto. HackLE es la estructura que los une.
            </p>
          </Reveal>

          <Reveal className="mt-20 grid gap-12 md:grid-cols-3 md:gap-0">
            {PILLARS.map((p, i) => (
              <article
                key={p.title}
                className="reveal-up flex flex-col gap-6 md:border-l md:border-luz/20 md:px-8 md:first:border-l-0 md:first:pl-0"
                style={{ ['--d' as string]: i + 1 } as CSSProperties}
              >
                <div className="flex h-12 items-end">
                  <PillarGlyph shape={p.shape} />
                </div>
                <h3 className="font-display text-3xl font-bold tracking-tight">{p.title}</h3>
                {'text' in p ? (
                  <p className="leading-relaxed text-luz/80 text-pretty">{p.text}</p>
                ) : (
                  <ul className="flex flex-col gap-3">
                    {p.list.map((item) => (
                      <li key={item} className="flex gap-3 leading-relaxed text-luz/80">
                        <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-cian" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </Reveal>
        </div>
      </section>
    </div>
  )
}
