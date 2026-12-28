'use client'

import { useTranslations } from 'next-intl'
import { ContactEmail } from '@/components/hackle/contact-email'
import { InfoPage } from '@/components/hackle/info-page'

const linkStyle = 'text-amarillo underline underline-offset-4 hover:text-luz'

export default function PrivacyPage() {
  const t = useTranslations('politicaDePrivacidad')
  return (
    <InfoPage>
      <article className="mx-auto max-w-3xl px-4 py-16 md:px-8 md:py-24">
        <h1 className="font-display text-5xl font-extrabold tracking-tight md:text-7xl">{t.rich('heading', { span0: chunks => <span className="text-magenta">{chunks}</span> })}</h1>
        <p className="mt-8 border-l-4 border-amarillo pl-4 leading-relaxed">{t.rich('draft', { strong0: chunks => <strong className="text-amarillo">{chunks}</strong> })}</p>
        <div className="mt-12 divide-y divide-luz/15 leading-7 text-luz/85 [&_section]:space-y-4 [&_section]:py-8 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-luz">
          <section>
            <h2>{t('controllers')}</h2>
            <p>{t.rich('responsibility', { contactemail0: () => <ContactEmail />, a1: chunks => <a className={linkStyle} href="https://www.linkedin.com/company/hackleon/">{chunks}</a> })}</p>
          </section>
          <section>
            <h2>{t('visits')}</h2>
            <p>
              {t('registration')}
            </p>
            <p>{t.rich('hosting', { a0: chunks => <a className={linkStyle} href="https://docs.github.com/es/site-policy/privacy-policies/github-general-privacy-statement">{chunks}</a> })}</p>
          </section>
          <section>
            <h2>{t('enquiries')}</h2>
            <p>
              {t('messages')}
            </p>
            <p>
              {t('signUp')}
            </p>
            <p>{t.rich('retention', { a0: chunks => <a className={linkStyle} href="https://policies.google.com/privacy?hl=es">{chunks}</a>, a1: chunks => <a className={linkStyle} href="https://www.linkedin.com/legal/privacy-policy">{chunks}</a> })}</p>
          </section>
          <section>
            <h2>{t('rights')}</h2>
            <p>{t.rich('requests', { contactemail0: () => <ContactEmail />, a1: chunks => <a className={linkStyle} href="https://www.linkedin.com/company/hackleon/">{chunks}</a> })}</p>
            <p>{t.rich('complaints', { a0: chunks => <a className={linkStyle} href="https://www.aepd.es/preguntas-frecuentes/13-reclamaciones/FAQ-1301-como-puedo-interponer-una-reclamacion-si-han-vulnerado-mis-datos-de-caracter-personal">{chunks}</a> })}</p>
          </section>
        </div>
      </article>
    </InfoPage>
  )
}
