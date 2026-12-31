'use client'

import { LanguageSwitcher } from './language-switcher'
import { useTranslations } from 'next-intl'
import Link from 'next/link'
import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { Icon } from './icon'
import { cn } from '@/lib/utils'
import { LogoMark } from './logo-mark'

export function Nav({ manifesto = false, overlayClassName }: { manifesto?: boolean; overlayClassName?: string }) {
  const t = useTranslations('nav')
  const MANIFESTO_LINKS = [
    { href: '#why-hackle', label: t('why') },
    { href: '#meeting-point', label: t('meetingPoint') },
    { href: '#future', label: t('future') },
    { href: '#who-makes-it-possible', label: t('team') },
  ]
  const LINKS = [
    { href: '#hackathon', label: t('hackathon') },
    { href: '#edicion', label: t('edition') },
    { href: '#retos', label: t('challenges') },
    { href: '#programa', label: t('programme') },
    { href: '#patrocinadores', label: t('sponsors') },
    { href: '#faq', label: t('faq') },
    { href: '#contacto', label: t('contact') },
  ]
  const links = manifesto ? MANIFESTO_LINKS : LINKS
  const action = manifesto ? '/#hackathon' : '/inscripciones'
  const label = manifesto ? t('back') : t('participate')
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const progressBar = useRef<HTMLDivElement>(null)
  const anchors = links.map(link => link.href).join(' ')

  function navigateSection(event: MouseEvent<HTMLAnchorElement>) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return
    setOpen(false)
    const { hash } = event.currentTarget
    if (hash !== '#contacto' && hash !== '#programa') return
    const panel = document.getElementById(hash === '#programa' ? 'programa' : 'contacto-panel')
    if (!panel) return
    // Keep the heading visible when the programme exceeds the available height.
    if (hash === '#programa') {
      const navHeight = event.currentTarget.closest('header')?.querySelector('nav')?.offsetHeight ?? 0
      if (panel.offsetHeight > window.innerHeight - navHeight) return
    }
    event.preventDefault()
    if (location.hash !== hash) history.pushState(null, '', hash)
    panel.scrollIntoView({ block: 'end', inline: 'nearest' })
  }

  useEffect(() => {
    const sections = anchors.split(' ').map(href => ({
      href,
      element: document.querySelector(href === '#contacto' ? '#contacto-panel' : href),
    }))
    let frame = 0
    const update = () => {
      frame = 0
      const height = window.innerHeight
      let current = ''
      for (const { href, element } of sections) {
        if (!element) continue
        const { top, bottom } = element.getBoundingClientRect()
        // These two links align the bottom of the section with the viewport.
        const endAligned = href === '#programa' || href === '#contacto'
        if (top <= height * 0.35 || (endAligned && bottom <= height + 1)) current = href
      }
      const maxScroll = document.documentElement.scrollHeight - height
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0
      if (progressBar.current) progressBar.current.style.transform = `scaleX(${progress})`
      setActive(current)
      setScrolled(window.scrollY > 24)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    const observer = new ResizeObserver(onScroll)
    observer.observe(document.body)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [anchors])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      data-transparent={!scrolled && !open}
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-500',
        scrolled || open ? 'bg-noche/95 backdrop-blur-sm' : 'bg-transparent',
        overlayClassName,
      )}
    >
      <div
        ref={progressBar}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-0.5 origin-left bg-amarillo"
        style={{ transform: 'scaleX(0)' }}
      />
      <nav
        aria-label={t('main')}
        className={cn(
          'mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 transition-[border-color] duration-500 md:px-8',
          scrolled ? 'border-b border-luz/10' : 'border-b border-transparent',
        )}
      >
        <Link
          href="/#inicio"
          className="flex items-center gap-2.5"
          aria-label={t('home')}
          onClick={() => setOpen(false)}
        >
          <LogoMark className="size-9" priority />
          <span className="font-display text-xl font-extrabold tracking-tight">{t.rich('wordmark', { span0: chunks => <span className="text-magenta">{chunks}</span> })}</span>
        </Link>

        <ul className="hidden items-center gap-4 xl:gap-8 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={navigateSection}
                aria-current={active === l.href ? 'location' : undefined}
                className={cn('group relative text-sm font-medium transition-colors', active === l.href ? 'text-amarillo' : 'text-luz/80 hover:text-luz')}
              >
                {l.label}
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1.5 left-1/2 size-1.5 -translate-x-1/2 scale-0 rounded-full bg-magenta transition-transform duration-300 group-hover:scale-100"
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <Link
            href={action}
            className={cn(
              'hidden text-sm font-semibold transition-colors sm:inline-flex',
              manifesto
                ? 'min-h-11 items-center gap-2 text-luz hover:text-amarillo focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amarillo'
                : 'bg-violeta px-5 py-2.5 text-noche hover:bg-magenta',
            )}
          >
            {manifesto && <span aria-hidden="true">←</span>}
            {label}
          </Link>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center lg:hidden"
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? t('closeMenu') : t('openMenu')}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <Icon name="X" className="size-5" /> : <Icon name="Menu" className="size-5" />}
          </button>
        </div>
      </nav>

      <div
        id="menu-movil"
        hidden={!open}
        className="max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-luz/10 bg-noche px-4 pb-8 pt-4 lg:hidden"
      >
        <ul className="flex flex-col">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={navigateSection}
                aria-current={active === l.href ? 'location' : undefined}
                className={cn('block border-b border-luz/10 py-4 font-display text-3xl font-bold transition-colors', active === l.href && 'text-amarillo')}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <Link
          href={action}
          onClick={() => setOpen(false)}
          className="mt-6 inline-flex bg-magenta px-5 py-3 text-sm font-semibold text-noche"
        >
          {label}
        </Link>
      </div>
    </header>
  )
}
