import { publicAsset } from '@/lib/public-asset'
import Image from 'next/image'
import type { CSSProperties } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from './reveal'

const DETAILS = [
  { label: 'Fecha', value: 'Por anunciar' },
  { label: 'Sede', value: 'León · por confirmar' },
  { label: 'Duración', value: 'Por confirmar' },
  { label: 'Plazas', value: 'Por confirmar' },
  { label: 'Inscripción', value: 'Próximamente' },
]

export function NextEdition() {
  return (
    <section id="edicion" aria-labelledby="edition-title" className="mx-auto max-w-[1440px] px-4 py-24 md:px-8 md:py-36">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <Reveal className="relative lg:col-span-6">
          <div className="mask-circle relative aspect-[5/4] overflow-hidden bg-amarillo">
            <div data-parallax="-0.04" className="absolute -inset-8">
              <Image
                src={publicAsset('/images/vidriera-natural/san-isidoro.png')}
                alt="Basílica de San Isidoro de León"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </Reveal>

        <Reveal className="flex flex-col justify-center gap-8 lg:col-span-5 lg:col-start-8">
          <p className="reveal-up inline-flex w-fit items-center gap-2 border border-lima px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-cian">
            <span aria-hidden="true" className="size-2 animate-pulse rounded-full bg-lima" />
            Próxima edición · en preparación
          </p>
          <h2
            id="edition-title"
            className="reveal-up font-display text-4xl font-extrabold leading-[0.95] tracking-tight text-balance md:text-6xl"
            style={{ ['--d' as string]: 1 } as CSSProperties}
          >
            La próxima edición se está construyendo, pieza a pieza.
          </h2>
          <dl className="reveal-up flex flex-col" style={{ ['--d' as string]: 2 } as CSSProperties}>
            {DETAILS.map((d) => (
              <div key={d.label} className="flex items-baseline justify-between gap-6 border-b border-luz/15 py-4">
                <dt className="text-sm font-semibold uppercase tracking-[0.16em] text-luz/60">{d.label}</dt>
                <dd className="font-display text-xl font-bold md:text-2xl">{d.value}</dd>
              </div>
            ))}
          </dl>
          <a
            href="#contacto"
            className="reveal-up group inline-flex w-fit items-center gap-2 text-base font-semibold text-magenta"
            style={{ ['--d' as string]: 3 } as CSSProperties}
          >
            <span className="border-b-2 border-current pb-0.5">Avísame cuando abra la inscripción</span>
            <ArrowUpRight
              className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
