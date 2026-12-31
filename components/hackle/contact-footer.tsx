'use client'

import { useTranslations } from 'next-intl'
import { email } from './contact-email'
import { CopyEmailButton } from './copy-email-button'
import { Icon } from './icon'
import { ResponsiveArtwork } from './responsive-artwork'
import Link from 'next/link'
import { Divider } from './divider'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

export function Contact() {
  const t = useTranslations('contactFooter')
  const copyLabel = useTranslations('patrocinio')('contact', { email })
  return (
    <div>
      <Divider shape="semicirculos" className="text-plomo" />
      <section aria-labelledby="contacto-title" className="relative bg-plomo text-luz">
        {/* El ancla termina en la línea y ocupa la altura útil tras el scroll-padding. */}
        <span
          id="contacto"
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-[calc(100dvh_-_var(--anchor-offset))] w-px"
        />
        <div id="contacto-panel" className="mx-auto grid max-w-[1440px] items-center gap-12 border-b border-luz/15 px-4 py-20 md:px-8 md:py-28 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col items-start gap-8">
            <SectionHeading
              id="contacto-title"
              title={<>{t('heading')}<span className="text-magenta">.</span></>}
              intro={t('intro')}
            />
            <div className="flex w-full max-w-[21rem] flex-col gap-3">
              <CopyEmailButton email={email} label={copyLabel} accent="cian" />
              <a
                href="https://www.linkedin.com/company/hackleon/home"
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-16 items-center gap-3 rounded-full bg-cian px-5 py-3 font-display text-sm font-extrabold text-noche transition-colors hover:bg-amarillo focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amarillo"
              >
                <Icon name="LinkedIn" className="size-5 shrink-0" />
                {t('linkedin')}
                <Icon name="ArrowUpRight" className="ml-auto size-6 shrink-0" />
              </a>
            </div>
          </div>
          <Reveal
            role="img"
            aria-label={t('mountainsAlt')}
            className="reveal-up @container flex aspect-video items-end justify-between"
          >
            {/* Los tres arcos comparten el mismo encuadre para mantener el horizonte. */}
            {['left-0', 'left-1/2 -translate-x-1/2', 'right-0'].map((position) => (
              <div key={position} className="relative h-4/5 w-[32%] overflow-hidden rounded-t-full even:h-full">
                <div className={`absolute bottom-0 aspect-video w-[100cqi] ${position}`}>
                  <ResponsiveArtwork
                    path="/images/vidriera-natural/montanas"
                    widths={[480, 960]}
                    originalWidth={1672}
                    sizes="(min-width: 1024px) min(50vw, 656px), calc(100vw - 32px)"
                    alt=""
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </div>
  )
}

const footerLinkClassName =
  'inline-flex min-h-11 items-center gap-2 text-luz transition-colors hover:text-amarillo focus-visible:outline-2 focus-visible:outline-amarillo'

export function Footer() {
  const t = useTranslations('contactFooter')
  const FOOTER_LINKS = [
    { href: '/#hackathon', label: t('hackathon') },
    { href: '/#retos', label: t('challenges') },
    { href: '/#programa', label: t('programme') },
    { href: '/#patrocinadores', label: t('sponsors') },
    { href: '/#colaboradores', label: t('partners') },
    { href: '/#organizadores', label: t('organisers') },
    { href: '/#faq', label: t('faq') },
    { href: '/manifiesto', label: t('manifesto') },
  ]
  return (
    <footer className="bg-plomo text-luz">
      <div className="mx-auto max-w-[1440px] px-4 pb-5 pt-12 md:px-8">
        <div className="mb-8 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <p className="font-display text-[clamp(3.5rem,10vw,10rem)] font-extrabold leading-[0.8] tracking-[-0.045em]">{t.rich('wordmark', { span0: chunks => <span className="text-amarillo">{chunks}</span> })}</p>
          <nav aria-label={t('footerNav')}>
            <ul className="grid grid-cols-2 gap-x-8 gap-y-2 text-xs font-medium text-luz/75">
              {FOOTER_LINKS.map((l) => (
                <li key={l.href}>
                  <Link prefetch={false} href={l.href} className="transition-colors hover:text-amarillo">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="flex flex-col gap-4 border-t border-luz/15 pt-3 text-sm text-luz/60 md:flex-row md:items-center md:justify-between">
          <p>{t('copyright')}</p>
          <nav aria-label={t('socialNav')} className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href="https://www.linkedin.com/company/hackleon/home"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t('linkedin')}
              className={footerLinkClassName}
            >
              <Icon name="LinkedIn" className="size-5" />
            </a>
            <a
              href="https://github.com/HackLE-org"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t('github')}
              className={footerLinkClassName}
            >
              <Icon name="GitHub" className="size-5" />
            </a>
          </nav>
          <span>{t('origin')}</span>
        </div>
        <nav aria-label={t('legalNav')} className="mt-3 flex flex-wrap gap-x-4 border-t border-luz/20 pt-1 font-display text-sm font-extrabold">
          <Link prefetch={false} href="/marca" className={footerLinkClassName}>{t('brand')}</Link>
          <Link prefetch={false} href="/aviso-legal" className={footerLinkClassName}>{t('legal')}</Link>
          <Link prefetch={false} href="/condiciones-de-uso" className={footerLinkClassName}>{t('terms')}</Link>
          <Link prefetch={false} href="/politica-de-privacidad" className={footerLinkClassName}>{t('privacy')}</Link>
          <Link prefetch={false} href="/informacion-sobre-cookies" className={footerLinkClassName}>{t('cookies')}</Link>
        </nav>
      </div>
    </footer>
  )
}

/*
 * Social icons from Lucide v0.454.0.
 * Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT).
 * All other copyright (c) for Lucide are held by Lucide Contributors 2022.
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 */
