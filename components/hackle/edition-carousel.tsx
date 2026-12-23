'use client'

import { publicAsset } from '@/lib/public-asset'
import { Icon } from './icon'
import Image from 'next/image'
import { useState } from 'react'

const SLIDES = [
  { file: 'escuela-exterior.webp', label: 'Exterior', alt: 'Exterior de ladrillo de la Escuela de Ingenierías de León, ilustrado como una vidriera' },
  { file: 'escuela-vestibulo.webp', label: 'Vestíbulo', alt: 'Escalera central y balcones del vestíbulo de la Escuela de Ingenierías de León, ilustrados como una vidriera' },
]

const controlClass = 'grid size-11 place-items-center border border-luz/25 text-luz transition-colors hover:border-cian hover:text-cian focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cian'

export function EditionCarousel() {
  const [active, setActive] = useState(0)

  function move(direction: number) {
    setActive((current) => (current + direction + SLIDES.length) % SLIDES.length)
  }

  return (
    <div role="group" aria-roledescription="carrusel" aria-label="Escuela de Ingenierías de León">
      <div className="mask-circle relative aspect-[5/4] w-full overflow-hidden bg-amarillo lg:max-h-[max(16rem,100svh_-_10rem)]">
        {SLIDES.map((slide, index) => (
          <div key={slide.file} aria-hidden={active !== index} className={`absolute inset-0 transition-opacity duration-500 motion-reduce:transition-none ${active === index ? 'opacity-100' : 'opacity-0'}`}>
            <Image
              src={publicAsset(`/images/vidriera-natural/${slide.file}`)}
              alt={slide.alt}
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between gap-3">
        <p aria-live="polite" aria-atomic="true" className="text-xs font-semibold uppercase tracking-[0.16em] text-luz/70">
          {SLIDES[active].label}<span className="ml-3 text-cian">{active + 1} / {SLIDES.length}</span>
        </p>
        <div className="flex gap-2">
          <button type="button" className={controlClass} aria-label="Imagen anterior" onClick={() => move(-1)}>
            <Icon name="ChevronLeft" className="size-5" />
          </button>
          <button type="button" className={controlClass} aria-label="Imagen siguiente" onClick={() => move(1)}>
            <Icon name="ChevronRight" className="size-5" />
          </button>
        </div>
      </div>
    </div>
  )
}
