import { Icon } from './icon'
import { SectionHeading } from './section-heading'

const FAQS = [
  {
    q: '¿Qué es un hackathon?',
    a: 'Un evento intensivo en el que equipos multidisciplinares diseñan y construyen prototipos para resolver retos concretos en un tiempo limitado.',
  },
  {
    q: '¿Necesito saber programar?',
    a: 'No. Los equipos necesitan también perfiles de diseño, negocio, comunicación o conocimiento del sector. Lo importante son las ganas de construir.',
  },
  {
    q: '¿Puedo inscribirme sin equipo?',
    a: 'Sí. Al inicio del evento habrá un espacio para conocer a otras personas participantes y formar equipos equilibrados.',
  },
  {
    q: '¿Cuándo y dónde se celebra la próxima edición?',
    a: 'Se celebrará en León. La fecha y la sede se anunciarán próximamente en esta web y en nuestros canales.',
  },
  {
    q: '¿Tiene coste participar?',
    a: 'Las condiciones de participación se publicarán junto a la convocatoria oficial.',
  },
  {
    q: '¿Cómo puede colaborar mi empresa?',
    a: 'Proponiendo retos, aportando mentores, patrocinando premios o apoyando a la comunidad durante el año. Escríbenos y lo hablamos.',
  },
]

export function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="mx-auto grid max-w-[1440px] gap-12 border-t border-luz/10 px-4 py-24 md:px-8 md:py-32 lg:grid-cols-12"
    >
      <div className="lg:col-span-4">
        <SectionHeading id="faq-title" kicker="Preguntas frecuentes" title="Dudas, resueltas." />
      </div>
      <div className="flex flex-col lg:col-span-7 lg:col-start-6">
        {FAQS.map((f) => (
          <details key={f.q} className="group border-t border-luz/15 last:border-b">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-xl font-bold tracking-tight marker:hidden md:text-2xl [&::-webkit-details-marker]:hidden">
              {f.q}
              <span
                aria-hidden="true"
                className="flex size-9 shrink-0 items-center justify-center rounded-full bg-amarillo text-noche transition-[transform,background-color] duration-300 group-open:rotate-45 group-open:bg-magenta group-open:text-noche"
              >
                <Icon name="Plus" className="size-4" />
              </span>
            </summary>
            <p className="max-w-2xl pb-7 pr-12 leading-relaxed text-luz/75">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
