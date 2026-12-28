'use client'

import { useTranslations } from 'next-intl'
import { ContactEmail } from './contact-email'
import { Icon } from './icon'
import { SectionHeading } from './section-heading'

export function Faq() {
  const t = useTranslations('faq')
  const FAQS = [
    {
      q: t('question'),
      a: t('answer'),
    },
    {
      q: t('coding'),
      a: t('codingAnswer'),
    },
    {
      q: t('team'),
      a: t('teamAnswer'),
    },
    {
      q: t('date'),
      a: t('dateAnswer'),
    },
    {
      q: t('place'),
      a: t('placeAnswer'),
    },
    {
      q: t('selection'),
      a: t('selectionAnswer'),
    },
    {
      q: t('equipment'),
      a: t('equipmentAnswer'),
    },
    {
      q: t('cost'),
      a: t('costAnswer'),
    },
    {
      q: t('company'),
      a: t('companyAnswer'),
    },
    {
      q: t('other'),
      a: t.rich('contact', { email: () => <ContactEmail /> }),
    },
  ]
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="mx-auto grid max-w-[1440px] gap-8 border-t border-luz/10 px-4 py-16 md:px-8 md:py-20 lg:grid-cols-12 lg:gap-10"
    >
      <div className="lg:col-span-4 lg:pt-3">
        <SectionHeading id="faq-title" title={t('heading')} />
      </div>
      <div className="flex flex-col gap-x-8 md:grid md:grid-cols-2 md:items-start lg:col-span-7 lg:col-start-6">
        {[0, 1].map((column) => (
          <div key={column} className="contents md:block">
            {FAQS.map((f, index) => index % 2 === column && (
              <details key={index} style={{ order: index }} className="group border-b border-luz/15">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-display text-base font-bold leading-snug tracking-tight marker:hidden md:text-lg [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span
                    aria-hidden="true"
                    className="flex size-8 shrink-0 items-center justify-center rounded-full bg-amarillo text-noche transition-[transform,background-color] duration-300 group-open:rotate-45 group-open:bg-magenta group-open:text-noche"
                  >
                    <Icon name="Plus" className="size-3.5" />
                  </span>
                </summary>
                <p className="max-w-2xl pb-4 pr-10 text-sm leading-relaxed text-luz/75">{f.a}</p>
              </details>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
