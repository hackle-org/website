"use client"

import { LanguageSelect, useLanguage } from "@/components/language-provider"
import { SiteFooter } from "@/components/colophon-section"

const reasons = [
  {
    number: "01",
    title: "Conecta con talento",
    description: "Acércate a personas con perfiles e intereses distintos que comparten ideas y aprenden haciendo.",
  },
  {
    number: "02",
    title: "Comparte retos reales",
    description: "Propón desafíos, aporta contexto o suma experiencia al proceso de creación.",
  },
  {
    number: "03",
    title: "Apoya la innovación local",
    description: "Contribuye a crear un espacio tecnológico colaborativo en León.",
  },
]

const waysToHelp = [
  {
    title: "Financiación y recursos",
    description: "Ayuda a cubrir las necesidades del encuentro y aporta herramientas útiles para los equipos.",
  },
  {
    title: "Retos y conocimiento",
    description: "Acerca un desafío real, comparte experiencia o participa como mentor durante el proceso.",
  },
  {
    title: "Espacios y tecnología",
    description: "Contribuye con espacios, equipamiento o servicios que faciliten el trabajo colaborativo.",
  },
]

export default function SponsorPage() {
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
        <main id="sponsor-top">
          <div className="mx-auto max-w-[1600px] px-6 pb-24 pt-32 md:px-12 md:pt-36">
            <header className="mb-24 max-w-5xl md:mb-32">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
                {t("HackLE 2027 / Patrocinio")}
              </span>
              <h1 className="mt-5 font-[var(--font-bebas)] text-6xl leading-[0.9] tracking-tight md:text-8xl lg:text-9xl">
                {t("Impulsa ideas.")}<br />
                <span className="text-accent">{t("Conecta con talento.")}</span>
              </h1>
              <p className="mt-8 max-w-3xl font-mono text-sm leading-relaxed text-muted-foreground md:text-base">
                {t("Tu organización puede ayudar a crear un espacio donde empresas, estudiantes y profesionales exploran retos, comparten experiencia y convierten ideas en prototipos.")}
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-6">
                <a
                  href="https://www.linkedin.com/company/hackleon/home"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center border border-accent/70 px-6 py-3 font-mono text-xs uppercase tracking-widest text-accent transition-colors hover:bg-accent hover:text-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4"
                >
                  {t("Hablemos de patrocinio")}
                </a>
                <a
                  href="/documents/dossier-patrocinio-hackle-2027.pdf"
                  download="dossier-patrocinio-hackle-2027.pdf"
                  className="inline-flex items-center border border-foreground/20 px-6 py-3 font-mono text-xs uppercase tracking-widest text-foreground transition-colors hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4"
                >
                  {t("Descargar dossier")}
                </a>
                <a
                  href="/#sponsors"
                  className="font-mono text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
                >
                  {t("Ver patrocinadores actuales")}
                </a>
              </div>
            </header>

            <section aria-labelledby="sponsor-reasons-title" className="grid gap-8 border-t border-border/30 pt-6 md:grid-cols-[minmax(12rem,0.7fr)_minmax(0,1.3fr)] md:gap-12">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">01 / {t("Por qué patrocinar")}</span>
                <h2 id="sponsor-reasons-title" className="mt-3 font-[var(--font-bebas)] text-4xl tracking-tight md:text-5xl">
                  {t("Una colaboración con impacto cercano")}
                </h2>
              </div>
              <div>
                <p className="max-w-3xl font-mono text-sm leading-relaxed text-muted-foreground md:text-base">
                  {t("HackLE reúne a estudiantes, profesionales, organizaciones y empresas para explorar retos, crear equipos y desarrollar prototipos. Patrocinar el encuentro ayuda a impulsar ese espacio y acerca a tu organización a la comunidad tecnológica de León.")}
                </p>
                <div className="mt-10 grid gap-8 md:grid-cols-3">
                  {reasons.map((reason) => (
                    <article key={reason.number} className="border-t border-border/40 pt-4">
                      <span className="font-mono text-[10px] tracking-[0.3em] text-accent">{reason.number}</span>
                      <h3 className="mt-4 font-[var(--font-bebas)] text-2xl tracking-wide md:text-3xl">{t(reason.title)}</h3>
                      <p className="mt-3 font-mono text-xs leading-relaxed text-muted-foreground">{t(reason.description)}</p>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            <section aria-labelledby="sponsor-ways-title" className="mt-24 grid gap-8 border-t border-border/30 pt-6 md:mt-32 md:grid-cols-[minmax(12rem,0.7fr)_minmax(0,1.3fr)] md:gap-12">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">02 / {t("Formas de colaborar")}</span>
                <h2 id="sponsor-ways-title" className="mt-3 font-[var(--font-bebas)] text-4xl tracking-tight md:text-5xl">
                  {t("Aporta a tu manera")}
                </h2>
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                {waysToHelp.map((way) => (
                  <article key={way.title} className="border border-border/40 bg-card/30 p-5 md:p-6">
                    <h3 className="font-[var(--font-bebas)] text-2xl tracking-wide">{t(way.title)}</h3>
                    <p className="mt-3 font-mono text-xs leading-relaxed text-muted-foreground">{t(way.description)}</p>
                  </article>
                ))}
              </div>
            </section>

            <section id="sponsor-contact" aria-labelledby="sponsor-contact-title" className="mt-24 border-t border-border/30 pt-6 md:mt-32">
              <div className="grid gap-8 md:grid-cols-[minmax(12rem,0.7fr)_minmax(0,1.3fr)] md:gap-12">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">03 / {t("Siguiente paso")}</span>
                  <h2 id="sponsor-contact-title" className="mt-3 font-[var(--font-bebas)] text-4xl tracking-tight md:text-5xl">
                    {t("Diseñemos una colaboración")}
                  </h2>
                </div>
                <div className="max-w-3xl">
                  <p className="font-mono text-sm leading-relaxed text-muted-foreground md:text-base">
                    {t("No hay una fórmula única. Cuéntanos qué quieres impulsar y qué puede aportar tu organización; podemos explorar una propuesta y acordar la presencia de marca y participación adecuadas.")}
                  </p>
                  <a
                    href="https://www.linkedin.com/company/hackleon/home"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex items-center border border-foreground/20 px-6 py-3 font-mono text-xs uppercase tracking-widest text-foreground transition-colors hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4"
                  >
                    {t("Contactar por LinkedIn")}
                  </a>
                </div>
              </div>
            </section>
          </div>
        </main>
        <SiteFooter standalone topHref="#sponsor-top" />
      </div>
    </div>
  )
}
