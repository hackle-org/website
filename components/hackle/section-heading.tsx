import { cn } from '@/lib/utils'
import { Reveal } from './reveal'

type Props = {
  title: React.ReactNode
  intro?: React.ReactNode
  className?: string
  id?: string
}

export function SectionHeading({ title, intro, className, id }: Props) {
  return (
    <Reveal className={cn('flex flex-col gap-5', className)}>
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
