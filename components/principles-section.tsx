"use client"

import { useRef, useEffect } from "react"
import { HighlightText } from "@/components/highlight-text"
import { useLanguage } from "@/components/language-provider"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

type PrinciplesSectionProps = { standalone?: boolean }

export function PrinciplesSection({ standalone = false }: PrinciplesSectionProps) {
  const { t } = useLanguage()
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const principlesRef = useRef<HTMLDivElement>(null)

  const principles = [
    {
      number: "01",
      titleParts: [
        { text: "PERSONAS", highlight: true },
        { text: " AL CENTRO", highlight: false },
      ],
      description: "Escuchamos a quienes viven los retos y pensamos en las personas que usarán cada propuesta.",
      align: "left",
    },
    {
      number: "02",
      titleParts: [
        { text: "APRENDER", highlight: true },
        { text: " HACIENDO", highlight: false },
      ],
      description: "Experimentamos, compartimos avances y aprendemos tanto de lo que funciona como de lo que no.",
      align: "right",
    },
    {
      number: "03",
      titleParts: [
        { text: "CREAR ", highlight: false },
        { text: "EN EQUIPO", highlight: true },
      ],
      description: "Las perspectivas diferentes abren nuevas preguntas y fortalecen las ideas.",
      align: "left",
    },
    {
      number: "04",
      titleParts: [
        { text: "IMPACTO ", highlight: false },
        { text: "CERCANO", highlight: true },
      ],
      description: "Buscamos propuestas conectadas con necesidades y oportunidades de nuestro entorno.",
      align: "right",
    },
  ]

  useEffect(() => {
    if (!sectionRef.current || !headerRef.current || !principlesRef.current) return

    const ctx = gsap.context(() => {
      // Header slide in
      gsap.from(headerRef.current, {
        x: -60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: headerRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      })

      // Each principle slides in from its aligned side
      const articles = principlesRef.current?.querySelectorAll("article")
      articles?.forEach((article, index) => {
        const isRight = principles[index].align === "right"
        gsap.from(article, {
          x: isRight ? 80 : -80,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: article,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id={standalone ? "manifesto" : "principles"} className="relative scroll-mt-24 py-32 pl-6 md:pl-12 pr-6 md:pr-12">
      {/* Section header */}
      <div ref={headerRef} className="mb-24">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">{t(standalone ? "04 / Principios" : "03 / Principios")}</span>
        <h2 className="mt-4 font-[var(--font-bebas)] text-5xl md:text-7xl tracking-tight">{t("CÓMO QUEREMOS CREAR")}</h2>
      </div>

      {/* Staggered principles */}
      <div ref={principlesRef} className="space-y-24 md:space-y-32">
        {principles.map((principle, index) => (
          <article
            key={index}
            className={`flex flex-col ${
              principle.align === "right" ? "items-end text-right" : "items-start text-left"
            }`}
          >
            {/* Annotation label */}
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-4">
              {principle.number} / {t(principle.titleParts[0].text.split(" ")[0])}
            </span>

            <h3 className="font-[var(--font-bebas)] text-4xl md:text-6xl lg:text-8xl tracking-tight leading-none">
              {principle.titleParts.map((part, i) =>
                part.highlight ? (
                  <HighlightText key={i} parallaxSpeed={0.6}>
                    {t(part.text)}
                  </HighlightText>
                ) : (
                  <span key={i}>{t(part.text)}</span>
                ),
              )}
            </h3>

            {/* Description */}
            <p className="mt-6 max-w-md font-mono text-sm text-muted-foreground leading-relaxed">
              {t(principle.description)}
            </p>

            {/* Decorative line */}
            <div className={`mt-8 h-[1px] bg-border w-24 md:w-48 ${principle.align === "right" ? "mr-0" : "ml-0"}`} />
          </article>
        ))}
      </div>
    </section>
  )
}
