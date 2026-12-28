'use client'

import { LanguageSwitcher } from './language-switcher'
import { useTranslations } from 'next-intl'
import type { ReactNode } from 'react'
import Link from 'next/link'
import { Footer } from '@/components/hackle/contact-footer'
import { LogoMark } from '@/components/hackle/logo-mark'

type InfoPageProps = {
  children: ReactNode
  backHref?: string
  header?: ReactNode
}

export function InfoPage({ children, backHref = '/', header }: InfoPageProps) {
  const t = useTranslations('infoPage')
  return (
    <div id="inicio" className="relative min-h-screen overflow-clip bg-noche text-luz">
      {header ?? (
        <header className="sticky top-0 z-10 border-b border-luz/10 bg-noche">
          <nav
            aria-label={t('navigation')}
            className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 md:px-8"
          >
            <a href="#inicio" className="flex items-center gap-2.5" aria-label={t('home')}>
              <LogoMark className="size-9" />
              <span className="font-display text-xl font-extrabold tracking-tight">{t.rich('wordmark', { span0: chunks => <span className="text-magenta">{chunks}</span> })}</span>
            </a>
            <LanguageSwitcher />
            <Link prefetch={false} href={backHref} className="text-xs sm:text-sm font-semibold text-luz/70 transition-colors hover:text-amarillo">{t.rich('back', { span0: chunks => <span aria-hidden="true">{chunks}</span> })}</Link>
          </nav>
        </header>
      )}

      <main>{children}</main>

      <Footer />
    </div>
  )
}
