'use client'

import { LanguageSwitcher } from './language-switcher'
import { useTranslations } from 'next-intl'
import type { ReactNode } from 'react'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { Footer } from '@/components/hackle/contact-footer'
import { LogoMark } from '@/components/hackle/logo-mark'

export function InfoPage({ children }: { children: ReactNode }) {
  const t = useTranslations('infoPage')
  return (
    <div className="relative min-h-screen overflow-clip bg-noche text-luz [--nav-height:4rem]">
      <header className="sticky top-0 z-10 border-b border-luz/10 bg-noche">
        <nav
          aria-label={t('navigation')}
          className="mx-auto flex h-[var(--nav-height)] max-w-[1440px] items-center justify-between gap-2 px-4 md:px-8"
        >
          <Link href="/#inicio" className="inline-flex min-h-11 items-center gap-2 font-display text-xs font-extrabold uppercase text-luz transition-colors hover:text-amarillo sm:gap-3 sm:text-base">
            <ArrowLeft aria-hidden="true" className="size-5 shrink-0" strokeWidth={2} />
            {t('back')}
          </Link>
          <div className="flex shrink-0 items-center gap-2 sm:gap-6">
            <LanguageSwitcher />
            <Link href="/#inicio" className="flex items-center gap-2.5" aria-label={t('home')}>
              <LogoMark className="size-9" />
              <span className="font-display text-xl font-extrabold tracking-tight">
                {t.rich('wordmark', { span0: chunks => <span className="text-magenta">{chunks}</span> })}
              </span>
            </Link>
          </div>
        </nav>
      </header>

      <main>{children}</main>

      <Footer />
    </div>
  )
}
