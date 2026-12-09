"use client"

import { useRef, useEffect } from "react"
import { useLanguage } from "@/components/language-provider"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const experiments = [
  {
    title: "Explora el reto",
    medium: "Comprende el contexto",
    description: "Investiga el desafío, escucha otras perspectivas y define qué oportunidad quieres abordar.",
  },
  {
    title: "Forma un equipo",
    medium: "Suma habilidades",
    description: "Combina miradas distintas y encuentra un objetivo común para el equipo.",
  },
  {
    title: "Genera ideas",
    medium: "Piensa en posibilidades",
    description: "Propón soluciones, contrástalas y elige una dirección para desarrollar.",
  },
  {
    title: "Crea un prototipo",
    medium: "Hazlo tangible",
    description: "Construye una primera versión que ayude a explicar tu propuesta.",
  },
  {
    title: "Presenta tu propuesta",
    medium: "Cuenta el recorrido",
    description: "Explica el reto, la solución y lo que aprendiste junto a tu equipo.",
  },
  {
    title: "Comparte y mejora",
    medium: "Aprende del feedback",
    description: "Escucha otras opiniones y usa lo aprendido para fortalecer tu idea.",
  },
]

export function WorkSection() {
  const { t } = useLanguage()
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current || !headerRef.current || !gridRef.current) return

    const ctx = gsap.context(() => {
      // Header slide in from left
      gsap.fromTo(
        headerRef.current,
        { x: -60, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headerRef.current,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        },
      )

      const cards = gridRef.current?.querySelectorAll("article")
      if (cards && cards.length > 0) {
        gsap.set(cards, { y: 60, opacity: 0 })
        gsap.to(cards, {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="work" className="relative scroll-mt-24 py-32 pl-6 md:pl-12 pr-6 md:pr-12">
      {/* Section header */}
      <div ref={headerRef} className="mb-16 flex items-end justify-between">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">{t("02 / El proceso")}</span>
          <h2 className="mt-4 font-[var(--font-bebas)] text-5xl md:text-7xl tracking-tight">{t("DE LA IDEA AL PROTOTIPO")}</h2>
        </div>
        <p className="hidden md:block max-w-xs font-mono text-xs text-muted-foreground text-right leading-relaxed">
          {t("Un recorrido colaborativo para entender un desafío, construir una propuesta y compartir lo aprendido.")}
        </p>
      </div>

      {/* Ordered steps */}
      <div
        ref={gridRef}
        className="grid auto-rows-fr grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 xl:grid-cols-3"
      >
        {experiments.map((experiment, index) => (
          <WorkCard
            key={index}
            experiment={{
              ...experiment,
              title: t(experiment.title),
              medium: t(experiment.medium),
              description: t(experiment.description),
            }}
            index={index}
          />
        ))}
      </div>
    </section>
  )
}

function WorkCard({
  experiment,
  index,
}: {
  experiment: {
    title: string
    medium: string
    description: string
  }
  index: number
}) {
  return (
    <article className="group relative flex min-h-[220px] flex-col justify-between overflow-hidden border border-border/40 p-5 transition-colors duration-300 hover:border-accent/60">
      {/* Background layer */}
      <div
        className="pointer-events-none absolute inset-0 bg-accent/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="relative z-10 flex items-start justify-between gap-4">
        <span className="font-mono text-[10px] tracking-widest text-accent">
          {String(index + 1).padStart(2, "0")} / {String(experiments.length).padStart(2, "0")}
        </span>
        <span className="text-right font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          {experiment.medium}
        </span>
      </div>

      <h3 className="relative z-10 mt-8 font-[var(--font-bebas)] text-2xl tracking-tight text-foreground transition-colors duration-300 group-hover:text-accent md:text-4xl">
        {experiment.title}
      </h3>

      <p className="relative z-10 mt-4 max-w-[320px] font-mono text-xs leading-relaxed text-muted-foreground">
        {experiment.description}
      </p>

      {/* Corner line */}
      <div className="absolute top-0 right-0 h-12 w-12 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div className="absolute top-0 right-0 w-full h-[1px] bg-accent" />
        <div className="absolute top-0 right-0 w-[1px] h-full bg-accent" />
      </div>
    </article>
  )
}
