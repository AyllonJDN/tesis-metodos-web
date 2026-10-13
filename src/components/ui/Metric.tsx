import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { useCountUp } from '../../hooks/useCountUp'
import { cn } from '../../lib/utils'

interface Props {
  value: number
  decimals?: number
  label?: string
  className?: string
  numberClassName?: string
  labelClassName?: string
}

/** Cifra grande con conteo animado al entrar en el viewport. */
export function Metric({ value, decimals = 0, label, className, numberClassName, labelClassName }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' })
  const shown = useCountUp(value, inView, decimals)

  return (
    <div ref={ref} className={className}>
      <p
        className={cn(
          'font-display leading-[0.85] font-medium tracking-[-0.03em] tabular-nums',
          numberClassName ?? 'text-[clamp(4rem,9vw,6.9rem)]',
        )}
        aria-label={`${value.toFixed(decimals)}${label ? ' ' + label : ''}`}
      >
        <span aria-hidden="true">{shown}</span>
      </p>
      {label && (
        <p className={cn('mt-3 text-[11px] font-semibold tracking-[0.24em] uppercase sm:text-xs', labelClassName)}>
          {label}
        </p>
      )}
    </div>
  )
}
