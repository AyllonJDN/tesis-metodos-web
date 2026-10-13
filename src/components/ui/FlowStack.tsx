import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import type { MotionValue } from 'framer-motion'
import { Fragment, useRef } from 'react'
import { cn } from '../../lib/utils'

interface Props {
  items: string[]
  /** `responsive`: vertical en móvil, horizontal desde md. */
  layout?: 'vertical' | 'responsive'
  highlightLast?: boolean
  className?: string
  nodeClassName?: string
}

function FlowLine({
  progress,
  from,
  to,
  layout,
}: {
  progress: MotionValue<number>
  from: number
  to: number
  layout: 'vertical' | 'responsive'
}) {
  const reduce = useReducedMotion()
  const t = useTransform(progress, [from, to], [0, 1], { clamp: true })
  const s = reduce ? 1 : t
  const responsive = layout === 'responsive'
  return (
    <>
      <div className={cn('relative h-10 w-px flex-none bg-line md:h-12', responsive && 'md:hidden')} aria-hidden="true">
        <motion.span className="absolute inset-0 origin-top bg-hot" style={{ scaleY: s }} />
      </div>
      {responsive && (
        <div className="relative hidden h-px min-w-6 flex-1 bg-line md:block" aria-hidden="true">
          <motion.span className="absolute inset-0 origin-left bg-hot" style={{ scaleX: s }} />
        </div>
      )}
    </>
  )
}

function FlowNode({
  label,
  index,
  at,
  progress,
  highlight,
  className,
}: {
  label: string
  index: number
  at: number
  progress: MotionValue<number>
  highlight: boolean
  className?: string
}) {
  const reduce = useReducedMotion()
  const o = useTransform(progress, [at - 0.04, at + 0.06], [0.28, 1], { clamp: true })
  const y = useTransform(progress, [at - 0.04, at + 0.06], [12, 0], { clamp: true })
  return (
    <motion.li
      style={reduce ? undefined : { opacity: o, y }}
      className={cn(
        'flex-none rounded-2xl border px-6 py-4 text-center',
        highlight ? 'border-hot bg-hot text-grape-deep' : 'border-line bg-card',
        className,
      )}
    >
      <span
        className={cn(
          'block text-[10px] font-semibold tracking-[0.26em] uppercase',
          highlight ? 'text-grape-deep/70' : 'text-eyebrow',
        )}
      >
        {String(index + 1).padStart(2, '0')}
      </span>
      <span className="mt-1 block font-display text-[1.65rem] leading-tight font-medium">{label}</span>
    </motion.li>
  )
}

/** Flujo de nodos cuyas conexiones se dibujan en función del scroll. */
export function FlowStack({ items, layout = 'vertical', highlightLast = false, className, nodeClassName }: Props) {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 88%', 'end 58%'] })
  const n = items.length
  const at = (i: number) => (i / n) * 0.88

  return (
    <ol
      ref={ref}
      className={cn(
        'flex list-none flex-col items-center',
        layout === 'responsive' && 'md:flex-row md:items-center',
        className,
      )}
    >
      {items.map((label, i) => (
        <Fragment key={label}>
          <FlowNode
            label={label}
            index={i}
            at={at(i)}
            progress={scrollYProgress}
            highlight={highlightLast && i === n - 1}
            className={nodeClassName}
          />
          {i < n - 1 && (
            <li aria-hidden="true" className={cn('flex list-none flex-col items-center', layout === 'responsive' && 'md:flex-1 md:flex-row')}>
              <FlowLine progress={scrollYProgress} from={at(i) + 0.03} to={at(i + 1)} layout={layout} />
            </li>
          )}
        </Fragment>
      ))}
    </ol>
  )
}
