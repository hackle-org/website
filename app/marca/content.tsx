'use client'

import { useTranslations } from 'next-intl'
import { Download } from 'lucide-react'
import { InfoPage } from '@/components/hackle/info-page'
import { LogoMark } from '@/components/hackle/logo-mark'
import { publicAsset } from '@/lib/public-asset'

export default function BrandPage() {
  const t = useTranslations('marca')
  const palette = [
    [t('magenta'), '#FF2AA8'], [t('violet'), '#A45BF0'], [t('yellow'), '#FFF23C'], [t('cyan'), '#16C3FF'],
    [t('lime'), '#C4E37B'], [t('night'), '#04031F'], [t('lead'), '#100D3A'], [t('light'), '#F7F4FF'],
  ]
  return (
    <InfoPage>
      <article className="mx-auto max-w-5xl px-4 py-16 md:px-8 md:py-24">
        <h1 className="font-display text-5xl font-extrabold tracking-tight md:text-7xl">{t.rich('heading', { span0: chunks => <span className="text-magenta">{chunks}</span> })}</h1>
        <section className="mt-10 grid items-center gap-8 rounded-3xl bg-plomo p-7 sm:grid-cols-2 md:p-12">
          <div className="flex items-center justify-center gap-3 font-display text-4xl font-extrabold tracking-tight lg:text-6xl">
            <LogoMark priority className="size-16 lg:size-24" />
            <span>{t.rich('wordmark', { span0: chunks => <span className="text-magenta">{chunks}</span> })}</span>
          </div>
          <div>
            <h2 className="font-display text-3xl font-bold">{t('identity')}</h2>
            <p className="mt-3 leading-relaxed">{t('guidelines')}</p>
            <a href={publicAsset('/images/hackle-logo.png')} download className="mt-6 inline-flex items-center gap-2 rounded-full bg-amarillo px-5 py-3 font-bold text-noche hover:bg-luz">
              <Download aria-hidden="true" size={18} /> {t('download')}
            </a>
            <p className="mt-2 text-sm text-luz/75">{t('format')}</p>
          </div>
        </section>
        <h2 className="mt-14 font-display text-3xl font-bold">{t('palette')}</h2>
        <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {palette.map(([name, hex]) => (
            <li key={name}>
              <div className="mb-2 h-20 rounded-xl border border-luz/20" style={{ backgroundColor: hex }} />
              <div className="flex flex-wrap justify-between gap-x-2">
                <strong>{name}</strong>
                <code className="text-luz/75">{hex}</code>
              </div>
            </li>
          ))}
        </ul>
        <h2 className="mt-14 font-display text-3xl font-bold">{t('typefaces')}</h2>
        <div className="mt-6 grid gap-6 border-t border-luz/20 pt-6 sm:grid-cols-2">
          <p>{t.rich('headings', { span0: chunks => <span className="mt-2 block font-display text-4xl font-extrabold">{chunks}</span> })}</p>
          <p>{t.rich('body', { span0: chunks => <span className="mt-2 block font-sans text-4xl">{chunks}</span> })}</p>
        </div>
      </article>
    </InfoPage>
  )
}
