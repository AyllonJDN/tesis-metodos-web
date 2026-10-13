import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { cn, ease } from '../../lib/utils'
import { Reveal } from './Reveal'
import { WordReveal } from './WordReveal'

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <p
      className={cn(
        'flex items-center gap-3 text-[11px] font-semibold tracking-[0.26em] text-eyebrow uppercase sm:text-xs',
        className,
      )}
    >
      <motion.span
        aria-hidden="true"
        className="h-px w-10 origin-left bg-current"
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease }}
      />
      {children}
    </p>
  )
}

interface Props {
  eyebrow: string
  title: string
  lead?: ReactNode
  className?: string
}

export function SectionHeader({ eyebrow, title, lead, className }: Props) {
  return (
    <header className={cn('max-w-[62rem]', className)}>
      <Reveal>
        <Eyebrow>{eyebrow}</Eyebrow>
      </Reveal>
      <WordReveal
        text={title}
        className="mt-6 text-[clamp(2.4rem,5.4vw,3.75rem)] leading-[1.02] text-balance"
      />
      {lead && (
        <Reveal delay={0.2} className="mt-7 max-w-2xl text-[15px] leading-relaxed text-muted sm:text-base">
          {lead}
        </Reveal>
      )}
    </header>
  )
}
