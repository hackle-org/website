import { ContactEmail } from './contact-email'
import { publicAsset } from '@/lib/public-asset'
import { Icon } from './icon'
import Image from 'next/image'
import Link from 'next/link'
import { Divider } from './divider'
import { LogoMark } from './logo-mark'
import { Reveal } from './reveal'
import { SectionHeading } from './section-heading'

export function Contact() {
  return (
    <div>
      <Divider shape="semicirculos" className="text-plomo" />
      <section id="contacto" aria-labelledby="contacto-title" className="bg-plomo text-luz">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 border-b border-luz/15 px-4 py-20 md:px-8 md:py-28 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col items-start gap-8">
            <SectionHeading
              id="contacto-title"
              title={<>Hablemos<span className="text-magenta">.</span></>}
              intro="¿Tienes dudas sobre la inscripción? ¿Quieres proponer un reto o colaborar con HackLE? Cuéntanos qué tienes en mente."
            />
            <div className="flex flex-col items-start gap-5">
              <a
                href="https://www.linkedin.com/company/hackleon/home"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-magenta px-5 py-4 text-sm font-bold text-noche transition-colors hover:bg-amarillo focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amarillo md:px-6 md:text-base"
              >
                Escríbenos por LinkedIn
                <Icon name="ArrowUpRight" className="size-5" />
              </a>
              <p className="flex items-center gap-2.5 text-sm text-luz/70">
                <Icon name="Mail" className="size-4 shrink-0" />
                <ContactEmail />
              </p>
            </div>
          </div>
          <Reveal
            role="img"
            aria-label="Vidriera de las montañas leonesas"
            className="reveal-up @container flex aspect-video items-end justify-between"
          >
            {/* Los tres arcos comparten el mismo encuadre para mantener el horizonte. */}
            {['left-0', 'left-1/2 -translate-x-1/2', 'right-0'].map((position) => (
              <div key={position} className="relative h-4/5 w-[32%] overflow-hidden rounded-t-full even:h-full">
                <div className={`absolute bottom-0 aspect-video w-[100cqi] ${position}`}>
                  <Image src={publicAsset('/images/vidriera-natural/montanas.png')} alt="" fill className="object-cover" />
                </div>
              </div>
            ))}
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
  { href: '/#patrocinadores', label: 'Patrocinadores' },
  { href: '/#colaboradores', label: 'Colaboradores' },
  { href: '/#organizadores', label: 'Organizadores' },
  { href: '/#faq', label: 'FAQ' },
  { href: '/manifiesto', label: 'Manifiesto' },
]

const footerLinkClassName =
  'inline-flex min-h-11 items-center gap-2 text-luz transition-colors hover:text-amarillo focus-visible:outline-2 focus-visible:outline-amarillo'

export function Footer() {
  return (
    <footer className="bg-plomo text-luz">
      <div className="mx-auto max-w-[1440px] px-4 pb-5 pt-20 md:px-8">
        <div className="mb-14 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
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
            <span>HackLE 2027</span>
          </div>
          <nav aria-label="Contacto y redes de HackLE" className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <Link href="/#contacto" className={footerLinkClassName}>Contacto</Link>
            <a
              href="https://www.linkedin.com/company/hackleon/home"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn de HackLE"
              className={footerLinkClassName}
            >
              <Icon name="LinkedIn" className="size-5" />
            </a>
            <a
              href="https://github.com/HackLE-org"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub de HackLE"
              className={footerLinkClassName}
            >
              <Icon name="GitHub" className="size-5" />
            </a>
          </nav>
          <span>{'Hecho en León, España.'}</span>
        </div>
        <nav aria-label="Información legal" className="mt-5 flex flex-wrap gap-x-6 border-t border-luz/20 pt-3 font-display text-base font-extrabold">
          <Link href="/aviso-legal" className={footerLinkClassName}>Aviso legal</Link>
          <Link href="/condiciones-de-uso" className={footerLinkClassName}>Condiciones de uso</Link>
          <Link href="/politica-de-privacidad" className={footerLinkClassName}>Política de privacidad</Link>
          <Link href="/informacion-sobre-cookies" className={footerLinkClassName}>Información sobre cookies</Link>
        </nav>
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
