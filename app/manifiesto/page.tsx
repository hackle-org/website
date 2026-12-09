"use client"

import { LanguageSelect, useLanguage } from "@/components/language-provider"
import { SiteFooter } from "@/components/colophon-section"

export default function ManifestoPage() {
  const { t } = useLanguage()

  return (
    <div className="relative min-h-screen">
      <div className="grid-bg fixed inset-0 opacity-30" aria-hidden="true" />
      <a
        href="/"
        aria-label={t("Volver a la página principal de HackLE")}
        className="fixed left-6 top-6 z-50 font-mono text-[10px] uppercase tracking-widest text-muted-foreground transition-colors hover:text-accent"
      >
        ← HackLE 2027
      </a>
      <div className="fixed right-6 top-6 z-50">
        <LanguageSelect />
      </div>

      <div className="relative z-10">
        <main id="manifesto-top">
          <div className="mx-auto max-w-[1600px] px-6 pb-8 pt-28 md:px-12 md:pt-36">
          <header className="mb-20 md:mb-28">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
              {t("HackLE 2027 / Manifiesto")}
            </span>
            <h1 className="mt-4 font-[var(--font-bebas)] text-6xl tracking-tight md:text-8xl">
              {t("Manifiesto")}
            </h1>
          </header>

          <div className="space-y-20 md:space-y-28">
            <section className="grid gap-8 border-t border-border/30 pt-6 md:grid-cols-[minmax(12rem,0.7fr)_minmax(0,1.3fr)] md:gap-12">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">01</span>
                <h2 className="mt-3 font-[var(--font-bebas)] text-4xl tracking-tight md:text-5xl">
                  {t("Por qué HackLE")}
                </h2>
              </div>
              <div className="max-w-3xl space-y-5 font-mono text-sm leading-relaxed text-muted-foreground md:text-base">
                <p>
                  {t("HackLE nace ante la falta de eventos tecnológicos en León y de espacios donde estudiantes, profesionales, organizaciones y empresas puedan conocerse de forma cercana y compartir lo que saben.")}
                </p>
                <p>
                  {t("Queremos que ese encuentro acerque a las personas y las empresas, permita conocer de cerca el sector tecnológico y abra oportunidades para aprender y colaborar.")}
                </p>
              </div>
            </section>

            <section className="grid gap-8 border-t border-border/30 pt-6 md:grid-cols-[minmax(12rem,0.7fr)_minmax(0,1.3fr)] md:gap-12">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">02</span>
                <h2 className="mt-3 font-[var(--font-bebas)] text-4xl tracking-tight md:text-5xl">
                  {t("Un punto de encuentro")}
                </h2>
              </div>
              <div className="max-w-3xl space-y-5 font-mono text-sm leading-relaxed text-muted-foreground md:text-base">
                <p>
                  {t("Partimos de los retos de León, conectamos talento y oportunidades en toda la región y damos la bienvenida a quienes quieran sumarse desde cualquier lugar.")}
                </p>
                <p>
                  {t("En equipos, las personas comparten conocimientos, aprenden haciendo y convierten ideas en prototipos con potencial de impacto.")}
                </p>
                <p>
                  {t("Queremos que quienes participan se lleven algo valioso: nuevas conexiones, experiencia práctica, aprendizaje y propuestas que puedan seguir desarrollándose.")}
                </p>
              </div>
            </section>

            <section className="grid gap-8 border-t border-border/30 pt-6 md:grid-cols-[minmax(12rem,0.7fr)_minmax(0,1.3fr)] md:gap-12">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">03</span>
                <h2 className="mt-3 font-[var(--font-bebas)] text-4xl tracking-tight md:text-5xl">
                  {t("Quiénes lo hacen posible")}
                </h2>
              </div>
              <div className="max-w-3xl space-y-5 font-mono text-sm leading-relaxed text-muted-foreground md:text-base">
                <p>
                  {t("HackLE es posible gracias a")}{" "}
                  <a
                    href="https://www.linkedin.com/in/jaime-alvarado-fernandez/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent underline decoration-accent/50 underline-offset-4 transition-colors hover:text-foreground"
                  >
                    Jaime Alvarado
                  </a>{" "}
                  {t("y")}{" "}
                  <a
                    href="https://www.linkedin.com/in/miguel-sanchez-rodriguez501/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent underline decoration-accent/50 underline-offset-4 transition-colors hover:text-foreground"
                  >
                    Miguel Sánchez
                  </a>
                  {t(", ambos estudiantes de Ingeniería de Datos e Inteligencia Artificial en la")}{" "}
                  <a
                    href="https://www.unileon.es/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-accent"
                  >
                    Universidad de León
                  </a>.
                </p>
              </div>
            </section>
          </div>
          </div>
        </main>
        <SiteFooter standalone />
      </div>
    </div>
  )
}
