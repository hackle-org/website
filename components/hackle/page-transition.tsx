'use client'

import { usePathname } from 'next/navigation'
import { useLayoutEffect, useRef } from 'react'

export function PageTransition() {
  const pathname = usePathname()
  const previous = useRef(pathname)
  const overlay = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    if (previous.current === pathname) return
    previous.current = pathname
    const node = overlay.current
    if (!node || !window.CSS?.registerProperty || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const animation = node.animate(
      [
        { '--opening': '0%', visibility: 'visible' },
        { '--opening': '100%', visibility: 'visible' },
      ],
      { duration: 1000, easing: 'cubic-bezier(0.65, 0, 0.35, 1)' },
    )
    return () => animation.cancel()
  }, [pathname])

  return <div ref={overlay} aria-hidden="true" className="page-transition" />
}
