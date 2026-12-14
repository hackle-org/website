import { publicAsset } from '@/lib/public-asset'
import Image from 'next/image'
import type { CSSProperties } from 'react'
import { ArrowDownRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Reveal } from './reveal'

function Tile({
  className,
  children,
  delay = 0,
}: {
  className?: string
  children: React.ReactNode
  delay?: number
}) {
  return (
    <Reveal className={cn('relative overflow-hidden', className)} threshold={0.05}>
      <div
        className="mask-circle h-full w-full"
        style={{ ['--d' as string]: delay } as CSSProperties}
      >
        {children}
      </div>
    </Reveal>
  )
}

function Illustration({ src, alt, className }: { src: string; alt: string; className: string }) {
  return (
    <div className={cn('relative overflow-hidden', className)}>
      <div className="absolute -inset-3">
        <Image src={src} alt={alt} fill priority sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
      </div>
    </div>
  )
}

export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="mx-auto max-w-[1440px] px-3 pb-3 pt-20 md:px-6 md:pt-24"
    >
      <div className="grid grid-cols-2 gap-2 md:gap-3 lg:h-[max(760px,calc(100svh-7rem))] lg:grid-cols-12 lg:grid-rows-6">
        {/* Title */}
        <Reveal className="col-span-2 flex flex-col justify-between gap-8 px-2 py-6 md:px-4 lg:col-span-7 lg:row-span-3 lg:py-4">
          <div className="reveal-up flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold uppercase tracking-[0.22em] text-luz/70">
            <span>León · España</span>
            <span aria-hidden="true" className="h-px w-10 bg-plomo/30" />
            <span>1ª Edición · 2027</span>
          </div>
          <h1 id="hero-title" className="font-display font-extrabold leading-[0.78] tracking-[-0.045em]">
            <span className="mask-circle block text-[clamp(5rem,13.5vw,13.5rem)]" style={{ ['--d' as string]: 1 } as CSSProperties}>
              Hack<span className="text-magenta">LE</span>
            </span>
            <span className="sr-only">Ideas en marcha. Construye, Aprende, Innova.</span>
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
        <Illustration
          className="col-span-2 aspect-[4/3] bg-cian lg:col-span-5 lg:col-start-8 lg:row-span-4 lg:row-start-1 lg:aspect-auto"
          src={publicAsset('/images/vidriera-natural/catedral.png')}
          alt="Fachada de la Catedral de León con su rosetón"
        />

        {/* Ideas en marcha */}
        <Tile className="col-span-1 aspect-square bg-amarillo lg:col-span-4 lg:col-start-1 lg:row-span-2 lg:row-start-4 lg:aspect-auto" delay={3}>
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
        <Tile className="col-span-1 aspect-square bg-noche lg:col-span-3 lg:col-start-5 lg:row-span-3 lg:row-start-4 lg:aspect-auto" delay={4}>
          <div className="relative flex h-full w-full items-center justify-center p-3 md:p-6">
            <div className="spin-slow relative aspect-square h-full max-h-full max-w-full">
              <Image
                src={publicAsset('/images/hackle-logo.png')}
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
        <Illustration
          className="col-span-1 aspect-[3/4] bg-violeta lg:col-span-2 lg:col-start-8 lg:row-span-2 lg:row-start-5 lg:aspect-auto"
          src={publicAsset('/images/vidriera-natural/botines.png')}
          alt="Casa Botines de Gaudí en León"
        />

        {/* Mountains */}
        <Illustration
          className="col-span-1 aspect-[3/4] bg-cian lg:col-span-3 lg:col-start-10 lg:row-span-2 lg:row-start-5 lg:aspect-auto"
          src={publicAsset('/images/vidriera-natural/montanas.png')}
          alt="Montañas de la provincia de León"
        />

        {/* Tagline */}
        <Tile className="col-span-2 bg-plomo [container-type:inline-size] lg:col-span-4 lg:col-start-1 lg:row-start-6" delay={5}>
          <p className="flex h-full items-center gap-x-[0.4em] whitespace-nowrap px-[5%] py-5 font-display text-[length:min(5.8cqi,1.875rem)] font-bold tracking-tight text-luz">
            <span>Aprende</span>
            <span aria-hidden="true" className="size-[0.3em] shrink-0 rounded-full bg-amarillo" />
            <span>Construye</span>
            <span aria-hidden="true" className="size-[0.3em] shrink-0 rounded-full bg-cian" />
            <span>Innova</span>
          </p>
        </Tile>
      </div>
    </section>
  )
}
