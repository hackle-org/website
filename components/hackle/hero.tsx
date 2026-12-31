'use client'

import { useTranslations } from 'next-intl'
import { publicAsset } from '@/lib/public-asset'
import Image from 'next/image'
import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { Reveal } from './reveal'
import { ResponsiveArtwork } from './responsive-artwork'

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

export function Hero() {
  const t = useTranslations('hero')
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="mx-auto max-w-[1440px] px-3 pb-3 pt-20 md:px-6 md:pt-24 [--hero-top:clamp(4.5rem,10svh,6rem)] min-[56rem]:pt-(--hero-top)"
    >
      <div className="grid grid-cols-2 gap-2 md:gap-3 min-[56rem]:min-h-[min(62rem,100svh_-_var(--hero-top)_-_0.75rem)] min-[56rem]:grid-cols-12 min-[56rem]:grid-rows-[repeat(6,1fr)]">
        {/* Title */}
        <Reveal className="col-span-2 flex flex-col gap-8 px-2 py-6 md:px-4 min-[56rem]:col-span-7 min-[56rem]:row-span-3 min-[56rem]:gap-[clamp(0.375rem,2svh,1.25rem)] min-[56rem]:py-[clamp(0rem,5svh_-_1.75rem,1rem)]">
          <div className="reveal-up flex flex-wrap items-center gap-x-[clamp(0.5rem,2vw,1.5rem)] gap-y-2 text-xs font-semibold uppercase tracking-[0.22em] text-luz/70">
            <span className="inline-flex items-center gap-2">
              <span>{t('learn')}</span>
              <span aria-hidden="true" className="size-[0.4em] shrink-0 rounded-full bg-amarillo" />
              <span>{t('build')}</span>
              <span aria-hidden="true" className="size-[0.4em] shrink-0 rounded-full bg-cian" />
              <span>{t('innovate')}</span>
            </span>
          </div>
          <h1 id="hero-title" className="-mx-2 flex flex-1 items-center text-left md:-mx-4 [container-type:inline-size] font-display font-extrabold leading-[0.78] tracking-[-0.045em]">
            <span className="mask-circle block w-full text-[length:min(27cqi,13.25rem)] min-[56rem]:text-[length:min(27cqi,13.25rem,max(4rem,37svh_-_6rem))]" style={{ ['--d' as string]: 1 } as CSSProperties}>{t.rich('wordmark', { span0: chunks => <span className="text-magenta">{chunks}</span> })}</span>
          </h1>
        </Reveal>

        {/* Cathedral */}
        <Reveal className="relative col-span-2 aspect-[3/4] overflow-hidden bg-noche min-[56rem]:col-span-5 min-[56rem]:col-start-8 min-[56rem]:row-span-6 min-[56rem]:row-start-1 min-[56rem]:aspect-auto">
          <ResponsiveArtwork
            path="/images/vidriera-natural/catedral"
            widths={[480, 768]}
            originalWidth={1086}
            alt={t('cathedralAlt')}
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 896px) min(40vw, 580px), calc(100vw - 24px)"
            className="image-settle object-contain"
          />
        </Reveal>

        {/* Edition */}
        <Tile className="col-span-1 aspect-square bg-amarillo [container-type:inline-size] min-[56rem]:col-span-4 min-[56rem]:col-start-1 min-[56rem]:row-span-2 min-[56rem]:row-start-4 min-[56rem]:aspect-auto" delay={3}>
          <div className="flex h-full flex-col justify-between p-4 md:p-6 min-[56rem]:p-[min(2.5svh,1.5rem)]">
            <span aria-hidden="true" className="flex gap-1.5">
              <span className="size-3 rounded-full bg-magenta" />
              <span className="size-3 rounded-full bg-violeta" />
              <span className="h-3 w-6 rounded-t-full bg-noche" />
            </span>
            <p className="font-display text-[length:min(10cqi,6svh,3rem)] font-extrabold leading-tight tracking-tight text-noche">
              {t('edition').split(' · ')[0]}<br />
              {t('edition').split(' · ')[1]}
            </p>
          </div>
        </Tile>

        {/* Rosette */}
        <Tile className="col-span-1 aspect-square bg-noche min-[56rem]:col-span-3 min-[56rem]:col-start-5 min-[56rem]:row-span-3 min-[56rem]:row-start-4 min-[56rem]:aspect-auto" delay={4}>
          <div className="relative flex h-full w-full items-center justify-center p-3 md:p-6 min-[56rem]:translate-x-[4%]">
            <div className="spin-slow relative aspect-square h-full max-h-full max-w-full">
              <Image
                src={publicAsset('/images/hackle-logo.png')}
                alt={t('logoAlt')}
                fill
                priority
                sizes="(min-width: 896px) 25vw, 50vw"
                className="object-contain"
              />
            </div>
          </div>
        </Tile>

        {/* Location */}
        <Tile className="col-span-2 bg-plomo [container-type:inline-size] min-[56rem]:col-span-4 min-[56rem]:col-start-1 min-[56rem]:row-start-6" delay={5}>
          <p className="flex h-full items-center justify-center whitespace-nowrap px-[5%] py-5 min-[56rem]:py-0 font-display text-[length:min(8cqi,2rem)] font-bold tracking-tight text-luz">
            <span>{t('location')}</span>
          </p>
        </Tile>
      </div>
    </section>
  )
}
