import { publicAsset } from '@/lib/public-asset'
import Image from 'next/image'
import { cn } from '@/lib/utils'

export function LogoMark({ className, priority }: { className?: string; priority?: boolean }) {
  return (
    <span className={cn('relative block shrink-0', className)}>
      <Image src={publicAsset('/images/hackle-logo.png')} alt="" fill sizes="64px" priority={priority} className="object-contain" />
    </span>
  )
}
