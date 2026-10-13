import { motion, useReducedMotion } from 'framer-motion'
import { cn, ease } from '../../lib/utils'

interface Props {
  /** `auto`: vertical en móvil, horizontal desde md. */
  axis?: 'v' | 'h' | 'auto'
  delay?: number
  className?: string
  /** Largo mínimo de la línea vertical; crece si el contenedor lo permite. */
  size?: string
}

function Segment({ vertical, delay, size }: { vertical: boolean; delay: number; size: string }) {
  const reduce = useReducedMotion()
  return (
    <div
      className={cn('relative bg-line', vertical ? 'mx-auto w-px flex-1' : 'h-px w-full')}
      style={vertical ? { minHeight: size } : undefined}
    >
      <motion.span
        className={cn('absolute inset-0 bg-hot', vertical ? 'origin-top' : 'origin-left')}
        initial={reduce ? false : vertical ? { scaleY: 0 } : { scaleX: 0 }}
        whileInView={vertical ? { scaleY: 1 } : { scaleX: 1 }}
        viewport={{ once: true, margin: '0px 0px -10% 0px' }}
        transition={{ duration: 1.1, delay, ease }}
      />
      {!reduce && (
        <motion.span
          aria-hidden="true"
          className="absolute size-1.5 rounded-full bg-cream shadow-[0_0_10px_2px_rgba(244,115,88,0.7)]"
          style={vertical ? { left: -2.5 } : { top: -2.5 }}
          initial={{ opacity: 0 }}
          animate={vertical ? { top: ['0%', '100%'], opacity: [0, 1, 0] } : { left: ['0%', '100%'], opacity: [0, 1, 0] }}
          transition={{ duration: 3, delay: delay + 1.2, repeat: Infinity, repeatDelay: 1.2, ease: 'easeInOut' }}
        />
      )}
    </div>
  )
}

/** Línea que se dibuja al entrar en el viewport, con un pulso que la recorre. */
export function AnimatedConnector({ axis = 'v', delay = 0, className, size = '3.5rem' }: Props) {
  return (
    <div className={cn('flex', axis === 'h' ? 'flex-row' : 'flex-col', className)} aria-hidden="true">
      {axis !== 'h' && (
        <div className={cn('flex flex-1 flex-col', axis === 'auto' && 'md:hidden')}>
          <Segment vertical delay={delay} size={size} />
        </div>
      )}
      {axis !== 'v' && (
        <div className={cn('flex flex-1 items-center', axis === 'auto' && 'hidden md:flex')}>
          <Segment vertical={false} delay={delay} size={size} />
        </div>
      )}
    </div>
  )
}
