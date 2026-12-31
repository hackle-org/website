'use client'

import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { InfoPage } from '@/components/hackle/info-page'
import { publicAsset } from '@/lib/public-asset'

export default function NotFound() {
  const t = useTranslations('notFound')

  return (
    <InfoPage>
      <section
        aria-labelledby="not-found-title"
        className="mx-auto grid min-h-[calc(100svh_-_var(--nav-height))] max-w-6xl items-center gap-8 px-6 py-10 md:grid-cols-[1fr_0.85fr] md:gap-16 md:px-10 md:py-16"
      >
        <div>
          <div className="mb-4 flex items-center gap-4 text-amarillo">
            <span className="font-mono text-lg font-bold tracking-widest">404</span>
            <span aria-hidden="true" className="h-px w-14 bg-amarillo/60" />
          </div>
          <h1 id="not-found-title" className="font-display text-5xl leading-[0.95] font-extrabold tracking-tight text-balance md:text-7xl">
            {t('heading')}<span className="text-magenta">.</span>
          </h1>
          <p className="mt-5 max-w-sm text-base leading-relaxed text-luz/80 md:text-lg">
            {t('description')}
          </p>
        </div>
        <div aria-hidden="true" className="relative mx-auto aspect-[4/5] w-full max-w-[16rem] md:max-w-[23rem]">
          <div className="absolute inset-0 translate-x-2 translate-y-2 rounded-t-full border border-magenta sm:translate-x-3 sm:translate-y-3" />
          <div className="absolute inset-0 overflow-hidden rounded-t-full border border-cian/60 bg-plomo">
            <Image
              src={publicAsset('/images/vidriera-natural/catedral.png')}
              alt=""
              fill
              sizes="(min-width: 768px) 368px, 256px"
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </InfoPage>
  )
}
