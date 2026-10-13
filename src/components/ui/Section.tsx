import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'

interface Props {
  id: string
  tone: 'hero' | 'dark' | 'grape' | 'light'
  z: number
  children: ReactNode
  className?: string
  /** Si es false la sección no se superpone a la anterior (hero). */
  stacked?: boolean
}

export function Section({ id, tone, z, children, className, stacked = true }: Props) {
  return (
    <section
      id={id}
      style={{ zIndex: z }}
      className={cn(
        'relative overflow-x-clip',
        `tone-${tone}`,
        stacked && '-mt-10 rounded-t-[2.25rem] pt-10 md:-mt-16 md:rounded-t-[4rem] md:pt-16',
      )}
    >
      <div className={cn('mx-auto w-full max-w-[1320px] px-5 py-20 sm:px-8 md:px-10 md:py-32', className)}>
        {children}
      </div>
    </section>
  )
}
