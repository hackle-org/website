'use client'

import { useTranslations } from 'next-intl'
import { useState } from 'react'

export function CopyEmailButton({ email }: { email: string }) {
  const t = useTranslations('copyEmailButton')
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle')

  async function copyEmail() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email)
      } else {
        const field = document.createElement('textarea')
        field.value = email
        field.setAttribute('readonly', '')
        field.style.position = 'fixed'
        field.style.left = '-9999px'
        document.body.appendChild(field)
        field.select()
        const copied = document.execCommand('copy')
        field.remove()
        if (!copied) throw new Error('Clipboard copy failed')
      }

      setStatus('copied')
      window.setTimeout(() => setStatus('idle'), 1800)
    } catch {
      setStatus('failed')
      window.setTimeout(() => setStatus('idle'), 2200)
    }
  }

  return (
    <button
      type="button"
      onClick={copyEmail}
      aria-label={status === 'copied' ? t('copied') : status === 'failed' ? t('failed') : t('copy')}
      title={status === 'copied' ? t('copied') : status === 'failed' ? t('failed') : t('copy')}
      className="inline-flex size-7 shrink-0 items-center justify-center rounded-full text-luz/70 transition-colors hover:bg-luz/10 hover:text-amarillo focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amarillo"
    >
      {status === 'copied' ? (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m5 12 4 4L19 6" />
        </svg>
      ) : (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="8" y="8" width="13" height="13" rx="2" />
          <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" />
        </svg>
      )}
      <span className="sr-only" aria-live="polite">{status === 'copied' ? t('confirmation') : status === 'failed' ? t('failed') : ''}</span>
    </button>
  )
}
