import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'

interface Props {
  id: string
  children: ReactNode
  className?: string
}

/** Sección sin fondo propio: el aura global y el espacio vertical hacen de transición. */
export function Section({ id, children, className }: Props) {
  return (
    <section id={id} className="relative">
      <div className={cn('mx-auto w-full max-w-[1320px] px-5 py-24 sm:px-8 md:px-10 md:py-36', className)}>
        {children}
      </div>
    </section>
  )
}
