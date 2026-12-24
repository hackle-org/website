import type { Metadata } from 'next'
import { ContactEmail } from '@/components/hackle/contact-email'
import { InfoPage } from '@/components/hackle/info-page'

export const metadata: Metadata = {
  title: 'Política de privacidad | HackLE',
  description: 'Qué datos se usan al visitar la web de HackLE, cómo atendemos tus consultas y cómo ejercer tus derechos.',
}

const linkStyle = 'text-amarillo underline underline-offset-4 hover:text-luz'

export default function PrivacyPage() {
  return (
    <InfoPage>
      <article className="mx-auto max-w-3xl px-4 py-16 md:px-8 md:py-24">
        <h1 className="font-display text-5xl font-extrabold tracking-tight md:text-7xl">
          Política de privacidad<span className="text-magenta">.</span>
        </h1>
        <p className="mt-8 border-l-4 border-amarillo pl-4 leading-relaxed">
          <strong className="text-amarillo">Borrador.</strong> Estamos revisando el reparto
          de responsabilidades y los criterios de conservación.
        </p>
        <div className="mt-12 divide-y divide-luz/15 leading-7 text-luz/85 [&_section]:space-y-4 [&_section]:py-8 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-luz">
          <section>
            <h2>¿Quién se ocupa de tus datos?</h2>
            <p>
              Somos Jaime Alvarado y Miguel Sánchez, fundadores de HackLE. Actuamos como
              corresponsables porque decidimos juntos cómo y para qué usamos los datos
              que nos envías. Puedes dirigirte a cualquiera de los dos en <ContactEmail /> o a través de{' '}
              <a className={linkStyle} href="https://www.linkedin.com/company/hackleon/">HackLE en LinkedIn</a>.
            </p>
          </section>
          <section>
            <h2>Cuando visitas la web</h2>
            <p>
              Puedes consultar el programa y los retos sin registrarte. Esta web no incluye
              formularios de inscripción ni utiliza cookies de publicidad o análisis de audiencia.
            </p>
            <p>
              Usamos GitHub Pages para mostrarte la web. Al recibir la petición de tu navegador,
              GitHub registra y conserva tu dirección IP para proteger el servicio. Consulta la{' '}
              <a className={linkStyle} href="https://docs.github.com/es/site-policy/privacy-policies/github-general-privacy-statement">
                política de privacidad de GitHub
              </a>{' '}
              para conocer sus criterios de conservación y las garantías que aplica cuando
              trata datos fuera del Espacio Económico Europeo.
            </p>
          </section>
          <section>
            <h2>Cuando nos escribes</h2>
            <p>
              Si nos escribes por correo, recibimos tu dirección, el nombre que figura como remitente
              y tu mensaje. En LinkedIn vemos tu nombre, la información visible de tu perfil
              y tu mensaje. Usamos esos datos para responderte y hacer seguimiento de tu consulta.
              La base jurídica propuesta es nuestro interés legítimo en atender las preguntas
              que recibimos sobre HackLE.
            </p>
            <p>
              Si preguntas por la inscripción, responderemos a tu consulta. Escribirnos no
              te inscribe en el evento ni te añade a una lista de avisos.
            </p>
            <p>
              Al resolver la consulta, eliminamos las copias que gestionamos salvo que exista
              una obligación legal de conservarlas. Usamos Gmail para gestionar el correo.
              Puedes consultar cómo conserva y transfiere los datos cada proveedor en las
              políticas de privacidad de{' '}
              <a className={linkStyle} href="https://policies.google.com/privacy?hl=es">Google</a> y{' '}
              <a className={linkStyle} href="https://www.linkedin.com/legal/privacy-policy">LinkedIn</a>.
            </p>
          </section>
          <section>
            <h2>¿Cómo puedes ejercer tus derechos?</h2>
            <p>
              Escríbenos a <ContactEmail /> o por{' '}
              <a className={linkStyle} href="https://www.linkedin.com/company/hackleon/">mensaje privado en LinkedIn</a>{' '}
              e indica qué necesitas y a qué conversación te refieres. Puedes pedir acceso a
              tus datos, corregirlos, solicitar su eliminación, oponerte a su uso o pedir que
              lo limitemos. También puedes solicitar la portabilidad cuando corresponda.
            </p>
            <p>
              Si crees que hemos vulnerado tus derechos, puedes presentar una reclamación
              ante la{' '}
              <a className={linkStyle} href="https://www.aepd.es/preguntas-frecuentes/13-reclamaciones/FAQ-1301-como-puedo-interponer-una-reclamacion-si-han-vulnerado-mis-datos-de-caracter-personal">
                Agencia Española de Protección de Datos
              </a>.
            </p>
          </section>
        </div>
      </article>
    </InfoPage>
  )
}
