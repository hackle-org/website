import { publicAsset } from '@/lib/public-asset'
import Image from 'next/image'
import Link from 'next/link'
import type { CSSProperties } from 'react'
import { Divider } from './divider'
import { Reveal } from './reveal'

export function About() {
  return (
    <section id="hackathon" aria-labelledby="about-title" className="bg-noche text-luz">
      <div className="mx-auto grid max-w-[1320px] items-center gap-y-10 px-[clamp(1rem,3vw,2rem)] py-[clamp(3rem,6vw,6rem)] lg:grid-cols-[48%_1fr] lg:gap-x-[3%]">
        <Reveal className="order-last mx-auto w-full max-w-sm lg:order-first lg:max-w-none">
          <figure className="reveal-up relative mx-auto max-w-[29rem]">
            <Image
              src={publicAsset('/images/leon-map.webp')}
              alt="Plano de León con la sede de HackLE señalada en la EIIIA de la Universidad de León, Campus de Vegazana"
              width={1230}
              height={1500}
              sizes="(min-width: 1024px) 464px, min(94vw, 384px)"
              className="h-auto w-full"
            />
            <svg aria-hidden="true" viewBox="0 0 820 1000" className="absolute inset-0 w-full font-display">
              <path d="M558 293L636 215H786" fill="none" stroke="var(--noche)" strokeWidth="9" />
              <path d="M558 293L636 215H786" fill="none" stroke="currentColor" strokeWidth="3" />
              <text x="711" y="200" textAnchor="middle" fontSize="34" letterSpacing="3" fontWeight="800" fill="currentColor">EIIIA</text>
              <circle cx="558" cy="293" r="17" className="fill-noche stroke-luz" strokeWidth="4" />
              <circle cx="558" cy="293" r="8" className="fill-amarillo" />
            </svg>
            <figcaption className="absolute bottom-1 left-0 text-[11px] text-luz/70">
              <a href="https://www.openstreetmap.org/copyright" className="underline underline-offset-4 hover:text-cian">
                © OpenStreetMap contributors
              </a>
            </figcaption>
          </figure>
        </Reveal>

        <Reveal className="mx-auto w-full max-w-xl lg:max-w-none">
          <h2 id="about-title" className="reveal-up mt-0 font-display text-[clamp(2rem,5.1vw,4.25rem)] font-extrabold leading-none tracking-tight">
            ¿Qué es Hack<span className="text-amarillo">LE</span>?
          </h2>
          <p className="reveal-up mt-7 text-lg leading-relaxed text-pretty md:text-xl">
            HackLE es un hackathon de código abierto organizado por dos estudiantes. Forma equipo con
            personas de distintas disciplinas o trae tu equipo. Juntos elegiréis un reto y
            convertiréis vuestra idea en un prototipo.
          </p>
          <p className="reveal-up mt-5 leading-relaxed text-pretty text-luz/75 md:text-lg">
            ¿Es tu primer hackathon? Los mentores os ayudarán a dar los primeros pasos,
            probar ideas y preparar la demo de vuestro proyecto.
          </p>
          <div className="reveal-up mt-9 flex flex-wrap items-center gap-x-8 gap-y-5 text-sm font-bold">
            <a
              href="#participa"
              className="inline-flex items-center gap-4 bg-amarillo px-6 py-3 text-noche transition-colors hover:bg-luz focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amarillo"
            >
              Participa <span aria-hidden="true" className="text-lg">↘</span>
            </a>
            <Link
              href="/manifiesto"
              className="border-b border-cian py-2 transition-colors hover:text-cian focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cian"
            >
              Leer el manifiesto <span aria-hidden="true" className="ml-2">→</span>
            </Link>
          </div>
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
        <div className="relative mx-auto max-w-[1440px] section-space">
          <Reveal className="flex max-w-3xl flex-col gap-5">
            <h2
              id="mission-title"
              className="reveal-up font-display text-[clamp(2rem,5.1vw,4.25rem)] font-extrabold leading-[1.02] tracking-tight text-balance"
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
