import type { Metadata } from 'next'
import Link from 'next/link'
import { ContactEmail } from '@/components/hackle/contact-email'
import { InfoPage } from '@/components/hackle/info-page'

export const metadata: Metadata = {
  title: 'Condiciones de uso | HackLE',
  description: 'Pautas para utilizar la web de HackLE, consultar las convocatorias y reutilizar sus contenidos.',
}

const linkStyle = 'text-amarillo underline underline-offset-4 hover:text-luz'

export default function TermsOfUsePage() {
  return (
    <InfoPage>
      <article className="mx-auto max-w-3xl px-4 py-16 md:px-8 md:py-24">
        <h1 className="font-display text-5xl font-extrabold tracking-tight md:text-7xl">
          Condiciones de uso<span className="text-magenta">.</span>
        </h1>
        <div className="mt-12 divide-y divide-luz/15 leading-7 text-luz/85 [&_section]:space-y-4 [&_section]:py-8 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-luz">
          <section>
            <h2>Uso de la web</h2>
            <p>
              En esta web puedes consultar los retos y el programa de HackLE, informarte sobre
              la inscripción y descubrir cómo colaborar. Al utilizarla, respeta los derechos
              de otras personas y evita acciones que dificulten el acceso de otros visitantes
              o interfieran con el funcionamiento del sitio.
            </p>
          </section>
          <section>
            <h2>Participación en el hackathon</h2>
            <p>
              Estas condiciones se aplican al uso de la web. Para participar en HackLE,
              consulta los requisitos de la convocatoria de tu edición. La participación es
              gratuita y la preinscripción no garantiza una plaza. El equipo organizador
              confirmará la admisión según las condiciones de la convocatoria.
            </p>
          </section>
          <section>
            <h2>Reutilización de contenidos</h2>
            <p>
              Si quieres copiar, modificar o publicar textos, fotografías, ilustraciones
              o código de la web, consulta primero la licencia correspondiente. El{' '}
              <Link className={linkStyle} href="/aviso-legal#propiedad-intelectual">
                apartado de propiedad intelectual e industrial del aviso legal
              </Link>{' '}
              explica cuándo pedir autorización y dónde encontrar la licencia del código fuente.
            </p>
          </section>
          <section>
            <h2>Enlaces externos y privacidad</h2>
            <p>
              Al seguir un enlace a una red social o a la web de una entidad colaboradora
              o patrocinadora, se aplican las condiciones de uso y privacidad de ese sitio.
            </p>
            <p>
              Para saber cómo tratamos tus datos en HackLE, consulta la{' '}
              <Link className={linkStyle} href="/politica-de-privacidad">política de privacidad</Link>{' '}
              y la{' '}
              <Link className={linkStyle} href="/informacion-sobre-cookies">información sobre cookies</Link>.
            </p>
          </section>
          <section>
            <h2>Contacto</h2>
            <p>
              Si tienes dudas sobre estas condiciones o encuentras un problema en la web,
              escríbenos a <ContactEmail />. Si el problema afecta a una página concreta,
              incluye su dirección para que podamos revisarla.
            </p>
          </section>
        </div>
      </article>
    </InfoPage>
  )
}
