import { motion, useReducedMotion } from 'framer-motion'
import type { Variable } from '../../data/research'
import { cn, ease } from '../../lib/utils'
import { DimensionAccordion } from './DimensionAccordion'

interface Props {
  variable: Variable
  tint: 'coral' | 'peri'
  delay?: number
}

/** Universo de una variable: definición, medición y dimensiones expandibles. */
export function VariableNode({ variable, tint, delay = 0 }: Props) {
  const reduce = useReducedMotion()
  const coral = tint === 'coral'
  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 40, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 1, delay, ease }}
      className={cn(
        'vars-dark relative flex flex-col overflow-hidden rounded-[2rem] p-7 shadow-[0_30px_80px_-40px_rgba(42,6,21,0.7)] sm:p-9',
        coral ? 'bg-grape' : 'bg-wine',
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute -top-28 -right-28 size-72 rounded-full blur-3xl',
          coral ? 'bg-coral/25' : 'bg-peri/20',
        )}
      />
      <p className={cn('text-[11px] font-semibold tracking-[0.26em] uppercase', coral ? 'text-coral' : 'text-peri')}>
        {variable.kicker}
      </p>
      <h3 className="relative mt-4 font-display text-[clamp(2.1rem,3.6vw,3rem)] leading-[1.02] font-medium">
        {variable.name}
      </h3>
      <p className="relative mt-5 text-[15px] leading-relaxed text-fg">{variable.definition}</p>

      <div className="relative mt-6 border-l-2 border-hot/70 pl-4">
        <p className="text-[10px] font-semibold tracking-[0.26em] text-muted uppercase">Medición</p>
        <p className="mt-1 text-[14px] leading-relaxed text-muted">{variable.measurement}</p>
      </div>

      <div className="relative mt-8">
        <p className="mb-3 flex items-baseline gap-3 text-[10px] font-semibold tracking-[0.26em] text-muted uppercase">
          <span className="font-display text-3xl tracking-normal text-fg normal-case">{variable.dimensions.length}</span>
          Dimensiones
        </p>
        <DimensionAccordion dimensions={variable.dimensions} accentClass={coral ? 'text-coral' : 'text-peri'} />
      </div>
    </motion.article>
  )
}
