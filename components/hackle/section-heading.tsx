import { cn } from '@/lib/utils'
import { Reveal } from './reveal'

type Props = {
  kicker: string
  title: React.ReactNode
  intro?: React.ReactNode
  className?: string
  id?: string
  kickerClassName?: string
}

export function SectionHeading({ kicker, title, intro, className, id, kickerClassName = 'text-magenta' }: Props) {
  return (
    <Reveal className={cn('flex flex-col gap-5', className)}>
      <p className={cn('reveal-up flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em]', kickerClassName)}>
        <span aria-hidden="true" className="inline-block size-2.5 rotate-45 bg-current" />
        {kicker}
      </p>
      <h2
        id={id}
        className="reveal-up font-display text-4xl font-extrabold leading-[0.95] tracking-tight text-balance md:text-6xl lg:text-7xl"
        style={{ ['--d' as string]: 1 }}
      >
        {title}
      </h2>
      {intro && (
        <p
          className="reveal-up max-w-xl text-base leading-relaxed text-pretty opacity-80 md:text-lg"
          style={{ ['--d' as string]: 2 }}
        >
          {intro}
        </p>
      )}
    </Reveal>
  )
}
