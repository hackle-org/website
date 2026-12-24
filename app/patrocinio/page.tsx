import { existsSync } from 'node:fs'
import { join } from 'node:path'
import type { Metadata } from 'next'
import Image from 'next/image'
import type { CSSProperties } from 'react'
import { Icon } from '@/components/hackle/icon'
import { InfoPage } from '@/components/hackle/info-page'
import { Reveal } from '@/components/hackle/reveal'
import { publicAsset } from '@/lib/public-asset'
import styles from './page.module.css'

export const metadata: Metadata = {   
  description: 'Participa en la primera edición de HackLE en León. Consulta las opciones de patrocinio y contacta con el equipo.',
}

const DOSSIER = 'dossier-patrocinio.pdf'
const options = [
  {
    title: 'Propón un reto',
    color: 'bg-magenta rounded-t-full',
    text: 'Cuéntanos qué problema te gustaría resolver. Como parte del reto, tu empresa aportará un premio en dinero o en especie para el equipo ganador.',
    prepare: 'El problema, a quién afecta, los criterios de evaluación y el premio que aportarás al equipo ganador.',
  },
  {
    title: 'Ofrece mentoría',
    color: 'bg-cian rounded-full',
    text: 'Invita a profesionales de tu empresa a orientar a los equipos. Indícanos su especialidad y cuánto tiempo pueden dedicar.',
    prepare: 'Los perfiles disponibles, sus especialidades y el tiempo que pueden dedicar.',
  },
  {
    title: 'Aporta recursos',
    color: 'bg-lima rounded-tr-full',
    text: 'Puedes prestar material, facilitar licencias de software o hacer una aportación económica para cubrir la comida, la bebida u otros gastos del hackathon.',
    prepare: 'Qué material o licencias puedes facilitar, cuánto te gustaría aportar o qué gastos te interesa cubrir.',
  },
]

function ContactLink() {
  return (
    <a
      href="https://www.linkedin.com/company/hackleon/home"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex w-fit items-center gap-3 bg-lima px-5 py-4 text-sm font-bold text-noche transition-colors hover:bg-amarillo focus-visible:bg-amarillo"
    >
      <Icon name="LinkedIn" className="size-5" />
      Escríbenos por LinkedIn
      <Icon name="ArrowUpRight" className={`size-4 ${styles.linkArrow}`} />
    </a>
  )
}

export default function SponsorshipPage() {
  const available = existsSync(join(process.cwd(), 'public', DOSSIER))

  return (
    <InfoPage backHref="/#patrocinadores">
      <section className="mx-auto grid max-w-[1440px] items-center gap-10 px-4 py-14 md:px-8 lg:grid-cols-[1.25fr_1fr] lg:gap-16 lg:py-24">
        <Reveal>
          <h1 className="font-display text-[clamp(2.5rem,7.2vw,6.5rem)] leading-[0.94] font-extrabold tracking-[-0.05em] text-balance motion-safe:animate-in motion-safe:fade-in-50 motion-safe:slide-in-from-bottom-7 motion-safe:duration-700 motion-safe:ease-out">
            Impulsa el talento de León<span className="text-magenta">.</span>
          </h1>
          <p className="reveal-up mt-7 max-w-xl text-lg leading-relaxed text-luz/80 [--d:1]">
            En la primera edición de HackLE, estudiantes y profesionales crearán prototipos en la Escuela de Ingenierías de León. Tu empresa puede proponer un reto y premiar al equipo ganador.
          </p>
          <div className="reveal-up mt-8 flex flex-wrap items-center gap-5 [--d:2]">
            <ContactLink />
            {available ? (
              <a
                href={publicAsset(`/${DOSSIER}`)}
                download="HackLE-dossier-patrocinio.pdf"
                className="inline-flex items-center gap-3 border border-luz px-5 py-4 text-sm font-bold transition-colors hover:bg-plomo focus-visible:bg-plomo"
              >
                Descargar dossier (PDF)
                <Icon name="ArrowRight" className={`size-4 rotate-90 ${styles.downloadArrow}`} />
              </a>
            ) : (
              <p className="text-sm text-luz/70">Dossier de patrocinio · Próximamente</p>
            )}
          </div>
        </Reveal>
        <Reveal as="figure">
          <div className="mask-arch relative aspect-[5/4] overflow-hidden rounded-t-full">
            <Image
              src={publicAsset('/images/vidriera-natural/escuela-exterior.webp')}
              alt="Escuela de Ingenierías de León ilustrada como una vidriera"
              fill
              loading="eager"
              className="image-settle object-cover"
            />
          </div>
          <figcaption className="reveal-up mt-4 flex justify-between gap-3 text-xs font-bold tracking-widest text-luz/70 uppercase [--d:4]">
            <span>EIIIA · Campus de Vegazana</span><span className="text-cian">León</span>
          </figcaption>
        </Reveal>
      </section>

      <section className="bg-plomo">
        <div className="mx-auto max-w-[1440px] px-4 py-16 md:px-8 md:py-24">
          <Reveal as="h2" className="reveal-up font-display text-subsection font-extrabold tracking-tight">
            ¿Por qué patrocinar HackLE<span className="text-cian">?</span>
          </Reveal>
          <div className="mt-10 grid gap-8 lg:grid-cols-3">
            {[
              ['Conoce a los equipos', 'Descubre cómo trabajan juntos perfiles de programación, diseño y negocio al enfrentarse a un problema.'],
              ['Explora otras soluciones', 'Comparte un desafío de tu empresa y conversa con los equipos sobre las decisiones que han tomado en sus prototipos.'],
              ['Crea vínculos en León', 'Acerca a tu equipo a la Universidad de León y conoce a otras organizaciones con las que seguir colaborando.'],
            ].map(([title, text], index) => (
              <Reveal
                key={title}
                className="reveal-up border-t border-luz/25 pt-6 lg:[--d:var(--column)]"
                style={{ '--column': index } as CSSProperties}
              >
                <h3 className="font-display text-2xl font-bold">{title}</h3>
                <p className="mt-3 leading-relaxed text-luz/75">{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-16 md:px-8 md:py-24">
        <Reveal as="h2" className="reveal-up font-display text-subsection font-extrabold tracking-tight">
          Formas de colaborar<span className="text-magenta">.</span>
        </Reveal>
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {options.map(({ title, color, text }, index) => (
            <Reveal
              as="article"
              key={title}
              className="reveal-up group border border-luz/20 p-6 lg:[--d:var(--column)]"
              style={{ '--column': index } as CSSProperties}
            >
              <div
                aria-hidden="true"
                className={`mb-8 size-14 transition-transform duration-500 ease-out motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:-rotate-12 motion-safe:group-hover:scale-110 ${color}`}
              />
              <h3 className="font-display text-3xl font-bold tracking-tight">{title}</h3>
              <p className="mt-3 leading-relaxed text-luz/75">{text}</p>
            </Reveal>
          ))}
        </div>
        <Reveal as="details" className="reveal-up disclosure group mt-6 border-y border-luz/20">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-6 font-display text-xl font-bold">
            ¿Qué información necesitamos para cada propuesta?
            <Icon name="Plus" className="size-5 shrink-0 text-lima group-open:rotate-45 motion-safe:transition-transform motion-safe:duration-300" />
          </summary>
          <dl>
            {options.map(({ title, prepare }) => (
              <div key={title} className="grid gap-2 border-t border-luz/10 py-4 sm:grid-cols-[12rem_1fr]">
                <dt className="font-bold">{title}</dt>
                <dd className="text-luz/80">{prepare}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal className="reveal-up mt-14 flex flex-wrap items-center justify-between gap-6 bg-plomo p-6 md:p-12">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">¿Hablamos de tu propuesta?</h2>
            <p className="mt-3 text-luz/75">Cuéntanos qué hace tu empresa y cómo te gustaría participar en HackLE.</p>
          </div>
          <ContactLink />
        </Reveal>
      </section>
    </InfoPage>
  )
}
