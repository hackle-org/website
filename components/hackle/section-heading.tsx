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
        className="reveal-up font-display text-section font-extrabold leading-[1.02] tracking-tight text-balance"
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
