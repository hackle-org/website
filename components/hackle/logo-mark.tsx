import { cn } from '@/lib/utils'
import { ResponsiveArtwork } from './responsive-artwork'

export function LogoMark({ className, priority }: { className?: string; priority?: boolean }) {
  return (
    <span className={cn('relative block shrink-0', className)}>
      <ResponsiveArtwork
        path="/images/hackle-logo"
        widths={[72, 144]}
        originalWidth={1495}
        sizes="36px"
        alt=""
        fill
        loading={priority ? 'eager' : undefined}
        fetchPriority={priority ? 'high' : undefined}
        className="object-contain"
      />
    </span>
  )
}
