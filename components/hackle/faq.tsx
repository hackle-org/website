import { ContactEmail } from './contact-email'
import { Icon } from './icon'
import { SectionHeading } from './section-heading'

const FAQS = [
  {
    q: '¿Qué es un hackathon?',
    a: 'Un evento intensivo en el que equipos multidisciplinares diseñan y construyen prototipos para resolver retos concretos en un tiempo limitado.',
  },
  {
    q: '¿Necesito saber programar?',
    a: 'No hace falta saber programar para participar, aunque tener nociones básicas ayuda a colaborar mejor con tu equipo. También se necesitan perfiles de diseño, negocio, comunicación o conocimiento del sector. Lo importante son las ganas de construir.',
  },
  {
    q: '¿Puedo inscribirme sin equipo?',
    a: 'Sí. Al inicio del evento habrá un espacio para conocer a otras personas participantes y formar equipos equilibrados.',
  },
  {
    q: '¿Cuándo y dónde se realiza?',
    a: 'La próxima edición tendrá lugar en 2027 en la EIIIA, en el Campus de Vegazana de León. La fecha concreta se anunciará cuando esté confirmada.',
  },
  {
    q: '¿La preinscripción me asegura una plaza?',
    a: 'No. La preinscripción nos ayuda a conocer el interés, pero la plaza solo quedará confirmada cuando recibas la confirmación de la organización. Publicaremos los detalles del proceso con la convocatoria.',
  },
  {
    q: 'Si hay más solicitudes que plazas, ¿cómo se elegirán las personas participantes?',
    a: 'El aforo y los criterios de asignación se comunicarán junto con la convocatoria, antes de abrir la inscripción.',
  },
  {
    q: '¿Qué hay que llevar?',
    a: 'Es obligatorio llevar un portátil y su cargador para trabajar en el proyecto. Avisaremos si hace falta algún material adicional.',
  },
  {
    q: '¿Tiene coste participar?',
    a: 'No. Participar en HackLE es gratuito.',
  },
  {
    q: '¿Cómo puede colaborar mi empresa?',
    a: 'Puedes proponer un reto, ofrecer mentoría o aportar recursos. Cada reto incluye un premio que aporta la empresa que lo propone. Escríbenos y lo hablamos.',
  },
  {
    q: '¿Tienes otras dudas?',
    a: <>Escríbenos a <ContactEmail /> o por LinkedIn y te ayudaremos.</>,
  },
]

export function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="mx-auto grid max-w-[1440px] gap-8 border-t border-luz/10 px-4 py-16 md:px-8 md:py-20 lg:grid-cols-12 lg:gap-10"
    >
      <div className="lg:col-span-4 lg:pt-3">
        <SectionHeading id="faq-title" title="Dudas, resueltas." />
      </div>
      <div className="flex flex-col gap-x-8 md:grid md:grid-cols-2 md:items-start lg:col-span-7 lg:col-start-6">
        {[0, 1].map((column) => (
          <div key={column} className="contents md:block">
            {FAQS.map((f, index) => index % 2 === column && (
              <details key={f.q} style={{ order: index }} className="group border-b border-luz/15">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-display text-base font-bold leading-snug tracking-tight marker:hidden md:text-lg [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span
                    aria-hidden="true"
                    className="flex size-8 shrink-0 items-center justify-center rounded-full bg-amarillo text-noche transition-[transform,background-color] duration-300 group-open:rotate-45 group-open:bg-magenta group-open:text-noche"
                  >
                    <Icon name="Plus" className="size-3.5" />
                  </span>
                </summary>
                <p className="max-w-2xl pb-4 pr-10 text-sm leading-relaxed text-luz/75">{f.a}</p>
              </details>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
