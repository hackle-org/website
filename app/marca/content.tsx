'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { Check, Copy, Download, X } from 'lucide-react'
import Image from 'next/image'
import { InfoPage } from '@/components/hackle/info-page'
import { publicAsset } from '@/lib/public-asset'

const palette = [
  ['magenta', '#FF2AA8'], ['violet', '#A45BF0'], ['yellow', '#FFF23C'], ['cyan', '#16C3FF'],
  ['lime', '#C4E37B'], ['night', '#04031F'], ['lead', '#100D3A'], ['light', '#F7F4FF'],
] as const

const heading = 'font-display text-4xl font-extrabold tracking-tight md:text-5xl'
const section = 'scroll-mt-32 lg:scroll-mt-20 border-t border-luz/20 py-14 md:py-20'
const row = 'mt-10 grid items-start gap-6 xl:grid-cols-[1fr_2.4fr]'

function Swatch({ name, hex }: { name: string; hex: string }) {
  const t = useTranslations('marca')
  const [status, setStatus] = useState<'copy' | 'copied' | 'failed'>('copy')
  async function copy() {
    try {
      await navigator.clipboard.writeText(hex)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
  }
  return (
    <button type="button" onClick={copy} onBlur={() => setStatus('copy')}
      className="flex min-h-36 cursor-pointer select-text flex-col justify-between rounded-2xl border border-luz/20 p-4 text-left outline-offset-4 hover:outline-2 focus-visible:outline-2 md:p-6"
      style={{ backgroundColor: hex, color: ['#04031F', '#100D3A'].includes(hex) ? '#F7F4FF' : '#04031F' }}>
      <span className="flex w-full items-center justify-between font-display text-xl font-bold">
        {name}{status === 'copied' ? <Check aria-hidden size={18} /> : <Copy aria-hidden size={18} />}
      </span>
      <code>{hex}</code>
      <span aria-live="polite" className={status === 'copy' ? 'sr-only' : 'text-sm'}>{t(status)}</span>
    </button>
  )
}

function Downloads({ src, label }: { src: string; label: string }) {
  return (
    <div className="flex flex-wrap gap-2">
      {['SVG', 'PNG'].map(format => (
        <a key={format} download href={src.replace(/\.png$/, '.' + format.toLowerCase())}
          aria-label={label + ' · ' + format}
          className="inline-flex items-center gap-2 rounded-full border border-luz/30 px-4 py-2 text-sm font-bold hover:border-amarillo hover:text-amarillo focus-visible:outline-amarillo">
          <Download aria-hidden size={16} /> {format}
        </a>
      ))}
    </div>
  )
}

export default function BrandPage() {
  const t = useTranslations('marca')
  const symbol = publicAsset('/images/hackle-logo.png')
  return (
    <InfoPage>
      <div className="mx-auto max-w-[1440px] px-5 md:px-8 lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-10 xl:gap-16">
        <nav className="sticky top-16 z-[5] flex gap-5 overflow-x-auto border-b border-luz/20 bg-noche py-3 text-sm font-bold text-cian lg:top-24 lg:flex-col lg:gap-2 lg:self-start lg:border-r lg:border-b-0 lg:py-0 lg:pr-4 lg:text-base" aria-label={t('intro')}>
          {(['logos', 'identity', 'palette', 'typefaces'] as const).map(key => (
            <a key={key} href={'#' + key} className="shrink-0 whitespace-nowrap py-1 hover:text-amarillo focus-visible:outline-offset-[-2px] lg:py-3">
              {t(key)}
            </a>
          ))}
        </nav>
        <article className="min-w-0">
          <header className="grid items-center gap-8 py-14 md:grid-cols-[2fr_1fr] md:py-20">
            <div>
              <h1 className="font-display text-6xl font-extrabold tracking-tight md:text-7xl xl:text-8xl">
                {t.rich('heading', { span0: chunks => <span className="text-magenta">{chunks}</span> })}
              </h1>
              <p className="mt-5 max-w-xl text-lg text-luz/85 md:text-xl">{t('intro')}</p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a href={publicAsset('/hackle-logos.zip')} download className="inline-flex items-center gap-3 rounded-full bg-amarillo px-6 py-4 font-bold text-noche hover:bg-luz">
                  <Download aria-hidden size={19} /> {t('all')}
                </a>
                <span className="text-sm text-luz/70">SVG + PNG · ZIP · 1.2 MB</span>
              </div>
            </div>
            <Image src={symbol} alt="" width={340} height={340} priority className="hidden rounded-full md:block" />
          </header>
          <section id="logos" className={section}>
            <h2 className={heading}>{t('logos')}</h2>
            <p className="mt-3 text-luz/80">{t('background')}</p>
            {([
              ['horizontal', 'primary', ''],
              ['textOnly', 'compact', '-texto'],
            ] as const).map(([title, hint, suffix]) => (
              <div key={title} className={row}>
                <div>
                  <h3 className="font-display text-2xl font-bold">{t(title)}</h3>
                  <p className="mt-2 text-luz/80">{t(hint)}</p>
                  <p className="mt-3 text-sm text-luz/70">PNG · 2160 × 720 px</p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  {['magenta', 'amarillo'].map(color => {
                    const src = publicAsset('/images/hackle-' + color + suffix + '.png')
                    const label = t('downloadLogo', { color: t(color === 'magenta' ? 'magenta' : 'yellow') })
                    return (
                      <div key={color} className="overflow-hidden rounded-2xl border border-luz/20 bg-plomo">
                        <Image src={src} alt="" width={2160} height={720} className="w-full" />
                        <div className="flex flex-wrap items-center justify-between gap-3 p-4">
                          <strong>{t(color === 'magenta' ? 'magenta' : 'yellow')}</strong>
                          <Downloads src={src} label={t(title) + ' · ' + label} />
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
            <div className={row}>
              <div>
                <h3 className="font-display text-2xl font-bold">{t('symbol')}</h3>
                <p className="mt-2 text-luz/80">{t('avatar')}</p>
                <p className="mt-3 text-sm text-luz/70">{t('format')}</p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-5 rounded-2xl border border-luz/20 bg-[#000022] p-4">
                <Image src={symbol} alt="" width={132} height={132} />
                <Downloads src={symbol} label={t('download')} />
              </div>
            </div>
          </section>
          <section id="identity" className={section}>
            <h2 className={heading}>{t('identity')}</h2>
            <div className="mt-8 grid items-center gap-8 md:grid-cols-2">
              <div aria-hidden className="flex flex-wrap justify-around gap-4 rounded-2xl bg-plomo px-4 py-10 font-display text-3xl font-extrabold sm:text-4xl">
                <span className="flex items-center"><Check className="mr-2 text-lima" />Hack<span className="text-magenta">LE</span></span>
                <span className="flex items-center text-luz/70 line-through"><X className="mr-2 text-magenta" />Hack LE</span>
              </div>
              <div className="space-y-3 leading-relaxed"><p>{t('guidelines')}</p><p>{t('space')}</p></div>
            </div>
          </section>
          <section id="palette" className={section}>
            <h2 className={heading}>{t('palette')}</h2>
            <p className="mt-4 max-w-2xl text-luz/80">{t('contrast')}</p>
            <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
              {palette.map(([key, hex]) => <Swatch key={key} name={t(key)} hex={hex} />)}
            </div>
          </section>
          <section id="typefaces" className={section}>
            <h2 className={heading}>{t('typefaces')}</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {(['headings', 'body'] as const).map(key => (
                <div key={key} className="rounded-2xl bg-plomo p-7">
                  <p className="text-cian">{t.rich(key, { span0: chunks => (
                    <span className={'my-4 block text-4xl text-luz ' + (key === 'headings' ? 'font-display font-extrabold' : 'font-sans')}>{chunks}</span>
                  ) })}</p>
                  <p>{t(key === 'headings' ? 'displayUse' : 'bodyUse')}</p>
                </div>
              ))}
            </div>
          </section>
        </article>
      </div>
    </InfoPage>
  )
}
