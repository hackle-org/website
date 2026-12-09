"use client"

import { LanguageSelect, useLanguage } from "@/components/language-provider"

export default function InscriptionPage() {
  const { t } = useLanguage()
  return (
    <main className="relative flex min-h-screen items-center px-6 py-24 md:px-12">
      <div className="grid-bg fixed inset-0 opacity-30" aria-hidden="true" />
      <a
        href="/"
        aria-label={t("Volver a la página principal de HackLE")}
        className="fixed left-6 top-6 z-50 font-mono text-[10px] uppercase tracking-widest text-muted-foreground transition-colors hover:text-accent"
      >
        ← HackLE 2027
      </a>

      <div className="fixed right-6 top-6 z-50">
        <LanguageSelect />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-4xl">
        <h1 className="font-[var(--font-bebas)] text-6xl tracking-tight md:text-8xl">
          {t("INSCRIPCIONES PRÓXIMAMENTE")}
        </h1>
      </div>
    </main>
  )
}
