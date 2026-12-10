import type { Metadata } from 'next'
import Link from 'next/link'
import { Footer } from '@/components/hackle/contact-footer'
import { LogoMark } from '@/components/hackle/logo-mark'
import { Reveal } from '@/components/hackle/reveal'

export const metadata: Metadata = {
  title: 'Manifiesto | HackLE',
  description: 'Los principios que guían cómo colaboramos y creamos en HackLE.',
}

export default function ManifestoPage() {
  return (
    <div className="min-h-screen overflow-hidden bg-noche text-luz">
      <header className="relative z-10 border-b border-luz/10 bg-noche">
        <nav
          aria-label="Navegación del manifiesto"
          className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 md:px-8"
        >
          <Link href="/" className="flex items-center gap-2.5" aria-label="HackLE, volver al inicio">
            <LogoMark className="size-9" />
            <span className="font-display text-xl font-extrabold tracking-tight">
              Hack<span className="text-magenta">LE</span>
            </span>
          </Link>
          <Link href="/" className="text-sm font-semibold text-luz/70 transition-colors hover:text-amarillo">
            <span aria-hidden="true">← </span>Volver a la web
          </Link>
        </nav>
      </header>

      <main>
        <section aria-labelledby="manifesto-title" className="relative overflow-hidden border-b border-luz/10">
          <div aria-hidden="true" className="pointer-events-none absolute -right-36 -top-32 size-[34rem] md:right-0 md:top-0">
            <div className="absolute inset-0 rounded-full border border-luz/10" />
            <div className="absolute inset-12 rounded-full border border-cian/20" />
            <div className="absolute inset-24 rounded-full border border-magenta/20" />
            <div className="absolute right-20 top-24 size-12 rotate-45 bg-magenta" />
            <div className="absolute bottom-24 left-20 size-8 rounded-full bg-cian" />
            <div className="absolute bottom-16 right-32 h-16 w-10 rounded-t-full bg-amarillo" />
          </div>

          <div className="relative mx-auto max-w-[1440px] px-4 pb-20 pt-16 md:px-8 md:pb-28 md:pt-24">
            <p className="mb-8 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-magenta">
              <span aria-hidden="true" className="inline-block size-2.5 rotate-45 bg-current" />
              HackLE 2027 / Manifiesto
            </p>
            <div className="grid items-end gap-10 lg:grid-cols-12">
              <h1
                id="manifesto-title"
                className="font-display text-[clamp(4.5rem,14vw,12rem)] font-extrabold leading-[0.78] tracking-[-0.055em] lg:col-span-8"
              >
                Manifiesto<span className="text-magenta">.</span>
              </h1>
              <p className="max-w-sm text-base leading-relaxed text-luz/65 lg:col-span-4 lg:justify-self-end lg:pb-2">
                Ideas en marcha · Hackathon · Comunidad · Futuro
              </p>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-[1440px] px-4 py-8 md:px-8 md:py-14">
          <Reveal
            as="section"
            aria-labelledby="why-hackle"
            className="reveal-up grid gap-8 border-t border-luz/20 py-10 md:py-14 lg:grid-cols-12 lg:gap-10"
          >
            <div className="lg:col-span-4">
              <div className="flex items-center gap-4">
                <span className="grid size-12 shrink-0 place-items-center bg-magenta font-display text-lg font-bold text-noche">01</span>
                <h2 id="why-hackle" className="font-display text-3xl font-bold leading-tight tracking-tight md:text-4xl">
                  Por qué HackLE
                </h2>
              </div>
            </div>
            <div className="space-y-5 text-base leading-relaxed text-luz/75 md:text-lg lg:col-span-7 lg:col-start-6">
              <p>
                HackLE nace ante la falta de eventos tecnológicos en León y de espacios donde estudiantes, profesionales,
                organizaciones y empresas puedan conocerse de forma cercana y compartir lo que saben.
              </p>
              <p>
                Queremos que ese encuentro acerque a las personas y las empresas, permita conocer de cerca el sector
                tecnológico y abra oportunidades para aprender y colaborar.
              </p>
            </div>
          </Reveal>

          <Reveal
            as="section"
            aria-labelledby="meeting-point"
            className="reveal-up grid gap-8 border-t border-luz/20 py-10 md:py-14 lg:grid-cols-12 lg:gap-10"
          >
            <div className="lg:col-span-4">
              <div className="flex items-center gap-4">
                <span className="grid size-12 shrink-0 place-items-center bg-cian font-display text-lg font-bold text-noche">02</span>
                <h2 id="meeting-point" className="font-display text-3xl font-bold leading-tight tracking-tight md:text-4xl">
                  Un punto de encuentro
                </h2>
              </div>
            </div>
            <div className="space-y-5 text-base leading-relaxed text-luz/75 md:text-lg lg:col-span-7 lg:col-start-6">
              <p>
                Partimos de los retos de León, conectamos talento y oportunidades en toda la región y damos la bienvenida
                a quienes quieran sumarse desde cualquier lugar.
              </p>
              <p>
                En equipos, las personas comparten conocimientos, aprenden haciendo y convierten ideas en prototipos con
                potencial de impacto.
              </p>
              <p>
                Queremos que quienes participan se lleven algo valioso: nuevas conexiones, experiencia práctica,
                aprendizaje y propuestas que puedan seguir desarrollándose.
              </p>
            </div>
          </Reveal>

          <Reveal
            as="section"
            aria-labelledby="who-makes-it-possible"
            className="reveal-up grid gap-8 border-y border-luz/20 py-10 md:py-14 lg:grid-cols-12 lg:gap-10"
          >
            <div className="lg:col-span-4">
              <div className="flex items-center gap-4">
                <span className="grid size-12 shrink-0 place-items-center bg-amarillo font-display text-lg font-bold text-noche">03</span>
                <h2
                  id="who-makes-it-possible"
                  className="font-display text-3xl font-bold leading-tight tracking-tight md:text-4xl"
                >
                  Quiénes lo hacen posible
                </h2>
              </div>
            </div>
            <div className="text-base leading-relaxed text-luz/75 md:text-lg lg:col-span-7 lg:col-start-6">
              <p>
                HackLE es posible gracias a{' '}
                <a
                  href="https://www.linkedin.com/in/jaime-alvarado-fernandez/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-magenta underline decoration-magenta/50 underline-offset-4 transition-colors hover:text-amarillo"
                >
                  Jaime Alvarado
                </a>{' '}
                y{' '}
                <a
                  href="https://www.linkedin.com/in/miguel-sanchez-rodriguez501/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-magenta underline decoration-magenta/50 underline-offset-4 transition-colors hover:text-amarillo"
                >
                  Miguel Sánchez
                </a>
                , ambos estudiantes de Ingeniería de Datos e Inteligencia Artificial en la{' '}
                <a
                  href="https://www.unileon.es/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-luz underline decoration-luz/40 underline-offset-4 transition-colors hover:text-cian"
                >
                  Universidad de León
                </a>.
              </p>
            </div>
          </Reveal>
        </div>
      </main>

      <Footer />
    </div>
  )
}
