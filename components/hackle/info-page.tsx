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
  return (
    <div id="inicio" className="relative min-h-screen overflow-clip bg-noche text-luz">
      {header ?? (
        <header className="sticky top-0 z-10 border-b border-luz/10 bg-noche">
          <nav
            aria-label="Navegación de HackLE"
            className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 md:px-8"
          >
            <a href="#inicio" className="flex items-center gap-2.5" aria-label="HackLE, ir al inicio">
              <LogoMark className="size-9" />
              <span className="font-display text-xl font-extrabold tracking-tight">
                Hack<span className="text-magenta">LE</span>
              </span>
            </a>
            <Link href={backHref} className="text-sm font-semibold text-luz/70 transition-colors hover:text-amarillo">
              <span aria-hidden="true">← </span>Volver a la web
            </Link>
          </nav>
        </header>
      )}

      <main>{children}</main>

      <Footer />
    </div>
  )
}
