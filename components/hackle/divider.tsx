import { publicAsset } from '@/lib/public-asset'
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
      <span
        className="divider-rise block h-full w-full bg-current"
        style={{ mask: `url("${publicAsset(`/images/ui/${shape}.png`)}") center / 100% 100% no-repeat` }}
      />
    </Reveal>
  )
}
