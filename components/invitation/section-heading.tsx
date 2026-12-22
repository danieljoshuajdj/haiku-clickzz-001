import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { DividerCross } from './ornaments'
import { Reveal } from './reveal'

export function SectionHeading({
  id,
  eyebrow,
  title,
  className,
}: {
  id?: string
  eyebrow: string
  title: ReactNode
  className?: string
}) {
  return (
    <div className={cn('relative text-center', className)}>
      <Reveal>
        <p className="eyebrow">{eyebrow}</p>
      </Reveal>
      <Reveal delay={90}>
        <h2
          id={id}
          className="mt-3 text-balance font-script text-[clamp(2.5rem,6.4vw,3.9rem)] leading-[1.12] text-ink"
        >
          {title}
        </h2>
      </Reveal>
      <Reveal delay={160} className="mt-2 flex justify-center">
        <DividerCross className="w-[min(86%,17rem)] text-gold" />
      </Reveal>
    </div>
  )
}
