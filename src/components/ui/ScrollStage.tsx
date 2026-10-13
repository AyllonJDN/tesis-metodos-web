import { motion, useMotionValueEvent, useScroll } from 'framer-motion'
import type { ReactNode } from 'react'
import { useRef, useState } from 'react'
import { cn, ease } from '../../lib/utils'

interface StageProps {
  count: number
  /** Alto de scroll por elemento, en svh. */
  perItem?: number
  className?: string
  children: (active: number) => ReactNode
}

/** Escenario fijo (sticky) cuyo contenido cambia con desvanecido según el avance del scroll. */
export function ScrollStage({ count, perItem = 70, className, children }: StageProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const [active, setActive] = useState(0)
  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    setActive(Math.min(count - 1, Math.max(0, Math.floor(p * count + 0.0001))))
  })
  return (
    <div ref={ref} style={{ height: `${(count - 1) * perItem + 100}svh` }} className={className}>
      <div className="sticky top-0 flex h-svh items-center overflow-hidden pt-20">{children(active)}</div>
    </div>
  )
}

interface FadeProps {
  on: boolean
  children: ReactNode
  className?: string
}

/** Elemento apilado que aparece/desaparece con desvanecido y leve desenfoque. */
export function Fade({ on, children, className }: FadeProps) {
  return (
    <motion.div
      aria-hidden={!on}
      className={cn('col-start-1 row-start-1', className)}
      animate={{ opacity: on ? 1 : 0, y: on ? 0 : 14, filter: on ? 'blur(0px)' : 'blur(8px)' }}
      transition={{ duration: 0.8, ease }}
      style={{ pointerEvents: on ? 'auto' : 'none' }}
    >
      {children}
    </motion.div>
  )
}
