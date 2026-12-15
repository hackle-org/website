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

const RETOS = [
  {
    title: 'Retos por anunciar',
    question: 'Compartiremos más información cuando la convocatoria esté definida.',
    layout: 'lg:col-span-12',
    accent: 'text-cian',
    motif: Rose,
  },
]

export function Challenges() {
  return (
    <section id="retos" aria-labelledby="retos-title" className="bg-plomo text-luz">
      <div className="mx-auto max-w-[1440px] px-4 py-20 md:px-8 md:py-28">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="retos-title"
            kicker="Retos"
            kickerClassName="text-amarillo"
            title="Los retos se anunciarán más adelante."
          />
          <p className="max-w-lg leading-relaxed text-pretty text-luz/80 lg:max-w-xs xl:max-w-sm">
            La información se publicará cuando esté confirmada.
          </p>
        </div>

        <div className="mt-10 grid gap-2 md:mt-14 md:grid-cols-2 md:gap-3 lg:grid-cols-12">
          {RETOS.map(({ title, question, layout, accent, motif: Motif }) => (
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
                  En preparación
                </p>
                <h3 className="font-display text-[clamp(1.75rem,11.5cqi,2.5rem)] leading-[0.98] font-extrabold tracking-tight text-balance">
                  {title}
                </h3>
                <p className="mt-3 max-w-md leading-relaxed text-pretty text-luz/80">{question}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
