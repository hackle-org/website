'use client'

import { useTranslations } from 'next-intl'
import { Check, Mail } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

export function CopyEmailButton({ email, label, accent = 'lima' }: { email: string; label?: string; accent?: 'lima' | 'cian' }) {
  const t = useTranslations('copyEmailButton')
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle')
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  function showResult(result: 'copied' | 'failed') {
    window.clearTimeout(timer.current)
    setStatus(result)
    timer.current = window.setTimeout(() => setStatus('idle'), result === 'copied' ? 1800 : 2200)
  }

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

      showResult('copied')
    } catch {
      showResult('failed')
    }
  }

  if (label) {
    const StatusIcon = status === 'copied' ? Check : Mail
    return (
      <button
        type="button"
        onClick={copyEmail}
        className={`flex min-h-16 w-full max-w-[21rem] cursor-pointer items-center justify-between gap-2 rounded-full border-2 px-5 py-3 text-left font-display text-sm font-extrabold transition-colors focus-visible:outline-amarillo ${accent === 'cian' ? 'border-cian text-cian hover:bg-cian/10' : 'border-lima text-lima hover:bg-lima/10'}`}
      >
        <span aria-live="polite" className="[overflow-wrap:anywhere]">
          {status === 'idle' ? label : t(status)}
        </span>
        <StatusIcon aria-hidden className="size-6 shrink-0" />
      </button>
    )
  }

  return (
    <>
      <button
        type="button"
        onClick={copyEmail}
        title={t('copy')}
        className="cursor-pointer break-all text-left underline underline-offset-4 hover:text-amarillo focus-visible:outline-amarillo"
      >
        {email}
        <span className="sr-only">{t('copy')}</span>
      </button>
      <span role="status" className="sr-only">{status === 'idle' ? '' : t(status)}</span>
      {status !== 'idle' && createPortal(
        <div
          aria-hidden="true"
          className={`pointer-events-none fixed bottom-6 left-1/2 z-[70] flex w-max max-w-[90vw] -translate-x-1/2 items-center gap-2 rounded-full px-5 py-3 font-display text-sm font-bold text-noche shadow-lg motion-safe:animate-in motion-safe:fade-in ${status === 'copied' ? 'bg-lima' : 'bg-amarillo'}`}
        >
          {status === 'copied' && <Check className="size-4" />}
          {t(status)}
        </div>,
        document.body,
      )}
    </>
  )
}
