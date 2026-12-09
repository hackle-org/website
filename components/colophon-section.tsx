"use client"

import { useRef, useEffect } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Github, Linkedin } from "lucide-react"
import { useLanguage } from "@/components/language-provider"

gsap.registerPlugin(ScrollTrigger)

export function SiteFooter({ standalone = false, topHref: customTopHref }: { standalone?: boolean; topHref?: string }) {
  const { t } = useLanguage()
  const homeHref = standalone ? "/#hero" : "#hero"
  const topHref = customTopHref ?? (standalone ? "#manifesto-top" : "#hero")
  const faqHref = standalone ? "/#faq" : "#faq"
  const footerContainerRef = useRef<HTMLFooterElement>(null)
  const footerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const footerContent = footerRef.current
    if (!footerContainerRef.current || !footerContent) return

    const ctx = gsap.context(() => {
      gsap.from(footerContent, {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: footerContent,
          start: "top 95%",
          toggleActions: "play none none reverse",
        },
      })
    }, footerContainerRef)

    return () => ctx.revert()
  }, [])

  return (
    <footer
      ref={footerContainerRef}
      id="colophon"
      className="relative scroll-mt-24 border-t border-border/30 pt-4 pb-4 pl-6 pr-6 md:pl-12 md:pr-12"
    >
      <div ref={footerRef}>
        <div className="flex flex-col justify-between gap-8 border-b border-border/20 pt-4 pb-10 md:flex-row md:items-center">
          <a
            href={homeHref}
            aria-label={t("Volver al inicio de HackLE 2027")}
            className="inline-flex w-fit items-start gap-1 text-foreground transition-colors hover:text-accent"
          >
            <span className="font-[var(--font-bebas)] text-4xl leading-none tracking-[0.08em] md:text-5xl">HACKLE</span>
            <span className="flex self-stretch flex-col justify-between font-[var(--font-bebas)] text-[18px] leading-[0.85] text-foreground md:text-[22px]">
              <span>20</span>
              <span>27</span>
            </span>
          </a>
          <p className="max-w-sm font-serif text-lg leading-tight text-foreground md:text-right md:text-xl">
            {t("Ideas que crecen cuando las construimos en equipo.")}
          </p>
        </div>

        <div className="grid grid-cols-1 items-center gap-6 border-b border-border/20 py-5 md:grid-cols-3 md:gap-4">
          <p className="order-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground md:order-1">
            {t("© 2027 HackLE. Todos los derechos reservados.")}
          </p>
          <div className="order-1 mx-auto inline-flex items-center gap-3 md:order-2">
            <a
              href="https://www.linkedin.com/company/hackleon/home"
              aria-label={t("LinkedIn de HackLE")}
              className="inline-flex size-9 items-center justify-center text-foreground transition-colors hover:text-accent"
            >
              <Linkedin aria-hidden="true" className="size-5" />
            </a>
            <a
              href="https://github.com/HackLE-org"
              aria-label={t("GitHub de HackLE")}
              className="inline-flex size-9 items-center justify-center text-foreground transition-colors hover:text-accent"
            >
              <Github aria-hidden="true" className="size-5" />
            </a>
          </div>
          <a
            href={topHref}
            className="order-2 font-mono text-[10px] font-semibold uppercase tracking-widest text-foreground transition-colors hover:text-accent md:order-3 md:justify-self-end"
          >
            {t("↑ Volver arriba")}
          </a>
        </div>

        <nav aria-label={t("Enlaces del pie de página")} className="flex flex-wrap gap-x-8 gap-y-3 py-5">
          <a href="/manifiesto" className="font-mono text-[10px] font-semibold text-muted-foreground transition-colors hover:text-accent">
            {t("Manifiesto")}
          </a>
          <a href="/inscripcion" className="font-mono text-[10px] font-semibold text-muted-foreground transition-colors hover:text-accent">
            {t("Inscripción")}
          </a>
          <a href={faqHref} className="font-mono text-[10px] font-semibold text-muted-foreground transition-colors hover:text-accent">
            {t("Preguntas frecuentes")}
          </a>
        </nav>
      </div>
    </footer>
  )
}
