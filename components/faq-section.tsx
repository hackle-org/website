"use client"

import { useLanguage } from "@/components/language-provider"

const faqGroups = [
  {
    title: "El evento",
    questions: [
      {
        question: "¿Cuándo se celebra?",
        answer: "HackLE tendrá lugar en 2027. La fecha concreta está por confirmar.",
      },
      {
        question: "¿Dónde se celebra?",
        answer: "La sede todavía está por confirmar. Publicaremos la ubicación cuando esté definida.",
      },
    ],
  },
  {
    title: "Participar",
    questions: [
      {
        question: "¿Quién puede participar?",
        answer: "Los criterios de participación aún están por confirmar. Los publicaremos junto con la información de inscripción.",
      },
      {
        question: "¿Se conceden créditos ECTS por participar?",
        answer: "El reconocimiento de créditos ECTS está pendiente de confirmación. Publicaremos los detalles cuando estén definidos.",
      },
      {
        question: "¿Qué necesito llevar?",
        answer: "Curiosidad y ganas de compartir. Llevar una idea es opcional: partiremos de un reto común. Los materiales necesarios se anunciarán cuando estén definidos.",
      },
    ],
  },
  {
    title: "Equipos y colaboración",
    questions: [
      {
        question: "¿Puedo participar como mentor o mentora?",
        answer: "Sí. Puedes aportar tu experiencia y acompañar a los equipos durante el desarrollo de sus ideas. Compartiremos próximamente los detalles y cómo inscribirte.",
      },
      {
        question: "¿Cómo funcionan los equipos?",
        answer: "Los equipos se organizarán en torno a un reto común, combinando distintas perspectivas. La dinámica de formación y la posibilidad de acudir con un equipo ya formado están por confirmar; compartiremos los detalles antes del evento.",
      },
      {
        question: "¿Cómo puedo participar como voluntario o voluntaria?",
        answer: "Estamos definiendo cómo será la colaboración y qué tareas habrá. Publicaremos próximamente los detalles y cómo apuntarse.",
      },
    ],
  },
  {
    title: "Plazas e inscripción",
    questions: [
      {
        question: "¿Cuántas plazas hay?",
        answer: "El número de plazas todavía está por confirmar. Publicaremos el dato cuando esté definido.",
      },
      {
        question: "¿Cuándo abren las inscripciones?",
        answer: "Las inscripciones todavía no están abiertas. Publicaremos los detalles próximamente.",
      },
    ],
  },
]

export function FaqSection() {
  const { t } = useLanguage()

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="relative scroll-mt-24 border-t border-border/30 pt-24 pb-4 pl-6 pr-6 md:pl-12 md:pr-12"
    >
      <div className="mb-12">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
          {t("05 / Preguntas frecuentes")}
        </span>
        <h2 id="faq-title" className="mt-4 font-[var(--font-bebas)] text-5xl tracking-tight md:text-7xl">
          {t("PREGUNTAS FRECUENTES")}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-8 xl:gap-6">
        {faqGroups.map((group) => (
          <div key={group.title}>
            <div className="mb-4 flex items-center gap-4">
              <h3 className="whitespace-nowrap font-mono text-[10px] font-semibold uppercase tracking-[0.3em] text-accent">
                {t(group.title)}
              </h3>
              <span aria-hidden="true" className="h-px flex-1 bg-border/50" />
            </div>

            <div className="space-y-2">
              {group.questions.map(({ question, answer }) => (
                <details
                  key={question}
                  className="group border border-border/60 transition-colors hover:border-accent/70 open:border-accent/70"
                >
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 font-sans text-sm font-medium leading-snug text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 [&::-webkit-details-marker]:hidden">
                    <span>{t(question)}</span>
                    <span
                      aria-hidden="true"
                      className="grid size-7 shrink-0 place-items-center border border-border/70 font-mono text-base leading-none text-accent transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="px-4 pb-4 font-mono text-xs leading-relaxed text-muted-foreground">
                    {t(answer)}
                  </p>
                </details>
              ))}
            </div>
          </div>
        ))}
      </div>

      <p className="mt-10 text-center font-mono text-xs text-muted-foreground">
        {t("¿Tienes otras preguntas?")}{" "}
        {t("Puedes contactarnos a través de las")}{" "}
        <a
          href="https://www.linkedin.com/company/hackleon/home"
          className="font-semibold text-accent underline underline-offset-4 transition-colors hover:text-foreground"
        >
          {t("redes sociales")}
        </a>.
      </p>
    </section>
  )
}
