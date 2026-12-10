import { arch, semicircle } from '@/lib/geometry'
import { cn } from '@/lib/utils'
import { Reveal } from './reveal'

type DividerProps = {
  shape?: 'arcos' | 'semicirculos' | 'ola'
  className?: string
}

/** Geometric transition between sections. Fill follows currentColor (the next section's colour). */
export function Divider({ shape = 'arcos', className }: DividerProps) {
  return (
    <Reveal className={cn('pointer-events-none relative -mb-px block h-10 w-full md:h-16', className)} aria-hidden="true">
      <svg viewBox="0 0 1200 80" preserveAspectRatio="none" className="divider-rise h-full w-full fill-current">
        {shape === 'arcos' &&
          Array.from({ length: 12 }, (_, i) => <path key={i} d={arch(i * 100, 0, 100, 80)} />)}
        {shape === 'semicirculos' && (
          <>
            {Array.from({ length: 8 }, (_, i) => (
              <path key={i} d={semicircle(75 + i * 150, 80, 75)} />
            ))}
          </>
        )}
        {shape === 'ola' && <path d="M0 80 V50 C 200 -10, 400 90, 600 40 S 1000 -10, 1200 40 V80 Z" />}
      </svg>
    </Reveal>
  )
}
