'use client'

import { useTranslations } from 'next-intl'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'
import styles from './challenges.module.css'

function Rose() {
  return (
    <div className={styles.rose}>
      {Array.from({ length: 12 }, (_, i) => (
        <span key={i} style={{ rotate: `${i * 30}deg` }} />
      ))}
    </div>
  )
}

/*
Diseño anterior. Se conserva para recuperar las tarjetas cuando estén definidos
el número, las temáticas y las entidades de los retos.

function Data() {
  const levels = [18, 40, 61, 54, 35, 18, 30, 53, 65, 43, 18]
  return (
    <div className={styles.data}>
      {levels.map((level, i) => (
        <span key={i} style={{ '--level': level } as CSSProperties}>
          <span />
        </span>
      ))}
    </div>
  )
}

function Landscape() {
  return (
    <div className={styles.landscape}>
      <span className="bg-amarillo" />
      <span className="bg-violeta" />
      <span className="bg-lima" />
      <span className="bg-cian" />
    </div>
  )
}

function Wellness() {
  return (
    <div className={styles.wellness}>
      <span className={styles.leaves} />
      <span className={styles.cross} />
      <span className={styles.leaves} />
    </div>
  )
}

const RETOS_ANTERIORES = [
  {
    title: 'IA y datos',
    question: '¿Cómo podríamos anticipar las crecidas del río Bernesga a partir de los datos de lluvia?',
    layout: `${styles.tall} lg:col-span-5 lg:row-span-2`,
    accent: 'text-cian',
    motif: Data,
  },
  {
    title: 'Territorio y sostenibilidad',
    question: '¿Cómo podrían los pueblos de León compartir la energía que producen sus placas solares?',
    layout: 'lg:col-span-4',
    accent: 'text-lima',
    motif: Landscape,
  },
  {
    title: 'Patrimonio y cultura',
    question: '¿Cómo contarías las historias de las vidrieras de la Catedral de León a quien no puede verlas?',
    layout: `${styles.tall} lg:col-span-3 lg:row-span-2`,
    accent: 'text-magenta',
    motif: Rose,
  },
  {
    title: 'Salud y bienestar',
    question: '¿Cómo ayudarías a quienes viven solos a pedir una mano a sus vecinos?',
    layout: 'lg:col-span-4',
    accent: 'text-amarillo',
    motif: Wellness,
  },
]

{RETOS_ANTERIORES.map(({ title, question, layout, accent, motif: Motif }, i) => (
  <Reveal
    as="article"
    key={title}
    className={`reveal-up @container flex flex-col gap-6 overflow-hidden bg-noche p-6 xl:p-8 ${styles.pane} ${layout}`}
  >
    <div aria-hidden="true" className={styles.glass}>
      <Motif />
    </div>
    <div>
      <p className={`mb-4 text-xs font-bold tracking-[0.2em] uppercase ${accent}`}>
        Reto {String(i + 1).padStart(2, '0')}
      </p>
      <h3 className="font-display text-[clamp(1.75rem,11.5cqi,2.5rem)] leading-[0.98] font-extrabold tracking-tight text-balance">
        {title}
      </h3>
      <p className="mt-3 max-w-md leading-relaxed text-pretty text-luz/80">{question}</p>
    </div>
  </Reveal>
))}
*/

export function Challenges() {
  const t = useTranslations('challenges')
  const RETOS = [
    {
      title: t('pending'),
      question: t('announcement'),
      layout: 'lg:col-span-12',
      accent: 'text-cian',
      motif: Rose,
    },
  ]
  return (
    <section
      id="retos"
      aria-labelledby="retos-title"
      className="grid min-h-[calc(100dvh-4rem)] -scroll-mt-4 content-center bg-plomo py-4 text-luz"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 md:px-8">
        <SectionHeading
          id="retos-title"
          className={styles.heading}
          title={t('heading')}
        />

        <div className="mt-[clamp(1rem,4svh,3.5rem)] grid gap-3 lg:grid-cols-12">
          {RETOS.map(({ title, question, layout, accent, motif: Motif }) => (
            <Reveal
              as="article"
              key={title}
              className={`reveal-up @container flex flex-col gap-[clamp(0.75rem,2svh,1.5rem)] overflow-hidden bg-noche p-[clamp(1rem,3svh,2rem)] ${styles.pane} ${layout}`}
            >
              <div aria-hidden="true" className={styles.glass}>
                <Motif />
              </div>
              <div>
                <p className={`mb-2 text-xs font-bold tracking-[0.2em] uppercase ${accent}`}>
                  {t('status')}
                </p>
                <h3 className="font-display text-[clamp(1.5rem,9cqi,2.5rem)] leading-[0.98] font-extrabold tracking-tight text-balance">
                  {title}
                </h3>
                <p className="mt-2 max-w-xl leading-relaxed text-pretty text-luz/80">{question}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
