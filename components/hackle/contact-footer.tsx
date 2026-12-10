import { publicAsset } from '@/lib/public-asset'
import Image from 'next/image'
import Link from 'next/link'
import { Divider } from './divider'
import { LogoMark } from './logo-mark'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

const CHANNELS = [
  { label: 'Correo electrónico', value: 'Por confirmar' },
  { label: 'Instagram', value: 'Próximamente' },
  { label: 'LinkedIn', value: 'Próximamente' },
  { label: 'Comunidad online', value: 'Próximamente' },
]

export function Contact() {
  return (
    <div>
      <Divider shape="semicirculos" className="text-plomo" />
      <section id="contacto" aria-labelledby="contacto-title" className="relative overflow-hidden bg-plomo text-luz">
        <div className="relative mx-auto grid max-w-[1440px] gap-14 px-4 py-24 md:px-8 md:py-32 lg:grid-cols-12">
          <div className="flex flex-col gap-10 lg:col-span-6">
            <SectionHeading
              id="contacto-title"
              kicker="Contacto"
              kickerClassName="text-amarillo"
              title="Hablemos. Las buenas ideas empiezan con una conversación."
              intro="Para participar, colaborar, proponer un reto o unirte al equipo. Muy pronto publicaremos nuestros canales oficiales."
            />
            <dl className="flex flex-col">
              {CHANNELS.map((c) => (
                <div key={c.label} className="flex items-baseline justify-between gap-6 border-t border-luz/20 py-4 last:border-b">
                  <dt className="font-display text-lg font-bold">{c.label}</dt>
                  <dd className="text-sm font-semibold uppercase tracking-[0.16em] text-luz/60">{c.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Reveal className="relative lg:col-span-5 lg:col-start-8">
            <div className="mask-arch relative aspect-[4/5] overflow-hidden rounded-t-full bg-cian">
              <div data-parallax="-0.05" className="absolute -inset-8">
                <Image
                  src={publicAsset('/images/vidriera-natural/montanas.png')}
                  alt="Montañas leonesas al amanecer"
                  fill
                  sizes="(min-width: 1024px) 36vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  )
}

const FOOTER_LINKS = [
  { href: '/#hackathon', label: 'Hackathon' },
  { href: '/#retos', label: 'Retos' },
  { href: '/#programa', label: 'Programa' },
  { href: '/#comunidad', label: 'Comunidad' },
  { href: '/#patrocinadores', label: 'Patrocinadores' },
  { href: '/#colaboradores', label: 'Colaboradores' },
  { href: '/#organizadores', label: 'Organizadores' },
  { href: '/#faq', label: 'FAQ' },
  { href: '/manifiesto', label: 'Manifiesto' },
]

const socialLinkClassName =
  'inline-flex size-11 items-center justify-center rounded-full text-luz transition-colors hover:text-amarillo focus-visible:outline-2 focus-visible:outline-amarillo'

export function Footer() {
  return (
    <footer className="bg-plomo text-luz">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-14 px-4 pb-10 pt-20 md:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <p className="font-display text-[clamp(4rem,14vw,12rem)] font-extrabold leading-[0.8] tracking-[-0.045em]">
            Hack<span className="text-amarillo">LE</span>
          </p>
          <nav aria-label="Pie de página">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-3 text-sm font-medium text-luz/75">
              {FOOTER_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition-colors hover:text-amarillo">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="flex flex-col gap-4 border-t border-luz/15 pt-6 text-sm text-luz/60 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <LogoMark className="size-6" />
            <span>Ideas en marcha · Hackathon · Comunidad · Futuro</span>
          </div>
          <nav aria-label="Redes sociales de HackLE" className="flex items-center gap-2">
            <a
              href="https://www.linkedin.com/company/hackleon/home"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn de HackLE"
              className={socialLinkClassName}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-none stroke-current stroke-2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            <a
              href="https://github.com/HackLE-org"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub de HackLE"
              className={socialLinkClassName}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-none stroke-current stroke-2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
              </svg>
            </a>
          </nav>
          <span>{'Hecho en León, España.'}</span>
        </div>
      </div>
    </footer>
  )
}

/*
 * Social icons from Lucide v0.454.0.
 * Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT).
 * All other copyright (c) for Lucide are held by Lucide Contributors 2022.
 *
 * Permission to use, copy, modify, and/or distribute this software for any
 * purpose with or without fee is hereby granted, provided that the above
 * copyright notice and this permission notice appear in all copies.
 *
 * THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
 * WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
 * MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
 * ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
 * WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
 * ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
 * OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
 */
