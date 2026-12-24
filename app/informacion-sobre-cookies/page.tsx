import type { Metadata } from 'next'
import Link from 'next/link'
import { ContactEmail } from '@/components/hackle/contact-email'
import { InfoPage } from '@/components/hackle/info-page'

export const metadata: Metadata = {
  title: 'Información sobre cookies | HackLE',
  description: 'Cómo funciona la web de HackLE sin cookies y qué ocurre al visitar los sitios enlazados.',
}

export default function CookiesPage() {
  return (
    <InfoPage>
      <article className="mx-auto max-w-3xl px-4 py-16 md:px-8 md:py-24">
        <h1 className="font-display text-5xl font-extrabold tracking-tight md:text-7xl">
          Información sobre cookies<span className="text-magenta">.</span>
        </h1>
        <p className="mt-8 border-l-4 border-amarillo pl-4 leading-relaxed">
          <strong className="text-amarillo">HackLE no instala cookies en tu navegador.</strong>{' '}
          Puedes consultar toda la web sin aceptar cookies ni configurar preferencias.
        </p>
        <div className="mt-12 divide-y divide-luz/15 leading-7 text-luz/85 [&_section]:space-y-4 [&_section]:py-8 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-luz">
          <section>
            <h2>¿Qué son las cookies?</h2>
            <p>
              Son pequeños archivos que un sitio web puede guardar en tu navegador para
              recordar información entre visitas, como el idioma que elegiste. También
              pueden servir para medir la audiencia o personalizar anuncios.
            </p>
          </section>
          <section>
            <h2>¿Qué ocurre cuando visitas HackLE?</h2>
            <p>
              No usamos cookies ni otras tecnologías para seguir tu actividad, medir
              visitas o mostrarte publicidad. Alojamos la web en GitHub Pages. Para
              saber cómo gestiona GitHub tu dirección IP al servir las páginas, consulta
              nuestra{' '}
              <Link className="text-amarillo underline underline-offset-4 hover:text-luz" href="/politica-de-privacidad">
                política de privacidad
              </Link>.
            </p>
          </section>
          <section>
            <h2>¿Y si abres un enlace externo?</h2>
            <p>
              Si sigues un enlace a LinkedIn, GitHub o la web de un patrocinador, el sitio
              de destino puede utilizar cookies según su propia política. Puedes revisar,
              bloquear o eliminar las cookies de cada sitio en los ajustes de privacidad
              de tu navegador.
            </p>
            <p>Si tienes dudas sobre esta web, escríbenos a <ContactEmail />.</p>
          </section>
        </div>
      </article>
    </InfoPage>
  )
}
