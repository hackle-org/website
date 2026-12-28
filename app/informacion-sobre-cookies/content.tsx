'use client'

import { useTranslations } from 'next-intl'
import Link from 'next/link'
import { ContactEmail } from '@/components/hackle/contact-email'
import { InfoPage } from '@/components/hackle/info-page'

export default function CookiesPage() {
  const t = useTranslations('informacionSobreCookies')
  return (
    <InfoPage>
      <article className="mx-auto max-w-3xl px-4 py-16 md:px-8 md:py-24">
        <h1 className="font-display text-5xl font-extrabold tracking-tight md:text-7xl">{t.rich('heading', { span0: chunks => <span className="text-magenta">{chunks}</span> })}</h1>
        <p className="mt-8 border-l-4 border-amarillo pl-4 leading-relaxed">{t.rich('localStorage', { strong0: chunks => <strong className="text-amarillo">{chunks}</strong> })}</p>
        <div className="mt-12 divide-y divide-luz/15 leading-7 text-luz/85 [&_section]:space-y-4 [&_section]:py-8 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-luz">
          <section>
            <h2>{t('definition')}</h2>
            <p>
              {t('explanation')}
            </p>
          </section>
          <section>
            <h2>{t('visit')}</h2>
            <p>{t.rich('tracking', { link0: chunks => <Link prefetch={false} className="text-amarillo underline underline-offset-4 hover:text-luz" href="/politica-de-privacidad">{chunks}</Link> })}</p>
          </section>
          <section>
            <h2>{t('externalLinks')}</h2>
            <p>
              {t('externalCookies')}
            </p>
            <p>{t.rich('contact', { contactemail0: () => <ContactEmail /> })}</p>
          </section>
        </div>
      </article>
    </InfoPage>
  )
}
