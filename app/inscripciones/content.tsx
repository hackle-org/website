'use client'

import { ArrowUpRight, CodeXml, HandHeart, Lightbulb } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useRef, useState } from 'react'
import { InfoPage } from '@/components/hackle/info-page'
import styles from './roles.module.css'

const roles = [
  { name: 'participant', description: 'project', Icon: CodeXml },
  { name: 'volunteer', description: 'help', Icon: HandHeart },
  { name: 'mentor', description: 'guide', Icon: Lightbulb },
] as const

export default function Content() {
  const t = useTranslations('registration')
  const dialog = useRef<HTMLDialogElement>(null)
  const [selected, setSelected] = useState<(typeof roles)[number]['name']>('participant')

  return (
    <InfoPage>
      <section className={`${styles.roles} mx-auto flex min-h-[calc(100svh_-_var(--nav-height))] max-w-6xl flex-col justify-center px-4 py-12 text-center md:px-8`}>
        <h1 className="mx-auto font-display text-5xl font-extrabold tracking-tight text-balance md:text-7xl">
          {t('heading')}
        </h1>
        <p className="mt-4 text-lg font-semibold text-lima md:text-xl">{t('free')}</p>
        <div className="mx-auto mt-10 grid w-full max-w-md gap-4 md:mt-12 md:max-w-none md:grid-cols-3 md:gap-6">
          {roles.map(({ name, description, Icon }) => (
            <button
              key={name}
              id={name}
              type="button"
              aria-haspopup="dialog"
              onClick={() => {
                setSelected(name)
                dialog.current?.showModal()
              }}
              className={`${styles.card} flex cursor-pointer flex-col rounded-t-[2rem] border border-luz/15 bg-plomo p-3 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amarillo`}
            >
              <span aria-hidden="true" className={`${styles.glass} grid min-h-24 place-items-center rounded-t-[1.25rem] md:min-h-32`}>
                <Icon className="size-10 md:size-12" strokeWidth={1.6} />
              </span>
              <span className="flex flex-1 flex-col gap-2 px-3 pt-5 pb-3 lg:px-5 lg:pt-6 lg:pb-5">
                <span className="flex items-center justify-between gap-2">
                  <span className="font-display text-2xl font-extrabold tracking-tight lg:text-4xl">{t(name)}</span>
                  <ArrowUpRight aria-hidden className={`${styles.arrow} size-6 shrink-0`} />
                </span>
                <span className="max-w-sm text-sm leading-relaxed text-luz/80 lg:text-base">{t(description)}</span>
              </span>
            </button>
          ))}
        </div>
        <dialog
          ref={dialog}
          aria-labelledby="registration-title"
          aria-describedby="registration-role registration-announcement"
          className="m-auto w-[90%] max-w-md border border-violeta bg-plomo p-8 text-center text-luz backdrop:bg-noche/85"
        >
          <p id="registration-role" className="font-semibold text-lima">{t(selected)}</p>
          <h2 id="registration-title" className="mt-4 font-display text-3xl font-bold">{t('soon')}</h2>
          <p id="registration-announcement" className="mt-4 leading-relaxed text-luz/80">
            {t('announcement')}
          </p>
          <a
            href="https://www.linkedin.com/company/hackleon/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-cian hover:text-amarillo focus-visible:outline-amarillo"
          >
            {t('followLinkedIn')}
            <ArrowUpRight aria-hidden className="size-5 shrink-0" />
          </a>
          <form method="dialog" className="mt-5">
            <button className="cursor-pointer bg-violeta px-6 py-3 font-semibold text-noche hover:bg-magenta">{t('close')}</button>
          </form>
        </dialog>
      </section>
    </InfoPage>
  )
}
