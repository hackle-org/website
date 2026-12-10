'use client'

import { useEffect, useRef, type ElementType, type ComponentPropsWithoutRef } from 'react'
import { cn } from '@/lib/utils'

type RevealProps<T extends ElementType> = {
  as?: T
  threshold?: number
} & ComponentPropsWithoutRef<T>

export function Reveal<T extends ElementType = 'div'>({
  as,
  threshold = 0.2,
  className,
  ...props
}: RevealProps<T>) {
  const ref = useRef<HTMLElement>(null)
  const Tag = (as ?? 'div') as ElementType

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold, rootMargin: '0px 0px -8% 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [threshold])

  return <Tag ref={ref} className={cn(className)} {...props} />
}
