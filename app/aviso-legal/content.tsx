'use client'

import { useTranslations } from 'next-intl'
import Link from 'next/link'
import { ContactEmail } from '@/components/hackle/contact-email'
import { InfoPage } from '@/components/hackle/info-page'

const linkStyle = 'text-amarillo underline underline-offset-4 hover:text-luz'

export default function LegalNoticePage() {
  const t = useTranslations('avisoLegal')
  return (
    <InfoPage>
      <article className="mx-auto max-w-3xl px-4 py-16 md:px-8 md:py-24">
        <h1 className="font-display text-5xl font-extrabold tracking-tight md:text-7xl">{t.rich('heading', { span0: chunks => <span className="text-magenta">{chunks}</span> })}</h1>
        <p className="mt-8 border-l-4 border-amarillo pl-4 leading-relaxed">{t.rich('draft', { strong0: chunks => <strong className="text-amarillo">{chunks}</strong> })}</p>
        <div className="mt-12 divide-y divide-luz/15 leading-7 text-luz/85 [&_section]:space-y-4 [&_section]:py-8 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-luz">
          <section>
            <h2>{t('ownership')}</h2>
            <p>{t.rich('contact', { contactemail0: () => <ContactEmail />, a1: chunks => <a className={linkStyle} href="https://www.linkedin.com/company/hackleon/">{chunks}</a> })}</p>
          </section>
          <section>
            <h2>{t('purpose')}</h2>
            <p>
              {t('overview')}
            </p>
          </section>
          <section>
            <h2>{t('hosting')}</h2>
            <p>{t.rich('provider', { a0: chunks => <a className={linkStyle} href="https://docs.github.com/es/pages/getting-started-with-github-pages/what-is-github-pages">{chunks}</a> })}</p>
          </section>
          <section>
            <h2>{t('sponsorship')}</h2>
            <p>
              {t('contributions')}
            </p>
          </section>
          <section>
            <h2>{t('usage')}</h2>
            <p>{t.rich('terms', { link0: chunks => <Link prefetch={false} className={linkStyle} href="/condiciones-de-uso">{chunks}</Link> })}</p>
          </section>
          <section id="propiedad-intelectual" className="scroll-mt-16">
            <h2>{t('rights')}</h2>
            <p>
              {t('ownershipDetails')}
            </p>
            <p>
              {t('licensing')}
            </p>
            <p>{t.rich('sourceCode', { a0: chunks => <a className={linkStyle} href="https://github.com/hackle-org/website/blob/main/LICENSE">{chunks}</a> })}</p>
            <p>{t.rich('rightsContact', { contactemail0: () => <ContactEmail /> })}</p>
          </section>
          <section>
            <h2>{t('links')}</h2>
            <p>
              {t('externalSites')}
            </p>
          </section>
        </div>
      </article>
    </InfoPage>
  )
}
