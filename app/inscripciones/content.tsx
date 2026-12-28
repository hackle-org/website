'use client'

import { ArrowUpRight, CodeXml, HandHeart } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useRef, useState } from 'react'
import { InfoPage } from '@/components/hackle/info-page'

const roles = [
  { name: 'participant', description: 'project', Icon: CodeXml, shape: 'rounded-full bg-cian' },
  { name: 'volunteer', description: 'help', Icon: HandHeart, shape: 'rounded-t-full bg-lima' },
] as const

export default function Content() {
  const t = useTranslations('registration')
  const dialog = useRef<HTMLDialogElement>(null)
  const [selected, setSelected] = useState<(typeof roles)[number]['name']>('participant')

  return (
    <InfoPage>
      <section className="mx-auto max-w-6xl px-4 py-14 md:px-8 md:py-24">
        <h1 className="max-w-3xl font-display text-5xl font-extrabold tracking-tight text-balance md:text-7xl">
          {t('heading')}
        </h1>
        <div className="mt-10 grid gap-5 md:mt-16 md:grid-cols-2">
          {roles.map(({ name, description, Icon, shape }) => (
            <button
              key={name}
              type="button"
              aria-haspopup="dialog"
              onClick={() => {
                setSelected(name)
                dialog.current?.showModal()
              }}
              className="group flex cursor-pointer flex-col items-start border border-luz/15 bg-plomo p-6 text-left transition-colors hover:border-violeta focus-visible:outline-amarillo md:p-10"
            >
              <span className="flex w-full items-start justify-between">
                <span className={`grid size-16 place-items-center text-noche md:size-24 ${shape}`}>
                  <Icon aria-hidden className="size-8 md:size-11" />
                </span>
                <ArrowUpRight aria-hidden className="size-8 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </span>
              <span className="mt-7 font-display text-3xl font-bold md:text-4xl">{t(name)}</span>
              <span className="mt-3 max-w-sm leading-relaxed text-luz/80">{t(description)}</span>
            </button>
          ))}
        </div>
        <dialog
          ref={dialog}
          aria-labelledby="registration-title"
          aria-describedby="registration-role"
          className="m-auto w-[90%] max-w-md border border-violeta bg-plomo p-8 text-center text-luz backdrop:bg-noche/85"
        >
          <p id="registration-role" className="font-semibold text-lima">{t(selected)}</p>
          <h2 id="registration-title" className="mt-4 font-display text-3xl font-bold">{t('soon')}</h2>
          <form method="dialog" className="mt-8">
            <button className="cursor-pointer bg-violeta px-6 py-3 font-semibold text-noche hover:bg-magenta">{t('close')}</button>
          </form>
        </dialog>
      </section>
    </InfoPage>
  )
}
