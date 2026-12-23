import { publicAsset } from '@/lib/public-asset'
import Image from 'next/image'
import type { CSSProperties } from 'react'
import { Icon } from './icon'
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
    <Reveal className={cn('relative overflow-hidden', className)}>
      <div className="absolute -inset-3">
        <Image src={src} alt={alt} fill priority sizes="(min-width: 896px) 40vw, 100vw" className="image-settle object-cover" />
      </div>
    </Reveal>
  )
}

export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="mx-auto max-w-[1440px] px-3 pb-3 pt-20 md:px-6 md:pt-24 [--hero-top:clamp(4.5rem,10svh,6rem)] min-[56rem]:pt-(--hero-top)"
    >
      <div className="grid grid-cols-2 gap-2 md:gap-3 min-[56rem]:min-h-[min(62rem,100svh_-_var(--hero-top)_-_0.75rem)] min-[56rem]:grid-cols-12 min-[56rem]:grid-rows-[repeat(6,1fr)]">
        {/* Title */}
        <Reveal className="col-span-2 flex flex-col justify-between gap-8 px-2 py-6 md:px-4 min-[56rem]:col-span-7 min-[56rem]:row-span-3 min-[56rem]:gap-[clamp(0.375rem,2svh,1.25rem)] min-[56rem]:py-[clamp(0rem,5svh_-_1.75rem,1rem)]">
          <div className="reveal-up flex flex-wrap items-center gap-x-[clamp(0.5rem,2vw,1.5rem)] gap-y-2 text-xs font-semibold uppercase tracking-[0.22em] text-luz/70">
            <span>León · España</span>
            <span aria-hidden="true" className="h-px w-10 max-sm:hidden bg-plomo/30" />
            <span>1ª Edición · 2027</span>
          </div>
          <h1 id="hero-title" className="[container-type:inline-size] font-display font-extrabold leading-[0.78] tracking-[-0.045em]">
            <span className="mask-circle block text-[length:min(26cqi,12.5rem)] min-[56rem]:text-[length:min(26cqi,12.5rem,max(4rem,35svh_-_6rem))]" style={{ ['--d' as string]: 1 } as CSSProperties}>
              Hack<span className="text-magenta">LE</span>
            </span>
            <span className="sr-only">Ideas en marcha. Construye, Aprende, Innova.</span>
          </h1>
          <div
            className="reveal-up flex flex-col gap-5 md:flex-row md:items-end md:justify-between"
            style={{ ['--d' as string]: 3 } as CSSProperties}
          >
            <p className="max-w-sm text-base leading-relaxed text-pretty text-luz/80 md:text-lg min-[56rem]:text-[length:clamp(1rem,2.25svh,1.125rem)] min-[56rem]:leading-snug">
              El hackathon de León. Conectamos talento, tecnología, innovación y empresas.
            </p>
            <div className="flex flex-wrap gap-2 min-[56rem]:shrink-0 min-[56rem]:flex-col xl:flex-row xl:shrink">
              <a
                href="#participa"
                className="inline-flex items-center gap-2 bg-magenta px-5 py-3 min-[56rem]:py-[clamp(0.5rem,1.3svh,0.75rem)] text-sm font-semibold text-noche transition-colors hover:bg-violeta"
              >
                Quiero participar
                <Icon name="ArrowDownRight" className="size-4" />
              </a>
              <a
                href="#hackathon"
                className="inline-flex items-center border border-luz/25 px-5 py-3 min-[56rem]:py-[clamp(0.5rem,1.3svh,0.75rem)] text-sm font-semibold transition-colors hover:border-luz hover:bg-plomo hover:text-luz"
              >
                Descubre HackLE
              </a>
            </div>
          </div>
        </Reveal>

        {/* Cathedral */}
        <Illustration
          className="col-span-2 aspect-[4/3] bg-cian min-[56rem]:col-span-5 min-[56rem]:col-start-8 min-[56rem]:row-span-4 min-[56rem]:row-start-1 min-[56rem]:aspect-auto"
          src={publicAsset('/images/vidriera-natural/catedral.png')}
          alt="Fachada de la Catedral de León con su rosetón"
        />

        {/* Ideas en marcha */}
        <Tile className="col-span-1 aspect-square bg-amarillo min-[56rem]:col-span-4 min-[56rem]:col-start-1 min-[56rem]:row-span-2 min-[56rem]:row-start-4 min-[56rem]:aspect-auto" delay={3}>
          <div className="flex h-full flex-col justify-between p-4 md:p-6 min-[56rem]:p-[min(2.5svh,1.5rem)]">
            <span aria-hidden="true" className="flex gap-1.5">
              <span className="size-3 rounded-full bg-magenta" />
              <span className="size-3 rounded-full bg-violeta" />
              <span className="h-3 w-6 rounded-t-full bg-noche" />
            </span>
            <p className="font-display text-[clamp(1.5rem,6.6vw,4.5rem)] font-extrabold leading-[0.88] tracking-tight text-noche min-[56rem]:text-[length:min(4.4vw,10svh,4rem)]">
              Ideas
              <br />
              en marcha
            </p>
          </div>
        </Tile>

        {/* Rosette */}
        <Tile className="col-span-1 aspect-square bg-noche min-[56rem]:col-span-3 min-[56rem]:col-start-5 min-[56rem]:row-span-3 min-[56rem]:row-start-4 min-[56rem]:aspect-auto" delay={4}>
          <div className="relative flex h-full w-full items-center justify-center p-3 md:p-6">
            <div className="spin-slow relative aspect-square h-full max-h-full max-w-full">
              <Image
                src={publicAsset('/images/hackle-logo.png')}
                alt="Logotipo de HackLE: un rosetón de vidriera de colores"
                fill
                priority
                sizes="(min-width: 896px) 25vw, 50vw"
                className="object-contain"
              />
            </div>
          </div>
        </Tile>

        {/* Casa Botines */}
        <Illustration
          className="col-span-1 aspect-[3/4] bg-violeta min-[56rem]:col-span-2 min-[56rem]:col-start-8 min-[56rem]:row-span-2 min-[56rem]:row-start-5 min-[56rem]:aspect-auto"
          src={publicAsset('/images/vidriera-natural/botines.png')}
          alt="Casa Botines de Gaudí en León"
        />

        {/* Mountains */}
        <Illustration
          className="col-span-1 aspect-[3/4] bg-cian min-[56rem]:col-span-3 min-[56rem]:col-start-10 min-[56rem]:row-span-2 min-[56rem]:row-start-5 min-[56rem]:aspect-auto"
          src={publicAsset('/images/vidriera-natural/montanas.png')}
          alt="Montañas de la provincia de León"
        />

        {/* Tagline */}
        <Tile className="col-span-2 bg-plomo [container-type:inline-size] min-[56rem]:col-span-4 min-[56rem]:col-start-1 min-[56rem]:row-start-6" delay={5}>
          <p className="flex h-full items-center gap-x-[0.4em] whitespace-nowrap px-[5%] py-5 min-[56rem]:py-0 font-display text-[length:min(5.8cqi,1.875rem)] font-bold tracking-tight text-luz">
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
