'use client'

import { useTranslations } from 'next-intl'
import { Artwork } from './artwork'
import styles from './page.module.css'
import { Nav } from '@/components/hackle/nav'
import { InfoPage } from '@/components/hackle/info-page'
import { Reveal } from '@/components/hackle/reveal'

export default function ManifestoPage() {
  const t = useTranslations('manifiesto')
  return (
    <InfoPage header={<Nav manifesto overlayClassName={styles.overlay} />}>
      <Artwork>
        <section aria-labelledby="page-title" className={styles.cover}>
          <div className={styles.masthead}>
            <p>{t('edition')}</p>
            <h1 id="page-title" className="font-display">{t.rich('heading', { span0: chunks => <span className="text-magenta">{chunks}</span> })}</h1>
          </div>
        </section>

        <div className={styles.chapters}>
          <Reveal as="section" id="why-hackle" aria-labelledby="why-hackle-title" className={styles.chapter}>
            <div aria-hidden="true" className={styles.scene}>
              <canvas data-scene="glass" />
            </div>
            <h2 id="why-hackle-title" className="reveal-up font-display">{t.rich('origin', { span0: chunks => <span className="text-magenta">{chunks}</span> })}</h2>
            <div className={styles.copy}>
              <p>
                {t('inspiration')}
              </p>
              <p className="font-bold text-luz">{t('question')}</p>
              <p>
                {t('studentLife')}
              </p>
              <p>
                {t('firstStep')}
              </p>
            </div>
          </Reveal>

          <Reveal as="section" id="meeting-point" aria-labelledby="meeting-point-title" className={styles.chapter}>
            <div aria-hidden="true" className={styles.scene}>
              <canvas data-scene="windowLight" />
            </div>
            <h2 id="meeting-point-title" className="reveal-up font-display">{t.rich('meetingPoint', { span0: chunks => <span className="text-cian">{chunks}</span> })}</h2>
            <div className={styles.copy}>
              <p>
                {t('talent')}
              </p>
              <p>
                {t('realChallenges')}
              </p>
              <p>
                {t('experience')}
              </p>
              <p>
                {t('opportunities')}
              </p>
            </div>
          </Reveal>

          <Reveal as="section" id="future" aria-labelledby="future-title" className={styles.chapter}>
            <div aria-hidden="true" className={styles.scene}>
              <canvas data-scene="leaves" />
            </div>
            <h2 id="future-title" className="reveal-up font-display">{t.rich('future', { span0: chunks => <span className="text-lima">{chunks}</span> })}</h2>
            <div className={styles.copy}>
              <p>
                {t('annualEvent')}
              </p>
              <p>
                {t('expansion')}
              </p>
              <p>
                {t('nextGeneration')}
              </p>
            </div>
          </Reveal>

          <Reveal as="section" id="who-makes-it-possible" aria-labelledby="who-makes-it-possible-title" className={styles.chapter}>
            <div aria-hidden="true" className={styles.scene}>
              <canvas data-scene="amber" />
            </div>
            <h2 id="who-makes-it-possible-title" className="reveal-up font-display">{t.rich('founders', { span0: chunks => <span className="text-amarillo">{chunks}</span> })}</h2>
            <div className={styles.copy}>
              <p>{t.rich('introduction', { a0: chunks => <a
                  href="https://www.linkedin.com/in/jaime-alvarado-fernandez/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-magenta underline decoration-magenta/50 underline-offset-4 transition-colors hover:text-amarillo"
                >{chunks}</a>, a1: chunks => <a
                  href="https://www.linkedin.com/in/miguel-sanchez-rodriguez501/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-magenta underline decoration-magenta/50 underline-offset-4 transition-colors hover:text-amarillo"
                >{chunks}</a>, a2: chunks => <a
                  href="https://www.unileon.es/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-luz underline decoration-luz/40 underline-offset-4 transition-colors hover:text-cian"
                >{chunks}</a> })}</p>
              <p>
                {t('motivation')}
              </p>
              <p>
                {t('beginning')}
              </p>
            </div>
          </Reveal>
          <Reveal
            as="p"
            className={`${styles.closing} reveal-up py-[clamp(4rem,10vw,10rem)] text-center font-display text-[length:clamp(2rem,5.6vw,5.5rem)] leading-[1.05] font-extrabold tracking-tight text-balance`}
          >{t.rich('closing', { span0: chunks => <span className="text-amarillo">{chunks}</span>, span1: chunks => <span className="text-cian">{chunks}</span> })}</Reveal>
        </div>
      </Artwork>
    </InfoPage>
  )
}
