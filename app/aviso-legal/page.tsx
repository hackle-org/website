import type { Metadata } from 'next'
import Link from 'next/link'
import { ContactEmail } from '@/components/hackle/contact-email'
import { InfoPage } from '@/components/hackle/info-page'

export const metadata: Metadata = {
  title: 'Aviso legal | HackLE',
  description: 'Información sobre la gestión, el alojamiento y el uso de la web de HackLE.',
}

const linkStyle = 'text-amarillo underline underline-offset-4 hover:text-luz'

export default function LegalNoticePage() {
  return (
    <InfoPage>
      <article className="mx-auto max-w-3xl px-4 py-16 md:px-8 md:py-24">
        <h1 className="font-display text-5xl font-extrabold tracking-tight md:text-7xl">
          Aviso legal<span className="text-magenta">.</span>
        </h1>
        <p className="mt-8 border-l-4 border-amarillo pl-4 leading-relaxed">
          <strong className="text-amarillo">Borrador.</strong> Quedan por confirmar los datos
          de titularidad de la web.
        </p>
        <div className="mt-12 divide-y divide-luz/15 leading-7 text-luz/85 [&_section]:space-y-4 [&_section]:py-8 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-luz">
          <section>
            <h2>Titularidad y contacto</h2>
            <p>
              HackLE es una iniciativa estudiantil que organiza un hackathon gratuito en León.
              Puedes escribirnos a <ContactEmail /> o contactar con el equipo a través de{' '}
              <a className={linkStyle} href="https://www.linkedin.com/company/hackleon/">HackLE en LinkedIn</a>.
            </p>
          </section>
          <section>
            <h2>Finalidad de la web</h2>
            <p>
              Aquí publicamos los retos, el programa, las condiciones de inscripción y las formas
              de colaborar. La preinscripción no garantiza una plaza. El equipo organizador
              confirmará la admisión según las condiciones de la convocatoria.
            </p>
          </section>
          <section>
            <h2>Alojamiento</h2>
            <p>
              La web se aloja en GitHub Pages. GitHub registra y almacena la dirección IP de
              quienes visitan la web por motivos de seguridad. Puedes consultar los detalles en la{' '}
              <a className={linkStyle} href="https://docs.github.com/es/pages/getting-started-with-github-pages/what-is-github-pages">
                documentación de GitHub Pages
              </a>.
            </p>
          </section>
          <section>
            <h2>Patrocinios</h2>
            <p>
              Las empresas patrocinadoras pueden aportar productos o servicios para el evento
              y financiar premios en dinero. A cambio, reciben visibilidad en la web.
              Tanto la participación como el material promocional que se
              entrega a los asistentes son gratuitos.
            </p>
          </section>
          <section>
            <h2>Uso de la web</h2>
            <p>
              Consulta las{' '}
              <Link className={linkStyle} href="/condiciones-de-uso">condiciones de uso</Link>{' '}
              para saber cómo utilizar la web y reutilizar sus contenidos.
            </p>
          </section>
          <section id="propiedad-intelectual" className="scroll-mt-16">
            <h2>Propiedad intelectual e industrial</h2>
            <p>
              Los derechos sobre el diseño, los textos, las fotografías y las ilustraciones de
              esta web corresponden a sus autores o a quienes hayan adquirido esos derechos.
              Las marcas y los logotipos de HackLE, de las entidades colaboradoras y de los
              patrocinadores pertenecen a sus respectivos titulares.
            </p>
            <p>
              Si quieres copiar, modificar o publicar un contenido, consulta su licencia.
              Si ni la licencia ni la ley permiten el uso que tienes previsto, solicita
              autorización al titular de los derechos.
            </p>
            <p>
              Para reutilizar el código fuente de la web, consulta la{' '}
              <a className={linkStyle} href="https://github.com/hackle-org/website/blob/main/LICENSE">licencia GNU GPL v3 del repositorio</a>.
            </p>
            <p>
              Si tienes dudas o crees que algún contenido vulnera tus derechos, escríbenos
              a <ContactEmail /> e indica el contenido y la dirección de la página.
            </p>
          </section>
          <section>
            <h2>Enlaces externos</h2>
            <p>
              La web incluye enlaces a redes sociales y a páginas de entidades colaboradoras y
              patrocinadoras. Cada entidad gestiona su propio sitio y establece sus condiciones
              de uso y privacidad.
            </p>
          </section>
        </div>
      </article>
    </InfoPage>
  )
}
