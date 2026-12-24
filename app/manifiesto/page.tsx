import { Artwork } from './artwork'
import styles from './page.module.css'
import type { Metadata } from 'next'
import { Nav } from '@/components/hackle/nav'
import { InfoPage } from '@/components/hackle/info-page'
import { Reveal } from '@/components/hackle/reveal'

export const metadata: Metadata = {
  title: 'Manifiesto | HackLE',
  description: 'Los principios que guían cómo colaboramos y creamos en HackLE.',
}

export default function ManifestoPage() {
  return (
    <InfoPage header={<Nav manifesto overlayClassName={styles.overlay} />}>
      <Artwork>
        <section aria-labelledby="page-title" className={styles.cover}>
          <div className={styles.masthead}>
            <p>HackLE 2027</p>
            <h1 id="page-title" className="font-display">
              Manifiesto<span className="text-magenta">.</span>
            </h1>
          </div>
        </section>

        <div className={styles.chapters}>
          <Reveal as="section" id="why-hackle" aria-labelledby="why-hackle-title" className={styles.chapter}>
            <div aria-hidden="true" className={styles.scene}>
              <canvas data-scene="glass" />
            </div>
            <h2 id="why-hackle-title" className="reveal-up font-display">
              <span className="text-magenta">01</span>Por qué HackLE
            </h2>
            <div className={styles.copy}>
              <p>
                La idea de HackLE nació en el verano de 2026, durante el Cyber Bootcamp Málaga. Al ver la cantidad
                de eventos tecnológicos que se celebraban en la ciudad, surgió una pregunta.
              </p>
              <p className="font-bold text-luz">¿Por qué no tener algo así en León?</p>
              <p>
                Como estudiantes, echamos en falta más oportunidades para salir del aula, conocer a profesionales,
                descubrir empresas y enfrentarnos a experiencias diferentes durante nuestra etapa universitaria.
              </p>
              <p>
                Decidimos dar el primer paso y crear aquello que nos habría gustado encontrar. Queremos que las
                próximas generaciones tengan cerca las oportunidades que nosotros tuvimos que buscar fuera.
              </p>
            </div>
          </Reveal>

          <Reveal as="section" id="meeting-point" aria-labelledby="meeting-point-title" className={styles.chapter}>
            <div aria-hidden="true" className={styles.scene}>
              <canvas data-scene="windowLight" />
            </div>
            <h2 id="meeting-point-title" className="reveal-up font-display">
              <span className="text-cian">02</span>Un punto de encuentro
            </h2>
            <div className={styles.copy}>
              <p>
                En León hay talento, empresas y conocimiento. Creemos que hacen falta más espacios que los conecten.
              </p>
              <p>
                HackLE quiere acercar el mundo universitario y el profesional a través de retos reales, dando a los
                participantes la oportunidad de experimentar, equivocarse, aprender y descubrir de lo que son capaces.
              </p>
              <p>
                Queremos que cada persona que participe sienta que ha merecido la pena salir de su rutina, atreverse
                a hacer algo diferente y compartir la experiencia con otras personas.
              </p>
              <p>
                Que quien quiera quedarse en León encuentre oportunidades para hacerlo y quien decida salir tenga
                más herramientas para llegar lejos.
              </p>
            </div>
          </Reveal>

          <Reveal as="section" id="future" aria-labelledby="future-title" className={styles.chapter}>
            <div aria-hidden="true" className={styles.scene}>
              <canvas data-scene="leaves" />
            </div>
            <h2 id="future-title" className="reveal-up font-display">
              <span className="text-lima">03</span>Más allá de un día
            </h2>
            <div className={styles.copy}>
              <p>
                Nuestra ambición es que HackLE se convierta en una cita anual que perdure más allá de quienes
                la organizamos hoy.
              </p>
              <p>
                Soñamos con llevar esta iniciativa también a Ponferrada, nuestra ciudad de origen, y construir una
                comunidad tecnológica que crezca con cada edición, conecte territorios y llegue a convertirse en un
                referente nacional.
              </p>
              <p>
                Nos gustaría que, algún día, quienes hoy participan sean quienes impulsen las próximas iniciativas.
              </p>
            </div>
          </Reveal>

          <Reveal as="section" id="who-makes-it-possible" aria-labelledby="who-makes-it-possible-title" className={styles.chapter}>
            <div aria-hidden="true" className={styles.scene}>
              <canvas data-scene="amber" />
            </div>
            <h2 id="who-makes-it-possible-title" className="reveal-up font-display">
              <span className="text-amarillo">04</span>Dos estudiantes, una iniciativa
            </h2>
            <div className={styles.copy}>
              <p>
                Somos{' '}
                <a
                  href="https://www.linkedin.com/in/jaime-alvarado-fernandez/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-magenta underline decoration-magenta/50 underline-offset-4 transition-colors hover:text-amarillo"
                >
                  Jaime Alvarado
                </a>{' '}
                y{' '}
                <a
                  href="https://www.linkedin.com/in/miguel-sanchez-rodriguez501/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-magenta underline decoration-magenta/50 underline-offset-4 transition-colors hover:text-amarillo"
                >
                  Miguel Sánchez
                </a>
                , dos estudiantes de Ingeniería de Datos e Inteligencia Artificial en la{' '}
                <a
                  href="https://www.unileon.es/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-luz underline decoration-luz/40 underline-offset-4 transition-colors hover:text-cian"
                >
                  Universidad de León
                </a>.
              </p>
              <p>
                Compartimos las ganas de hacer algo por nuestro entorno y de dejar a quienes vienen detrás un lugar
                con más oportunidades de las que encontramos.
              </p>
              <p>
                HackLE es nuestra manera de empezar.
              </p>
            </div>
          </Reveal>
          <Reveal
            as="p"
            className={`${styles.closing} reveal-up py-[clamp(4rem,10vw,10rem)] text-center font-display text-[length:clamp(2rem,5.6vw,5.5rem)] leading-[1.05] font-extrabold tracking-tight text-balance`}
          >
          Que nadie tenga que <span className="text-amarillo">irse lejos</span> para empezar a{' '}
          <span className="text-cian">llegar lejos.</span>
          </Reveal>
        </div>
      </Artwork>
    </InfoPage>
  )
}
