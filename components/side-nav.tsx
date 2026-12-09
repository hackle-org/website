"use client"

import { useState, useEffect, type MouseEvent } from "react"
import { cn } from "@/lib/utils"
import { LanguageSelect, useLanguage } from "@/components/language-provider"

const navItems: { href: string; label: string; sectionId?: string }[] = [
  { href: "#signals", label: "Hackathon", sectionId: "signals" },
  { href: "#work", label: "El proceso", sectionId: "work" },
  { href: "#principles", label: "Principios", sectionId: "principles" },
  { href: "#collaborators", label: "Colaboradores", sectionId: "collaborators" },
  { href: "#faq", label: "Dudas", sectionId: "faq" },
]

export function SideNav() {
  const { t } = useLanguage()
  const [activeSection, setActiveSection] = useState("hero")
  const [menuOpen, setMenuOpen] = useState(false)
  const [isAtTop, setIsAtTop] = useState(true)

  useEffect(() => {
    const updateScrollState = () => setIsAtTop(window.scrollY <= 8)

    updateScrollState()
    window.addEventListener("scroll", updateScrollState, { passive: true })
    return () => window.removeEventListener("scroll", updateScrollState)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      { threshold: 0.3 },
    )

    navItems.forEach(({ sectionId }) => {
      if (!sectionId) return
      const element = document.getElementById(sectionId)
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, sectionId?: string) => {
    setMenuOpen(false)
    if (!sectionId) return

    event.preventDefault()
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-all duration-300",
        isAtTop ? "border-transparent bg-transparent backdrop-blur-none" : "border-border/30 bg-background/90 backdrop-blur-md",
      )}
    >
      <div className="mx-auto flex h-16 w-full items-center justify-between gap-3 pl-6 pr-4 sm:gap-6 md:pl-12 md:pr-7">
        <a
          href="#hero"
          aria-label={t("HackLE 2027, volver al inicio")}
          className="inline-flex shrink-0 items-start gap-1.5 text-foreground transition-colors duration-200 hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4"
        >
          <span className="font-[var(--font-bebas)] text-2xl leading-none tracking-[0.08em]">HACKLE</span>
          <span className="flex self-stretch flex-col justify-between font-[var(--font-bebas)] text-[14px] leading-[0.7] tracking-normal text-accent" aria-hidden="true">
            <span>20</span>
            <span>27</span>
          </span>
        </a>

        <nav aria-label={t("Navegación principal")} className="hidden items-center gap-x-4 xl:flex 2xl:gap-x-6">
          {navItems.map(({ href, label, sectionId }) => (
            <a
              key={href}
              href={href}
              onClick={(event) => handleNavClick(event, sectionId)}
              aria-current={sectionId === activeSection ? "location" : undefined}
              className={cn(
                "whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.12em] transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4",
                sectionId === activeSection ? "text-accent" : "text-muted-foreground",
              )}
            >
              {t(label)}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <LanguageSelect className={isAtTop ? "border-transparent bg-black/60 backdrop-blur-sm" : undefined} />
          <a
            href="/inscripcion"
            className="hidden border border-foreground/20 px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-foreground transition-colors hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4 xl:inline-flex"
          >
            {t("Participa")}
          </a>
        </div>

        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
          className="inline-flex items-center gap-2 border border-border/50 px-3 py-2 font-mono text-[10px] uppercase tracking-widest text-foreground transition-colors hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4 xl:hidden"
        >
          {t(menuOpen ? "Cerrar" : "Menú")}
          <span aria-hidden="true">{menuOpen ? "−" : "+"}</span>
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-primary-navigation"
          aria-label={t("Navegación principal")}
          className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-border/30 bg-background/95 px-5 py-2 xl:hidden"
        >
          {navItems.map(({ href, label, sectionId }) => (
            <a
              key={href}
              href={href}
              onClick={(event) => handleNavClick(event, sectionId)}
              aria-current={sectionId === activeSection ? "location" : undefined}
              className={cn(
                "block border-b border-border/20 py-3 font-mono text-[10px] uppercase tracking-widest transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2",
                sectionId === activeSection ? "text-accent" : "text-muted-foreground",
              )}
            >
              {t(label)}
            </a>
          ))}
          <a
            href="/inscripcion"
            className="mt-3 inline-flex border border-foreground/20 px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-foreground transition-colors hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4"
          >
            {t("Participa")}
          </a>
        </nav>
      )}
    </header>
  )
}
