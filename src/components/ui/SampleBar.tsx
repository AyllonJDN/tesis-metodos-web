import { motion, useReducedMotion } from 'framer-motion'
import { cn, ease } from '../../lib/utils'

interface Props {
  name: string
  n: number
  pct: number
  /** Ancho de la barra como porcentaje del carril. */
  share: number
  index: number
  total?: boolean
}

/** Fila de distribución muestral con barra que crece al entrar al viewport. */
export function SampleBar({ name, n, pct, share, index, total = false }: Props) {
  const reduce = useReducedMotion()
  return (
    <div
      className={cn(
        'grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 md:grid-cols-[11rem_1fr_9rem] md:gap-x-8',
        total && 'border-t border-line pt-6',
      )}
    >
      <p className={cn('font-display text-2xl leading-none', total ? 'font-semibold' : 'font-medium')}>{name}</p>
      <p className="flex items-baseline justify-end gap-3 md:order-3">
        <span className="font-display text-4xl leading-none font-medium tabular-nums">{n}</span>
        <span className="w-14 text-right text-sm text-muted tabular-nums">{pct.toFixed(1)}%</span>
      </p>
      <div
        className="col-span-2 h-3 overflow-hidden rounded-full bg-line md:order-2 md:col-span-1"
        role="img"
        aria-label={`${name}: ${n} estudiantes, ${pct.toFixed(1)}%`}
      >
        <motion.div
          className={cn('h-full origin-left rounded-full', total ? 'bg-coral' : 'bg-grape')}
          style={{ width: `${share}%` }}
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          transition={{ duration: 1.4, delay: 0.15 * index, ease }}
        />
      </div>
    </div>
  )
}
