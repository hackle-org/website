'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { NextIntlClientProvider, useTranslations } from 'next-intl'
import { usePathname } from 'next/navigation'
import { Select } from '@base-ui/react/select'
import { ChevronDown } from 'lucide-react'
import es from '@/public/locales/es/common.json'
import en from '@/public/locales/en/common.json'
import ll from '@/public/locales/ll/common.json'

const catalogs = { es, en, ll } satisfies Record<string, typeof es>
type Language = keyof typeof catalogs
const languages = Object.keys(catalogs) as Language[]
const names = { es: 'Español', en: 'English', ll: 'Llionés' }
const tags = { es: 'es', en: 'en', ll: 'ast' }
const storageKey = 'hackle.language'
const LanguageContext = createContext<{ language: Language, change: (value: Language) => void } | null>(null)

function preferredLanguage(): Language {
  try {
    const saved = localStorage.getItem(storageKey)
    const match = languages.find(code => code === saved)
    if (match) return match
  } catch {
    // Storage may be disabled.
  }
  for (const locale of navigator.languages?.length ? navigator.languages : [navigator.language]) {
    const primary = locale.toLowerCase().split('-')[0]
    const match = languages.find(code => code === primary || tags[code] === primary)
    if (match) return match
  }
  return 'es'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('es')
  const pathname = usePathname()
  const messages = catalogs[language]

  useEffect(() => setLanguage(preferredLanguage()), [])
  useEffect(() => {
    document.documentElement.lang = tags[language]
    const slug = pathname.split('/').filter(Boolean).pop() || 'home'
    const pages = messages.metadata as Record<string, { title: string, description: string }>
    const page = Object.hasOwn(pages, slug) ? pages[slug] : pages.home
    // App Router can insert the static metadata after a client navigation commits.
    function syncMetadata() {
      if (document.title !== page.title) document.title = page.title
      const description = document.querySelector<HTMLMetaElement>('meta[name="description"]')
      if (description && description.content !== page.description) description.content = page.description
    }
    syncMetadata()
    if (language === 'es') return
    const observer = new MutationObserver(syncMetadata)
    observer.observe(document.head, { childList: true, subtree: true, attributeFilter: ['content'], characterData: true })
    return () => observer.disconnect()
  }, [language, messages, pathname])

  function change(value: Language) {
    setLanguage(value)
    try {
      localStorage.setItem(storageKey, value)
    } catch {
      // The selection still applies for this session.
    }
  }

  return (
    <LanguageContext.Provider value={{ language, change }}>
      <NextIntlClientProvider locale={tags[language]} messages={messages} timeZone="Europe/Madrid">
        {children}
      </NextIntlClientProvider>
    </LanguageContext.Provider>
  )
}

export function LanguageSwitcher() {
  const context = useContext(LanguageContext)
  const t = useTranslations('language')
  if (!context) throw new Error('LanguageSwitcher requires LanguageProvider')
  return (
    <Select.Root<Language>
      value={context.language}
      onValueChange={code => { if (code) context.change(code) }}
      modal={false}
    >
      <Select.Trigger
        aria-label={`${t('select')}, ${names[context.language]}`}
        className="group inline-flex h-11 w-14 shrink-0 cursor-pointer items-center justify-center gap-1 font-display text-sm font-extrabold tracking-wide text-luz transition-colors hover:text-cian focus-visible:outline-2 focus-visible:outline-cian data-popup-open:text-cian"
      >
        {context.language.toUpperCase()}
        <ChevronDown aria-hidden className="size-4 text-cian motion-safe:transition-transform group-data-popup-open:rotate-180" />
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner alignItemWithTrigger={false} align="center" sideOffset={4} className="z-[60]">
          <Select.Popup className="w-20 border border-luz/15 bg-noche p-1 shadow-xl outline-none motion-safe:transition-opacity data-starting-style:opacity-0 data-ending-style:opacity-0">
            <Select.List>
              {languages.map(code => (
                <Select.Item
                  key={code}
                  value={code}
                  lang={tags[code]}
                  aria-label={names[code]}
                  className="relative flex h-11 cursor-pointer items-center justify-center font-display text-sm font-extrabold tracking-wide text-luz outline-none select-none data-selected:text-cian data-highlighted:bg-luz/10"
                >
                  <Select.ItemIndicator className="absolute left-2">
                    <span className="block size-1.5 rounded-full bg-magenta" />
                  </Select.ItemIndicator>
                  <Select.ItemText>{code.toUpperCase()}</Select.ItemText>
                </Select.Item>
              ))}
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  )
}
