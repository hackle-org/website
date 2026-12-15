import { publicAsset } from '@/lib/public-asset'

type IconName =
  | 'ArrowDownRight'
  | 'ArrowRight'
  | 'ArrowUpRight'
  | 'ChevronLeft'
  | 'ChevronRight'
  | 'GitHub'
  | 'LinkedIn'
  | 'Mail'
  | 'Menu'
  | 'Plus'
  | 'X'

export function Icon({ name, className }: { name: IconName; className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block bg-current ${className}`}
      style={{ mask: `url("${publicAsset(`/images/ui/${name}.png`)}") center / contain no-repeat` }}
    />
  )
}
