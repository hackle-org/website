'use client'

import Image from 'next/image'
import { useRef, type CSSProperties, type PointerEvent } from 'react'
import { ArrowDownRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Reveal } from './reveal'

function Tile({
  className,
  children,
  delay = 0,
  mask = 'arch',
}: {
  className?: string
  children: React.ReactNode
  delay?: number
  mask?: 'arch' | 'circle'
}) {
  return (
    <Reveal className={cn('relative overflow-hidden', className)} threshold={0.05}>
      <div
        className={cn('h-full w-full', mask === 'arch' ? 'mask-arch' : 'mask-circle')}
        style={{ ['--d' as string]: delay } as CSSProperties}
      >
        {children}
      </div>
    </Reveal>
  )
}

function Illustration({ src, alt, depth = 1, className }: { src: string; alt: string; depth?: number; className?: string }) {
  return (
    <div
      className="absolute -inset-3 transition-transform duration-700 ease-out"
      style={{
        transform: `translate3d(calc(var(--mx, 0) * ${8 * depth}px), calc(var(--my, 0) * ${8 * depth}px), 0)`,
      }}
    >
      <Image src={src} alt={alt} fill priority sizes="(min-width: 1024px) 40vw, 100vw" className={cn('object-cover', className)} />
    </div>
  )
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    ref.current.style.setProperty('--mx', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3))
    ref.current.style.setProperty('--my', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3))
  }

  return (
    <section
      id="inicio"
      ref={ref}
      onPointerMove={onMove}
      aria-labelledby="hero-title"
      className="mx-auto max-w-[1440px] px-3 pb-3 pt-20 md:px-6 md:pt-24"
    >
      <div className="grid grid-cols-2 gap-2 md:gap-3 lg:h-[max(760px,calc(100svh-7rem))] lg:grid-cols-12 lg:grid-rows-6">
        {/* Title */}
        <Reveal className="col-span-2 flex flex-col justify-between gap-8 px-2 py-6 md:px-4 lg:col-span-7 lg:row-span-3 lg:py-4">
          <div className="reveal-up flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold uppercase tracking-[0.22em] text-luz/70">
            <span>León · España</span>
            <span aria-hidden="true" className="h-px w-10 bg-plomo/30" />
            <span>Próxima edición · fecha por anunciar</span>
          </div>
          <h1 id="hero-title" className="font-display font-extrabold leading-[0.78] tracking-[-0.045em]">
            <span className="mask-circle block text-[clamp(5rem,13.5vw,13.5rem)]" style={{ ['--d' as string]: 1 } as CSSProperties}>
              Hack<span className="text-magenta">LE</span>
            </span>
            <span className="sr-only">Ideas en marcha. Hackathon, comunidad, futuro.</span>
          </h1>
          <div
            className="reveal-up flex flex-col gap-5 md:flex-row md:items-end md:justify-between"
            style={{ ['--d' as string]: 3 } as CSSProperties}
          >
            <p className="max-w-sm text-base leading-relaxed text-pretty text-luz/80 md:text-lg">
              El hackathon y la comunidad tecnológica de León. Conectamos talento, tecnología, innovación y empresas.
            </p>
            <div className="flex flex-wrap gap-2">
              <a
                href="#participa"
                className="inline-flex items-center gap-2 bg-magenta px-5 py-3 text-sm font-semibold text-noche transition-colors hover:bg-violeta"
              >
                Quiero participar
                <ArrowDownRight className="size-4" aria-hidden="true" />
              </a>
              <a
                href="#hackathon"
                className="inline-flex items-center border border-luz/25 px-5 py-3 text-sm font-semibold transition-colors hover:border-luz hover:bg-plomo hover:text-luz"
              >
                Descubre HackLE
              </a>
            </div>
          </div>
        </Reveal>

        {/* Cathedral */}
        <Tile className="col-span-2 aspect-[4/3] bg-cian lg:col-span-5 lg:col-start-8 lg:row-span-4 lg:row-start-1 lg:aspect-auto" delay={2}>
          <Illustration
            src="/images/vidriera-natural/catedral.png"
            alt="Fachada de la Catedral de León con su rosetón"
            depth={1.2}
          />
        </Tile>

        {/* Ideas en marcha */}
        <Tile className="col-span-1 aspect-square bg-amarillo lg:col-span-4 lg:col-start-1 lg:row-span-2 lg:row-start-4 lg:aspect-auto" delay={3} mask="circle">
          <div className="flex h-full flex-col justify-between p-4 md:p-6">
            <span aria-hidden="true" className="flex gap-1.5">
              <span className="size-3 rounded-full bg-magenta" />
              <span className="size-3 rounded-full bg-violeta" />
              <span className="h-3 w-6 rounded-t-full bg-noche" />
            </span>
            <p className="font-display text-[clamp(2rem,6vw,4.5rem)] font-extrabold leading-[0.88] tracking-tight text-noche lg:text-[clamp(2.5rem,4.4vw,4.75rem)]">
              Ideas
              <br />
              en marcha
            </p>
          </div>
        </Tile>

        {/* Rosette */}
        <Tile className="col-span-1 aspect-square bg-noche lg:col-span-3 lg:col-start-5 lg:row-span-3 lg:row-start-4 lg:aspect-auto" delay={4} mask="circle">
          <div className="relative flex h-full w-full items-center justify-center p-3 md:p-6">
            <div className="spin-slow relative aspect-square h-full max-h-full max-w-full">
              <Image
                src="/images/hackle-logo.png"
                alt="Logotipo de HackLE: un rosetón de vidriera de colores"
                fill
                priority
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-contain"
              />
            </div>
          </div>
        </Tile>

        {/* Casa Botines */}
        <Tile className="col-span-1 aspect-[3/4] bg-violeta lg:col-span-2 lg:col-start-8 lg:row-span-2 lg:row-start-5 lg:aspect-auto" delay={5}>
          <Illustration src="/images/vidriera-natural/botines.png" alt="Casa Botines de Gaudí en León" depth={0.8} />
        </Tile>

        {/* Mountains */}
        <Tile className="col-span-1 aspect-[3/4] bg-cian lg:col-span-3 lg:col-start-10 lg:row-span-2 lg:row-start-5 lg:aspect-auto" delay={6}>
          <Illustration src="/images/vidriera-natural/montanas.png" alt="Montañas de la provincia de León" depth={0.6} />
        </Tile>

        {/* Tagline */}
        <Tile className="col-span-2 bg-plomo lg:col-span-4 lg:col-start-1 lg:row-start-6" delay={5} mask="circle">
          <p className="flex h-full flex-wrap items-center gap-x-3 gap-y-1 px-4 py-5 font-display text-2xl font-bold tracking-tight text-luz md:px-6 md:text-3xl lg:text-[clamp(1.25rem,2vw,2rem)]">
            <span>Hackathon</span>
            <span aria-hidden="true" className="size-2 rounded-full bg-amarillo" />
            <span>Comunidad</span>
            <span aria-hidden="true" className="size-2 rounded-full bg-cian" />
            <span>Futuro</span>
          </p>
        </Tile>
      </div>
    </section>
  )
}
