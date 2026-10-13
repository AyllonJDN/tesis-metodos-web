import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import type { PointerEvent } from 'react'
import { ease } from '../../lib/utils'

interface Props {
  index: number
  icon: LucideIcon
  kicker: string
  value: string
  text: string
}

/** Tarjeta con micro tilt, elevación al hover y contenido que aparece de forma progresiva. */
export function ResearchCard({ index, icon: Icon, kicker, value, text }: Props) {
  const reduce = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [4, -4]), { stiffness: 160, damping: 18 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-5, 5]), { stiffness: 160, damping: 18 })

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => {
    mx.set(0)
    my.set(0)
  }

  const item = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 14, filter: 'blur(6px)' },
          whileInView: { opacity: 1, y: 0, filter: 'blur(0px)' },
          viewport: { once: true },
          transition: { duration: 0.8, delay, ease },
        }

  return (
    <motion.article
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={reduce ? undefined : { rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      initial={reduce ? false : { opacity: 0, y: 36, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      whileHover={reduce ? undefined : { scale: 1.02 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.9, delay: (index % 2) * 0.12, ease }}
      className="group relative flex min-h-[19rem] flex-col overflow-hidden rounded-[1.75rem] border border-line bg-card p-7 transition-colors duration-500 hover:border-hot/60 hover:bg-white/[0.09] sm:p-9"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-hot/0 blur-3xl transition-colors duration-700 group-hover:bg-hot/25"
      />
      <div className="flex items-start justify-between">
        <motion.span
          {...item(0.1)}
          className="flex size-12 items-center justify-center rounded-full border border-line text-accent transition-colors duration-500 group-hover:border-hot group-hover:bg-hot group-hover:text-grape-deep"
        >
          <Icon className="size-5" strokeWidth={1.5} aria-hidden="true" />
        </motion.span>
        <span className="font-display text-3xl text-muted/60 italic">{String(index + 1).padStart(2, '0')}</span>
      </div>
      <motion.p
        {...item(0.2)}
        className="mt-auto pt-10 text-[11px] font-semibold tracking-[0.26em] text-eyebrow uppercase"
      >
        {kicker}
      </motion.p>
      <motion.h3 {...item(0.3)} className="mt-2 font-display text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.05] font-medium">
        {value}
      </motion.h3>
      <motion.p {...item(0.42)} className="mt-4 max-w-md text-[15px] leading-relaxed text-muted">
        {text}
      </motion.p>
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-hot transition-transform duration-700 ease-out group-hover:scale-x-100"
      />
    </motion.article>
  )
}
