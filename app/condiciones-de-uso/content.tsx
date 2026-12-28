'use client'

import { useTranslations } from 'next-intl'
import Link from 'next/link'
import { ContactEmail } from '@/components/hackle/contact-email'
import { InfoPage } from '@/components/hackle/info-page'

const linkStyle = 'text-amarillo underline underline-offset-4 hover:text-luz'

export default function TermsOfUsePage() {
  const t = useTranslations('condicionesDeUso')
  return (
    <InfoPage>
      <article className="mx-auto max-w-3xl px-4 py-16 md:px-8 md:py-24">
        <h1 className="font-display text-5xl font-extrabold tracking-tight md:text-7xl">{t.rich('heading', { span0: chunks => <span className="text-magenta">{chunks}</span> })}</h1>
        <div className="mt-12 divide-y divide-luz/15 leading-7 text-luz/85 [&_section]:space-y-4 [&_section]:py-8 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-luz">
          <section>
            <h2>{t('usage')}</h2>
            <p>
              {t('guidelines')}
            </p>
          </section>
          <section>
            <h2>{t('participation')}</h2>
            <p>
              {t('registration')}
            </p>
          </section>
          <section>
            <h2>{t('reuse')}</h2>
            <p>{t.rich('licence', { link0: chunks => <Link prefetch={false} className={linkStyle} href="/aviso-legal#propiedad-intelectual">{chunks}</Link> })}</p>
          </section>
          <section>
            <h2>{t('links')}</h2>
            <p>
              {t('thirdParties')}
            </p>
            <p>{t.rich('privacy', { link0: chunks => <Link prefetch={false} className={linkStyle} href="/politica-de-privacidad">{chunks}</Link>, link1: chunks => <Link prefetch={false} className={linkStyle} href="/informacion-sobre-cookies">{chunks}</Link> })}</p>
          </section>
          <section>
            <h2>{t('contact')}</h2>
            <p>{t.rich('support', { contactemail0: () => <ContactEmail /> })}</p>
          </section>
        </div>
      </article>
    </InfoPage>
  )
}
